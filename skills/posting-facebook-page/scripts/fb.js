// Posts to a Facebook Page through the Graph API with the Page's own token.
// Run from the repository root: node --env-file="$env" <skill>/scripts/fb.js <command>, $env = the main worktree's .env
import { readFileSync, writeFileSync, statSync, openAsBlob } from 'node:fs';
import { basename, extname } from 'node:path';
import { parseArgs } from 'node:util';

const VERSION = 'v27.0';
const GRAPH = `https://graph.facebook.com/${VERSION}`;
const RUPLOAD = `https://rupload.facebook.com/video-upload/${VERSION}`;
const VIDEO = new Set(['.mp4', '.mov']);
const IMAGE = new Set(['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tif', '.tiff']);
const MIN_LEAD = 10 * 60;
const MAX_LEAD = 29 * 24 * 3600;
const env = process.env;

function need(...keys) {
  const missing = keys.filter((k) => !env[k]);
  if (missing.length) throw new Error(`${missing.join(', ')} missing from .env`);
}

const appToken = () => `${env.FB_APP_ID}|${env.FB_APP_SECRET}`;
const encode = (v) => (typeof v === 'object' ? JSON.stringify(v) : String(v));

// One Graph call. GET and DELETE carry params in the query; POST as a form (FormData when a file rides along).
async function graph(method, path, params = {}, { token = env.FB_PAGE_TOKEN, form } = {}) {
  const url = new URL(`${GRAPH}/${path}`);
  const all = token ? { ...params, access_token: token } : params;
  let body;
  if (method === 'POST') {
    body = form ?? new URLSearchParams();
    for (const [k, v] of Object.entries(all)) body.append(k, encode(v));
  } else {
    for (const [k, v] of Object.entries(all)) url.searchParams.set(k, encode(v));
  }
  const res = await fetch(url, { method, body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error ?? {};
    const code = e.code ? ` (code ${e.code}${e.error_subcode ? `/${e.error_subcode}` : ''})` : '';
    throw new Error(`Graph ${res.status}: ${e.error_user_msg ?? e.message ?? JSON.stringify(json)}${code}`);
  }
  return json;
}

// "YYYY-MM-DD HH:MM" local time → UNIX seconds, inside Facebook's scheduling window.
function when(at) {
  if (!at) return null;
  const m = at.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if (!m) throw new Error('--at takes "YYYY-MM-DD HH:MM" (local time)');
  const t = Math.floor(new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() / 1000);
  const lead = t - Date.now() / 1000;
  if (lead < MIN_LEAD || lead > MAX_LEAD) throw new Error('--at must be 10 minutes to 29 days from now');
  return t;
}

const caption = (text) => (text === '-' ? readFileSync(0, 'utf8') : (text ?? '')).trim();
const local = (unix) => new Date(unix * 1000).toLocaleString('sv-SE', { dateStyle: 'short', timeStyle: 'short' });

function checkFile(file, kinds, label) {
  const ext = extname(file).toLowerCase();
  if (!kinds.has(ext)) throw new Error(`${file}: ${label} must be ${[...kinds].join(', ')}`);
  return statSync(file).size;
}

async function verify() {
  let failed = false;
  const report = (ok, name, msg) => {
    console.log(`${ok ? 'ok  ' : 'fail'} ${name}: ${msg}`);
    if (!ok) failed = true;
  };
  const hasApp = env.FB_APP_ID && env.FB_APP_SECRET;
  if (!hasApp) report(false, 'app', 'FB_APP_ID or FB_APP_SECRET missing from .env');
  else {
    try {
      const app = await graph('GET', env.FB_APP_ID, { fields: 'name' }, { token: appToken() });
      report(true, 'app', app.name);
    } catch (e) {
      report(false, 'app', e.message);
    }
  }
  if (!env.FB_PAGE_ID || !env.FB_PAGE_TOKEN) report(false, 'page', 'FB_PAGE_ID or FB_PAGE_TOKEN missing from .env; run token');
  else {
    try {
      const page = await graph('GET', env.FB_PAGE_ID, { fields: 'name' });
      if (hasApp) {
        const { data: d } = await graph('GET', 'debug_token', { input_token: env.FB_PAGE_TOKEN }, { token: appToken() });
        const problems = [
          d.type !== 'PAGE' && `a ${d.type} token, not a Page token`,
          d.expires_at !== 0 && `expires ${local(d.expires_at)}`,
          !d.scopes?.includes('pages_manage_posts') && 'lacks pages_manage_posts',
          d.profile_id && d.profile_id !== env.FB_PAGE_ID && 'belongs to another Page',
        ].filter(Boolean);
        if (problems.length) report(false, 'page', `${page.name}: token ${problems.join(', ')}; run token`);
        else report(true, 'page', `${page.name} (${env.FB_PAGE_ID}), permanent token, can post`);
      } else report(true, 'page', `${page.name} (${env.FB_PAGE_ID}); add the app keys to check the token`);
    } catch (e) {
      report(false, 'page', e.message);
    }
  }
  if (failed) process.exitCode = 1;
}

// Rewrites KEY=value lines in the .env file: sets each key in `set`, deletes each key in `drop`.
function writeEnv(path, set, drop) {
  const lines = readFileSync(path, 'utf8').split('\n').filter((l) => !drop.some((k) => l.startsWith(`${k}=`)));
  for (const [k, v] of Object.entries(set)) {
    const i = lines.findIndex((l) => l.startsWith(`${k}=`));
    if (i >= 0) lines[i] = `${k}=${v}`;
    else if (lines.at(-1) === '') lines.splice(lines.length - 1, 0, `${k}=${v}`);
    else lines.push(`${k}=${v}`);
  }
  writeFileSync(path, lines.join('\n'));
}

async function token({ env: envPath, page: pick }) {
  if (!envPath) throw new Error('token needs --env "$env" to save the Page token');
  need('FB_APP_ID', 'FB_APP_SECRET', 'FB_USER_TOKEN');
  const long = await graph(
    'GET',
    'oauth/access_token',
    { grant_type: 'fb_exchange_token', client_id: env.FB_APP_ID, client_secret: env.FB_APP_SECRET, fb_exchange_token: env.FB_USER_TOKEN },
    { token: null },
  );
  const { data: pages } = await graph('GET', 'me/accounts', { fields: 'id,name,access_token,tasks', limit: 100 }, { token: long.access_token });
  if (!pages.length) throw new Error('the token sees no Pages: generate it again with business_management ticked and the Page selected');
  const id = pick ?? env.FB_PAGE_ID ?? (pages.length === 1 ? pages[0].id : null);
  const page = pages.find((p) => p.id === id);
  if (!page) {
    for (const p of pages) console.log(`${p.id}  ${p.name}`);
    throw new Error(id ? `Page ${id} is not among the Pages above` : 'several Pages: run again with --page <id>');
  }
  if (!page.tasks?.includes('CREATE_CONTENT')) throw new Error(`${page.name}: the user cannot create content on this Page`);
  writeEnv(envPath, { FB_PAGE_ID: page.id, FB_PAGE_TOKEN: page.access_token }, ['FB_USER_TOKEN']);
  console.log(`ok   page: ${page.name} (${page.id}), permanent token saved; FB_USER_TOKEN deleted`);
}

async function reelState(id) {
  const { status: s = {} } = await graph('GET', id, { fields: 'status' });
  return {
    video: s.video_status,
    processing: s.processing_phase?.status,
    publishing: s.publishing_phase?.publish_status ?? s.publishing_phase?.status,
    time: s.publishing_phase?.publish_time,
    error: s.processing_phase?.error?.message ?? s.uploading_phase?.error?.message ?? s.publishing_phase?.error?.message,
  };
}

async function reel(file, { text, at, ai }) {
  need('FB_PAGE_ID', 'FB_PAGE_TOKEN');
  const size = checkFile(file, VIDEO, 'a Reel');
  const t = when(at);
  const description = caption(text);
  const { video_id: id } = await graph('POST', `${env.FB_PAGE_ID}/video_reels`, { upload_phase: 'start' });
  const res = await fetch(`${RUPLOAD}/${id}`, {
    method: 'POST',
    headers: { Authorization: `OAuth ${env.FB_PAGE_TOKEN}`, offset: '0', file_size: String(size), 'Content-Type': 'application/octet-stream' },
    body: await openAsBlob(file),
  });
  const up = await res.json().catch(() => ({}));
  if (!res.ok || !up.success) throw new Error(`upload ${res.status}: ${up.debug_info?.message ?? JSON.stringify(up)}`);
  const finish = { video_id: id, upload_phase: 'finish', video_state: t ? 'SCHEDULED' : 'PUBLISHED', description };
  if (t) finish.scheduled_publish_time = t;
  if (ai) finish.is_ai_generated = true;
  await graph('POST', `${env.FB_PAGE_ID}/video_reels`, finish);
  let s;
  for (let i = 0; i < 36; i++) {
    s = await reelState(id);
    if (s.error || s.video === 'error') throw new Error(`Reel ${id}: ${s.error ?? 'processing failed'}`);
    if (['published', 'scheduled'].includes(s.publishing)) break;
    await new Promise((r) => setTimeout(r, 5000));
  }
  const state = ['published', 'scheduled'].includes(s.publishing) ? s.publishing : `still processing (check with: status ${id})`;
  console.log(`${state}${t ? ` for ${local(t)}` : ''}  reel ${id}  https://www.facebook.com/reel/${id}`);
}

async function photos(files, { text, at }) {
  need('FB_PAGE_ID', 'FB_PAGE_TOKEN');
  if (!files.length) throw new Error('photos needs one or more images');
  for (const f of files) if (checkFile(f, IMAGE, 'an image') > 10 * 1024 * 1024) throw new Error(`${f}: images must be 10 MB or less`);
  const t = when(at);
  const message = caption(text);
  const ids = [];
  for (const f of files) {
    const form = new FormData();
    form.append('source', await openAsBlob(f), basename(f));
    const { id } = await graph('POST', `${env.FB_PAGE_ID}/photos`, { published: false, ...(t && { temporary: true }) }, { form });
    ids.push(id);
  }
  const post = { message };
  ids.forEach((id, i) => (post[`attached_media[${i}]`] = { media_fbid: id }));
  if (t) Object.assign(post, { published: false, scheduled_publish_time: t, unpublished_content_type: 'SCHEDULED' });
  const { id } = await graph('POST', `${env.FB_PAGE_ID}/feed`, post);
  console.log(`${t ? `scheduled for ${local(t)}` : 'published'}  post ${id}  https://www.facebook.com/${id}`);
}

async function textPost({ text, at, link }) {
  need('FB_PAGE_ID', 'FB_PAGE_TOKEN');
  const message = caption(text);
  if (!message && !link) throw new Error('text needs a caption or --link');
  const t = when(at);
  const post = { ...(message && { message }), ...(link && { link }) };
  if (t) Object.assign(post, { published: false, scheduled_publish_time: t });
  const { id } = await graph('POST', `${env.FB_PAGE_ID}/feed`, post);
  console.log(`${t ? `scheduled for ${local(t)}` : 'published'}  post ${id}  https://www.facebook.com/${id}`);
}

async function status(id) {
  need('FB_PAGE_TOKEN');
  const s = await reelState(id);
  console.log(`reel ${id}: video ${s.video}, processing ${s.processing}, publishing ${s.publishing}${s.time ? ` at ${s.time}` : ''}${s.error ? `, error: ${s.error}` : ''}`);
}

// Every page of a Graph edge.
async function edge(path, params) {
  const out = [];
  for (let after; ; ) {
    const r = await graph('GET', path, { ...params, ...(after && { after }) });
    out.push(...(r.data ?? []));
    after = r.paging?.next && r.paging?.cursors?.after;
    if (!after) return out;
  }
}
const ATTACHED = 'attachments{type,media_type,target{id}}';
// The video behind a post: a scheduled Reel is listed as a post whose attachment is its video.
const videoOf = (p) => p.attachments?.data?.find((a) => /video|reel/i.test(`${a.media_type ?? ''} ${a.type ?? ''}`) && a.target?.id)?.target?.id ?? null;

// Whether a post or a Reel has gone out, as JSON: { id, kind, published, state, permalink, time, error, video_id }.
// Takes a post id ("<page>_<post>", a scheduled Reel's too) or a video id (what reel prints).
async function published(id) {
  need('FB_PAGE_TOKEN');
  const print = (r) => console.log(JSON.stringify(r));
  const video = async (vid) => {
    const v = await graph('GET', vid, { fields: 'status,permalink_url' });
    const s = v.status ?? {}, ph = s.publishing_phase ?? {};
    const error = s.processing_phase?.error?.message ?? s.uploading_phase?.error?.message ?? ph.error?.message ?? null;
    const state = error || s.video_status === 'error' ? 'error' : ph.publish_status ?? ph.status ?? s.video_status ?? 'unknown';
    return { state, error, time: ph.publish_time ?? null, permalink: new URL(v.permalink_url ?? `/reel/${vid}`, 'https://www.facebook.com').href };
  };
  if (!id.includes('_')) {
    try {
      const v = await video(id);
      return print({ id, kind: 'reel', published: v.state === 'published', state: v.state, permalink: v.permalink, time: v.time, error: v.error, video_id: id });
    } catch (e) {
      if (!/code 100\b|nonexisting field|Unsupported get request/i.test(e.message)) throw e;
    }
  }
  const p = await graph('GET', id, { fields: `is_published,permalink_url,created_time,scheduled_publish_time,${ATTACHED}` });
  const at = p.scheduled_publish_time ? new Date(p.scheduled_publish_time * 1000).toISOString() : p.created_time ?? null;
  const vid = videoOf(p);
  // A Reel listed as a post: its video tells whether processing failed.
  const v = vid ? await video(vid).catch(() => null) : null;
  const state = p.is_published ? 'published' : v?.state === 'error' ? 'error' : 'scheduled';
  print({ id, kind: vid ? 'reel' : 'post', published: Boolean(p.is_published), state, permalink: p.permalink_url ?? `https://www.facebook.com/${id}`, time: at, error: state === 'error' ? v.error : null, video_id: vid });
}

// The Page's scheduled posts and Reels: { kind, id, time (UNIX), at (ISO), text, video_id }. A scheduled Reel shows
// as a post (its post id, its caption as the message) with its video id behind it; a Reel the video_reels edge
// lists as scheduled and no post carries is added as kind reel.
async function scheduledRows() {
  need('FB_PAGE_ID', 'FB_PAGE_TOKEN');
  const rows = [];
  for (const p of await edge(`${env.FB_PAGE_ID}/scheduled_posts`, { fields: `id,message,scheduled_publish_time,${ATTACHED}`, limit: 100 }))
    rows.push({ kind: 'post', id: p.id, time: p.scheduled_publish_time, text: p.message ?? '', video_id: videoOf(p) });
  const held = new Set(rows.map((r) => r.video_id).filter(Boolean));
  const { data: reels = [] } = await graph('GET', `${env.FB_PAGE_ID}/video_reels`, { fields: 'id,description,status', limit: 100 });
  for (const r of reels) {
    const ph = r.status?.publishing_phase;
    if (ph?.publish_status === 'scheduled' && !held.has(r.id)) rows.push({ kind: 'reel', id: r.id, time: Math.floor(Date.parse(ph.publish_time) / 1000) || null, text: r.description ?? '', video_id: r.id });
  }
  rows.sort((a, b) => (a.time ?? 0) - (b.time ?? 0));
  return rows.map((r) => ({ ...r, at: r.time ? new Date(r.time * 1000).toISOString() : null }));
}

async function scheduled({ json }) {
  const rows = await scheduledRows();
  if (json) return console.log(JSON.stringify(rows));
  if (!rows.length) return console.log('nothing scheduled');
  for (const r of rows) console.log(`${r.kind.padEnd(4)}  ${r.time ? local(r.time) : '?'}  ${r.id}  ${(r.text ?? '').split('\n')[0].slice(0, 60)}${r.video_id && r.video_id !== r.id ? `  (video ${r.video_id})` : ''}`);
}

async function cancel(id) {
  need('FB_PAGE_TOKEN');
  await graph('DELETE', id);
  console.log(`cancelled ${id}`);
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    text: { type: 'string' },
    at: { type: 'string' },
    link: { type: 'string' },
    env: { type: 'string' },
    page: { type: 'string' },
    ai: { type: 'boolean' },
    json: { type: 'boolean' },
  },
});
const [cmd, ...args] = positionals;
const commands = {
  verify: () => verify(),
  token: () => token(values),
  reel: () => reel(args[0] ?? '', values),
  photos: () => photos(args, values),
  text: () => textPost(values),
  status: () => status(args[0]),
  published: () => published(args[0]),
  scheduled: () => scheduled(values),
  cancel: () => cancel(args[0]),
};
if (['status', 'published', 'cancel'].includes(cmd) && !args[0]) {
  console.error(`usage: fb.js ${cmd} <id>`);
  process.exit(2);
}
if (!commands[cmd]) {
  console.error(`usage: fb.js <${Object.keys(commands).join('|')}> …`);
  process.exit(2);
}
try {
  await commands[cmd]();
} catch (e) {
  console.error(`fail ${cmd}: ${e.message}`);
  process.exitCode = 1;
}

#!/usr/bin/env node
// Save one page as evidence for an idea root.
//   node save-page.mjs <idea-root> <url>
//   node save-page.mjs <idea-root> <url> --from <file> --fetcher pasted|webfetch
// Writes <root>/evidence/pages/<id>.html (raw; .pdf for a PDF) and <id>.txt (text), and an entry in pages/index.json.
// Prints the page id, or "unreachable: <reason>". One save at a time: a lock file guards the index.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const USER_AGENT = "Mozilla/5.0 (compatible; finding-idea/2.1; saves public pages for research)";
const SHELL_SIGNS = [
  "just a moment...",
  "please wait...",
  "enable javascript",
  "access denied",
  "attention required",
  "verify you are human",
];
const MIN_TEXT = 2000;
const RETRY_AFTER_MS = 15000;
const TRANSIENT_STATUS = [502, 503, 504];
const LOCK_WAIT_MS = 120000;
const LOCK_STALE_MS = 300000;

function usage(message) {
  if (message) console.error(message);
  console.error(
    "Usage: node save-page.mjs <idea-root> <url> [--from <file> --fetcher pasted|webfetch] [--force]",
  );
  process.exit(1);
}

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--force") flags.force = true;
    else if (arg === "--from" || arg === "--fetcher") flags[arg.slice(2)] = argv[++i];
    else if (arg.startsWith("--")) usage(`Unknown flag: ${arg}`);
    else positional.push(arg);
  }
  if (positional.length !== 2) usage();
  if (flags.from && !["pasted", "webfetch"].includes(flags.fetcher)) {
    usage("--from needs --fetcher pasted or --fetcher webfetch");
  }
  if (!flags.from && flags.fetcher) usage("--fetcher goes with --from");
  return { root: positional[0], url: positional[1], ...flags };
}

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—",
  ntilde: "ñ", Ntilde: "Ñ", eacute: "é", aacute: "á", iacute: "í", oacute: "ó", uacute: "ú",
  peso: "₱", middot: "·", bull: "•", copy: "©", reg: "®", trade: "™",
};

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code] ?? ENTITIES[code.toLowerCase()] ?? match;
  });
}

function jsonStrings(value, out) {
  if (typeof value === "string") {
    if (value.trim()) out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) jsonStrings(item, out);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) jsonStrings(item, out);
  }
  return out;
}

// Strings inside scripts (JSON-LD comments, data blobs that hold reviews), unescaped.
function scriptStrings(script) {
  const out = [];
  const literal = /"((?:[^"\\\n]|\\.){20,})"/g;
  let match;
  while ((match = literal.exec(script))) {
    if (!/\s/.test(match[1])) continue;
    try {
      out.push(JSON.parse(`"${match[1]}"`));
    } catch {
      // not a JSON-style string literal
    }
  }
  return out;
}

function htmlToText(html) {
  const scripts = [];
  let body = html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, (_, inner) => {
    scripts.push(inner);
    return " ";
  });
  body = body
    .replace(/<(style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/blockquote)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  const visible = decodeEntities(body)
    .split("\n")
    .map((line) => line.replace(/[ \t\f\v ]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  const extra = scripts.flatMap(scriptStrings).map((s) => decodeEntities(s).replace(/\s+/g, " ").trim());
  return { visible, text: extra.length ? `${visible}\n\n[script strings]\n${extra.join("\n")}` : visible };
}

function asJson(body) {
  const trimmed = body.replace(/^\uFEFF/, "").trim();
  if (!/^[[{]/.test(trimmed)) return undefined;
  try {
    return JSON.parse(trimmed);
  } catch {
    return undefined;
  }
}

function authorId(name) {
  if (!name || name === "[deleted]") return "deleted";
  return createHash("sha1").update(name).digest("hex").slice(0, 6);
}

function fragmentText(fragment) {
  return decodeEntities(fragment.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

// A Reddit thread (new Reddit's shreddit markup, as Wayback keeps it): the post and each comment
// with its author as a 6-character hash of the handle (never the handle), its depth and its date.
function threadBlock(html) {
  const lines = [];
  const post = html.match(/<shreddit-post\s([^>]*)>/);
  if (post) {
    const attr = (name) => decodeEntities(post[1].match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1] ?? "");
    const body = html.match(/slot="text-body"[^>]*>([\s\S]*?)<\/div>/);
    lines.push(
      `POST ${attr("created-timestamp").slice(0, 10)} author ${authorId(attr("author"))} | ${attr("post-title")}${body ? ` | ${fragmentText(body[1])}` : ""}`,
    );
  }
  const comment = /<shreddit-comment\s([^>]*)>([\s\S]*?)(?=<shreddit-comment\s|<\/shreddit-comment-tree>)/g;
  let match;
  while ((match = comment.exec(html))) {
    const [, attrs, inner] = match;
    const text = inner.match(/slot="comment"[^>]*>([\s\S]*?)<\/div>/);
    if (!text) continue;
    const author = decodeEntities(attrs.match(/(?:^|\s)author="([^"]*)"/)?.[1] ?? "");
    const depth = attrs.match(/(?:^|\s)depth="(\d+)"/)?.[1] ?? "?";
    const date = inner.match(/\sts="(\d{4}-\d{2}-\d{2})/)?.[1] ?? "";
    lines.push(`COMMENT ${date} author ${authorId(author)} depth ${depth} | ${fragmentText(text[1])}`);
  }
  return lines.join("\n");
}

function pdfToText(pdfPath) {
  const run = spawnSync("pdftotext", ["-layout", pdfPath, "-"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (run.error?.code === "ENOENT") return { error: "PDF, and pdftotext is not installed (finding-idea Setup)" };
  if (run.status !== 0) return { error: `pdftotext failed: ${(run.stderr || "").trim().slice(0, 200)}` };
  return { text: run.stdout };
}

function siteOf(url) {
  if (url.startsWith("pasted:")) return url;
  try {
    let parsed = new URL(url);
    const archived = parsed.hostname === "web.archive.org" && parsed.pathname.match(/^\/web\/[^/]+\/(.+)$/);
    if (archived) parsed = new URL(archived[1].startsWith("http") ? archived[1] : `http://${archived[1]}`);
    return parsed.hostname.replace(/^www\./, "").replace(/^m\./, "");
  } catch {
    return url;
  }
}

function titleOf(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeEntities(match[1]).replace(/\s+/g, " ").trim() : "";
}

function describe(error) {
  const cause = error?.cause;
  const code = cause?.code ?? (error?.name && error.name !== "TypeError" ? error.name : "");
  const detail = cause?.message && cause.message !== error?.message ? `: ${cause.message}` : "";
  return `${error?.message ?? String(error)}${code ? ` (${code}${detail})` : detail}`;
}

async function fetchPage(url) {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(30000),
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });
  return {
    status: response.status,
    finalUrl: response.url,
    contentType: response.headers.get("content-type") ?? "",
    bytes: Buffer.from(await response.arrayBuffer()),
  };
}

// A network error or a gateway error is retried once after RETRY_AFTER_MS; a refusal (4xx) is not.
async function fetchWithRetry(url) {
  for (let attempt = 1; ; attempt++) {
    let page;
    try {
      page = await fetchPage(url);
    } catch (error) {
      page = { status: 0, finalUrl: url, contentType: "", bytes: Buffer.alloc(0), error: describe(error) };
    }
    if (!(page.error || TRANSIENT_STATUS.includes(page.status)) || attempt === 2) return { ...page, attempts: attempt };
    console.error(`${page.error ?? `HTTP ${page.status}`}; retrying once in ${RETRY_AFTER_MS / 1000} s`);
    await sleep(RETRY_AFTER_MS);
  }
}

function writeAtomic(path, data) {
  const tmp = `${path}.tmp-${process.pid}`;
  writeFileSync(tmp, data);
  renameSync(tmp, path);
}

async function withLock(dir, fn) {
  const lock = join(dir, "index.lock");
  const start = Date.now();
  for (;;) {
    try {
      closeSync(openSync(lock, "wx"));
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      try {
        if (Date.now() - statSync(lock).mtimeMs > LOCK_STALE_MS) {
          rmSync(lock, { force: true });
          continue;
        }
      } catch {
        continue;
      }
      if (Date.now() - start > LOCK_WAIT_MS) throw new Error(`Another save holds ${lock}: run one save at a time`);
      await sleep(250);
    }
  }
  try {
    return await fn();
  } finally {
    rmSync(lock, { force: true });
  }
}

function readIndex(indexPath) {
  return existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : [];
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const pagesDir = join(args.root, "evidence", "pages");
  if (!existsSync(join(args.root, "index.md"))) usage(`No idea root at ${args.root} (index.md missing)`);
  mkdirSync(pagesDir, { recursive: true });
  const indexPath = join(pagesDir, "index.json");

  const before = readIndex(indexPath).find((page) => page.url === args.url);
  if (before && !args.force) {
    console.log(before.reachable ? before.id : `unreachable: ${before.reason} (${before.id}, saved before)`);
    return;
  }

  let page;
  if (args.from) {
    const bytes = readFileSync(args.from);
    page = { status: 200, finalUrl: args.url, contentType: "text/plain", bytes, fetcher: args.fetcher, attempts: 1 };
  } else {
    page = { ...(await fetchWithRetry(args.url)), fetcher: "fetch" };
  }
  const isPdf = page.fetcher === "fetch" && (page.contentType.includes("pdf") || page.bytes.subarray(0, 5).toString() === "%PDF-");
  const body = isPdf ? "" : page.bytes.toString("utf8");

  await withLock(pagesDir, async () => {
    const index = readIndex(indexPath);
    const known = index.find((p) => p.url === args.url);
    if (known && !args.force) {
      console.log(known.reachable ? known.id : `unreachable: ${known.reason} (${known.id}, saved before)`);
      return;
    }
    const max = index.reduce((m, p) => Math.max(m, Number(String(p.id).slice(1)) || 0), 0);
    const id = known?.id ?? `p${String(max + 1).padStart(3, "0")}`;
    const rawPath = join(pagesDir, `${id}.${isPdf ? "pdf" : "html"}`);
    writeAtomic(rawPath, page.bytes);

    let text = "";
    let visibleLength;
    let reason = "";
    const json = page.fetcher === "fetch" && !isPdf ? asJson(body) : undefined;
    if (page.error) reason = `network error (${page.error})`;
    else if (page.status >= 400 || page.status === 0) reason = `HTTP ${page.status}`;
    if (page.fetcher !== "fetch" || (page.contentType.includes("text/plain") && json === undefined)) {
      text = body.replace(/^\uFEFF/, "").trim();
      visibleLength = text.length;
    } else if (json !== undefined) {
      text = jsonStrings(json, []).join("\n");
      visibleLength = text.length;
    } else if (isPdf) {
      const pdf = reason ? { text: "" } : pdfToText(rawPath);
      if (pdf.error) reason = pdf.error;
      text = (pdf.text ?? "").trim();
      visibleLength = text.length;
    } else {
      const converted = htmlToText(body);
      const thread = threadBlock(body);
      text = thread ? `[thread]\n${thread}\n\n[page]\n${converted.text}` : converted.text;
      visibleLength = converted.visible.length;
    }

    if (!reason && page.fetcher === "fetch") {
      const head = text.slice(0, 3000).toLowerCase();
      const sign = SHELL_SIGNS.find((s) => head.includes(s));
      if (sign && visibleLength < 5000) reason = `JavaScript shell ("${sign}")`;
      else if (visibleLength < MIN_TEXT && json === undefined) reason = `only ${visibleLength} characters of text`;
    }
    if (reason && page.attempts > 1) reason += ", after one retry";

    writeAtomic(join(pagesDir, `${id}.txt`), text);
    const entry = {
      id,
      url: args.url,
      final_url: page.finalUrl,
      site: siteOf(args.url),
      title: page.fetcher === "fetch" && !isPdf ? titleOf(body) : "",
      fetcher: page.fetcher,
      status: page.status,
      saved_at: new Date().toISOString(),
      sha256: createHash("sha256").update(page.bytes).digest("hex"),
      characters: text.length,
      reachable: !reason,
      ...(reason ? { reason } : {}),
    };
    const next = known ? index.map((p) => (p.id === id ? entry : p)) : [...index, entry];
    writeAtomic(indexPath, `${JSON.stringify(next, null, 2)}\n`);
    console.log(reason ? `unreachable: ${reason} (${id})` : id);
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

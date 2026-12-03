// capture-screens.mjs: walks a product's screens from its own code (a static folder, or code that runs, a state
// behind clicks, any size) and saves them into the product kit (studying-product.md → 5. Build the kit). For each screen in capture.json it opens the
// product at the screen's viewport, takes the steps that reach its state, and writes:
//   <out>/screens/<key>.png    a screenshot at the capture's scale (2 by default)
//   <out>/screens/<key>.html   the screen as one static page: every style inlined in <style> from its sheet's own source text, its fonts and
//                              images saved to <out>/fonts and <out>/images, form values kept, canvases turned
//                              into images, scripts removed
//
// capture.json (paths relative to it):
//   {
//     "out": ".",                                          // the kit folder, relative to capture.json
//     "serve": "../site",                                  // a folder of static files, served on a free port; or
//     "start": { "command": "npm run dev", "cwd": "..", "url": "http://localhost:5173", "timeout": 120 },
//     "url": "http://localhost:3000",                      // an app already running
//     "viewport": "1440x900", "scale": 2,
//     "screens": [
//       { "key": "02-chart", "path": "/patients/12", "viewport": "390x844", "full": false,
//         "steps": [ { "click": "#check-in" }, { "fill": ["#amount", "1000"] }, { "select": ["#method", "cash"] },
//                    { "press": "Enter" }, { "wait": "text=Saved" }, { "hover": ".card" }, { "scroll": 600 },
//                    { "goto": "/other" }, { "pause": 500 } ] }
//     ]
//   }
//
//   node capture-screens.mjs <capture.json> [--only key,key]
//   node capture-screens.mjs --doctor        reports ok when Playwright and its Chromium are installed
// Playwright is resolved from the current directory upward, then from capture.json's folder upward.
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const USAGE = "usage: node capture-screens.mjs <capture.json> [--only key,key] | --doctor";
const cleanups = [];
const fail = (msg, code = 1) => {
  for (const c of cleanups) try { c(); } catch {}
  process.stderr.write(`capture-screens: ${msg}\n`);
  process.exit(code);
};

const argv = process.argv.slice(2);
let only = null;
const pos = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--only") only = new Set((argv[++i] ?? "").split(",").filter(Boolean));
  else if (argv[i] === "--doctor") pos.push("--doctor");
  else if (argv[i] === "-h" || argv[i] === "--help") {
    process.stdout.write(`${USAGE}\n`);
    process.exit(0);
  } else pos.push(argv[i]);
}
if (pos.length !== 1) fail(USAGE, 2);
if (pos[0] === "--doctor") {
  const chromium = await loadChromium([process.cwd()]);
  try {
    await (await chromium.launch()).close();
  } catch (e) {
    fail(`Chromium won't start: ${e.message.split("\n")[0]}; run npx playwright install chromium`);
  }
  process.stdout.write("ok\n");
  process.exit(0);
}

const cfgPath = path.resolve(pos[0]);
const base = path.dirname(cfgPath);
let cfg;
try {
  cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
} catch (e) {
  fail(`cannot read ${cfgPath}: ${e.message}`, 2);
}
if (!Array.isArray(cfg.screens) || !cfg.screens.length) fail("capture.json has no screens", 2);
const out = path.resolve(base, cfg.out ?? ".");
for (const d of ["screens", "fonts", "images"]) fs.mkdirSync(path.join(out, d), { recursive: true });
const scale = cfg.scale ?? 2;
const size = (s) => {
  const m = /^(\d+)x(\d+)$/.exec(s ?? "");
  if (!m) fail(`bad viewport ${s}`, 2);
  return { width: +m[1], height: +m[2] };
};

async function loadChromium(dirs) {
  for (const from of dirs) {
    const req = createRequire(path.join(from, "noop.js"));
    for (const name of ["playwright", "@playwright/test", "playwright-core"]) {
      try {
        const mod = await import(pathToFileURL(req.resolve(name)).href);
        const chromium = mod.chromium ?? mod.default?.chromium;
        if (chromium) return chromium;
      } catch {}
    }
  }
  fail("Playwright not found: npm i -D playwright, then npx playwright install chromium");
}

const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf", ".ico": "image/x-icon" };

function serve(dir) {
  const root = path.resolve(base, dir);
  if (!fs.existsSync(root)) fail(`no folder ${root}`);
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let f = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
      if (!f.startsWith(root)) return res.writeHead(403).end();
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
      fs.readFile(f, (err, buf) => {
        if (err) return res.writeHead(404).end();
        res.writeHead(200, { "content-type": TYPES[path.extname(f).toLowerCase()] ?? "application/octet-stream" }).end(buf);
      });
    });
    srv.listen(0, "127.0.0.1", () => resolve({ url: `http://127.0.0.1:${srv.address().port}`, stop: () => srv.close() }));
  });
}

async function start(s) {
  if (!s.command || !s.url) fail("start needs command and url", 2);
  const child = spawn(s.command, { cwd: path.resolve(base, s.cwd ?? "."), shell: true, detached: true, stdio: ["ignore", "pipe", "pipe"] });
  const stop = () => { try { process.kill(-child.pid, "SIGTERM"); } catch {} };
  cleanups.push(stop);
  let log = "";
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  const limit = (s.timeout ?? 120) * 1000;
  for (const t0 = Date.now(); Date.now() - t0 < limit; ) {
    if (child.exitCode !== null) fail(`the app exited (${child.exitCode}):\n${log.slice(-2000)}`);
    try {
      const r = await fetch(s.url);
      if (r.status < 500) return { url: s.url, stop };
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  fail(`${s.url} not up after ${limit / 1000} s:\n${log.slice(-2000)}`);
}

const saved = new Map();
const missing = new Set();
const EXT = { "font/woff2": ".woff2", "font/woff": ".woff", "font/ttf": ".ttf", "font/otf": ".otf", "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/gif": ".gif", "image/svg+xml": ".svg", "image/avif": ".avif" };
async function save(ctx, u, font) {
  if (!/^https?:/.test(u)) return null;
  if (saved.has(u)) return saved.get(u);
  let r;
  try {
    r = await ctx.request.get(u);
  } catch {}
  if (!r || !r.ok()) {
    missing.add(u);
    return null;
  }
  const type = (r.headers()["content-type"] ?? "").split(";")[0].trim();
  const p = new URL(u).pathname;
  let ext = path.extname(p).toLowerCase();
  if (!ext || ext.length > 6) ext = EXT[type] ?? ".bin";
  const isFont = font || /\.(woff2?|ttf|otf|eot)$/.test(ext) || type.startsWith("font/");
  const dir = isFont ? "fonts" : "images";
  const stem = (path.basename(p, path.extname(p)).replace(/[^\w.-]+/g, "-").slice(0, 48) || "asset");
  const name = `${stem}-${crypto.createHash("sha1").update(u).digest("hex").slice(0, 8)}${ext}`;
  await fsp.writeFile(path.join(out, dir, name), await r.body());
  const rel = `../${dir}/${name}`;
  saved.set(u, rel);
  return rel;
}

async function replaceAsync(str, re, fn) {
  const jobs = [];
  str.replace(re, (...m) => { jobs.push(fn(...m)); return ""; });
  const done = await Promise.all(jobs);
  let i = 0;
  return str.replace(re, () => done[i++]);
}

const URL_RE = /url\(\s*(['"]?)([^)'"]+)\1\s*\)/g;
async function rewriteCss(ctx, text, sheetBase) {
  const parts = text.split(/(@font-face\s*\{[^}]*\})/g);
  const outParts = await Promise.all(parts.map((part) => {
    const font = /^@font-face/.test(part);
    return replaceAsync(part, URL_RE, async (all, q, u) => {
      if (u.startsWith("data:") || u.startsWith("#")) return all;
      let abs;
      try { abs = new URL(u, sheetBase).href; } catch { return all; }
      const rel = await save(ctx, abs, font);
      return rel ? `url("${rel}")` : all;
    });
  }));
  return outParts.join("");
}

function snapshotInPage() {
  const abs = (u) => { try { return new URL(u, document.baseURI).href; } catch { return u; } };
  const sheets = [];
  const hrefs = [];
  const rulesOf = (sheet) => {
    let rules;
    try { rules = sheet.cssRules; } catch { return null; }
    return [...rules].map((r) => (r.styleSheet ? rulesOf(r.styleSheet) ?? (hrefs.push(r.styleSheet.href), "") : r.cssText)).join("\n");
  };
  // A sheet's own source text first: the CSSOM loses a shorthand that uses var() when a longhand follows it
  // (`font: var(--x); font-stretch: 110%` comes back as empty longhands).
  const hasImport = (sheet) => { try { return [...sheet.cssRules].some((r) => r.styleSheet); } catch { return false; } };
  for (const s of [...document.styleSheets, ...(document.adoptedStyleSheets ?? [])]) {
    if (s.disabled) continue;
    const own = s.ownerNode;
    const t = rulesOf(s);
    if (own?.tagName === "STYLE" && own.textContent.trim() && !hasImport(s)) sheets.push({ text: own.textContent, base: document.baseURI });
    else if (own?.tagName === "LINK" && s.href && !hasImport(s)) sheets.push({ href: s.href, text: t ?? "", base: s.href });
    else if (t !== null) sheets.push({ text: t, base: s.href ?? document.baseURI });
    else if (s.href) hrefs.push(s.href);
  }
  for (const el of document.body.querySelectorAll("style, link[rel=stylesheet]")) el.remove();
  for (const el of document.querySelectorAll("input")) {
    if (el.type === "checkbox" || el.type === "radio") el.checked ? el.setAttribute("checked", "") : el.removeAttribute("checked");
    else if (el.type !== "file" && el.type !== "password") el.setAttribute("value", el.value);
  }
  for (const el of document.querySelectorAll("textarea")) el.textContent = el.value;
  for (const el of document.querySelectorAll("select")) for (const o of el.options) o.selected ? o.setAttribute("selected", "") : o.removeAttribute("selected");
  for (const c of document.querySelectorAll("canvas")) {
    try {
      const img = document.createElement("img");
      img.setAttribute("src", c.toDataURL("image/png"));
      const cs = getComputedStyle(c);
      img.className = c.className;
      img.setAttribute("style", `${c.getAttribute("style") ?? ""};width:${cs.width};height:${cs.height}`);
      c.replaceWith(img);
    } catch {}
  }
  for (const s of document.querySelectorAll("picture source")) s.remove();
  for (const el of document.querySelectorAll("img")) {
    if (el.currentSrc || el.src) el.setAttribute("src", el.currentSrc || el.src);
    el.removeAttribute("srcset");
    el.removeAttribute("loading");
  }
  for (const el of document.querySelectorAll("video[poster]")) el.setAttribute("poster", abs(el.getAttribute("poster")));
  for (const el of document.querySelectorAll("[style*='url(']")) {
    el.setAttribute("style", el.getAttribute("style").replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g, (a, q, u) => (u.startsWith("data:") ? a : `url("${abs(u)}")`)));
  }
  for (const el of document.querySelectorAll("script, noscript, template")) el.remove();
  const html = document.documentElement;
  const keep = [...html.attributes].filter((a) => a.name === "class" || a.name.startsWith("data-") || a.name === "lang");
  const body = document.body;
  return {
    sheets,
    hrefs: hrefs.filter(Boolean),
    bodyClass: [html.className, body.className].filter(Boolean).join(" "),
    bodyData: [...body.attributes, ...keep].filter((a) => a.name.startsWith("data-")).map((a) => [a.name, a.value]),
    lang: html.lang,
    body: body.innerHTML,
    title: document.title,
  };
}

async function capture(ctx, page, appUrl, sc) {
  const vp = size(sc.viewport ?? cfg.viewport ?? "1440x900");
  await page.setViewportSize(vp);
  await page.goto(new URL(sc.path ?? "/", appUrl).href, { waitUntil: "load" });
  for (const st of sc.steps ?? []) {
    if (st.click) await page.click(st.click);
    else if (st.fill) await page.fill(st.fill[0], String(st.fill[1]));
    else if (st.select) await page.selectOption(st.select[0], st.select[1]);
    else if (st.press) await page.keyboard.press(st.press);
    else if (st.hover) await page.hover(st.hover);
    else if (st.wait) await page.waitForSelector(st.wait);
    else if (st.scroll !== undefined) await page.evaluate((y) => window.scrollTo(0, y), st.scroll);
    else if (st.goto) await page.goto(new URL(st.goto, appUrl).href, { waitUntil: "load" });
    else if (st.pause) await page.waitForTimeout(st.pause);
    else fail(`${sc.key}: unknown step ${JSON.stringify(st)}`, 2);
  }
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const png = path.join(out, "screens", `${sc.key}.png`);
  await page.screenshot({ path: png, fullPage: !!sc.full });

  const snap = await page.evaluate(snapshotInPage);
  let css = "";
  const source = async (href) => {
    try {
      const r = await ctx.request.get(href);
      if (r.ok()) return await r.text();
    } catch {}
    return null;
  };
  for (const s of snap.sheets) {
    const text = s.href ? (await source(s.href)) ?? s.text : s.text;
    css += `${await rewriteCss(ctx, text, s.base)}\n`;
  }
  for (const href of snap.hrefs) {
    const text = await source(href);
    if (text === null) missing.add(href);
    else css += `${await rewriteCss(ctx, text, href)}\n`;
  }
  let body = await replaceAsync(snap.body, /\b(src|poster)=(["'])(https?:[^"']+)\2/g, async (all, attr, q, u) => {
    const rel = await save(ctx, u.replace(/&amp;/g, "&"), false);
    return rel ? `${attr}=${q}${rel}${q}` : all;
  });
  body = await replaceAsync(body, /url\(&quot;(https?:[^&]+)&quot;\)|url\("(https?:[^"]+)"\)/g, async (all, a, b) => {
    const rel = await save(ctx, a ?? b, false);
    return rel ? `url(&quot;${rel}&quot;)` : all;
  });
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const attrs = [snap.bodyClass ? ` class="${esc(snap.bodyClass)}"` : "", ...snap.bodyData.map(([k, v]) => ` ${k}="${esc(v)}"`)].join("");
  const htmlOut = `<!DOCTYPE html>
<html${snap.lang ? ` lang="${esc(snap.lang)}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${vp.width}">
<title>${esc(snap.title || sc.key)}</title>
<!-- captured by capture-screens.mjs from ${esc(page.url())} at ${vp.width}x${vp.height} -->
<style>
${css}</style>
</head>
<body${attrs}>
${body}
</body>
</html>
`;
  const file = path.join(out, "screens", `${sc.key}.html`);
  await fsp.writeFile(file, htmlOut);
  return { key: sc.key, png: path.relative(base, png), html: path.relative(base, file), viewport: `${vp.width}x${vp.height}` };
}

const chromium = await loadChromium([process.cwd(), base]);
const app = cfg.serve ? await serve(cfg.serve) : cfg.start ? await start(cfg.start) : cfg.url ? { url: cfg.url, stop: () => {} } : fail("capture.json needs serve, start or url", 2);
cleanups.push(app.stop);
const browser = await chromium.launch();
cleanups.push(() => browser.close());
const results = [];
try {
  const ctx = await browser.newContext({ deviceScaleFactor: scale, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const sc of cfg.screens) {
    if (!sc.key || !/^[\w.-]+$/.test(sc.key)) fail(`bad screen key ${JSON.stringify(sc.key)}`, 2);
    if (only && !only.has(sc.key)) continue;
    try {
      results.push(await capture(ctx, page, app.url, sc));
    } catch (e) {
      results.push({ key: sc.key, error: e.message.split("\n")[0] });
    }
  }
} finally {
  await browser.close();
  app.stop();
}
const failed = results.filter((r) => r.error);
process.stdout.write(`${JSON.stringify({ out: path.relative(base, out) || ".", screens: results, missing: [...missing] }, null, 2)}\n`);
process.exit(failed.length ? 1 : 0);

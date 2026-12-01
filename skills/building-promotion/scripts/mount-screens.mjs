// mount-screens.mjs: puts a mockup's real screens into a HyperFrames project, so a film shows the app's own
// markup and data instead of screenshots. Each slot in the project's HTML,
//   <!--SCREEN 02-chart BEGIN--><!--SCREEN 02-chart END-->
// is filled with <template data-screen="02-chart"> holding that screen's styles and markup, rewritten to live
// in a shadow root (:root -> :host, html/body -> .scr). Fonts and images next to the screens are copied into
// assets/, and the screens' @font-face rules go to assets/screen-fonts.css for the root composition to link.
// Attach a template with: host.attachShadow({ mode: "open" }).appendChild(tpl.content.cloneNode(true)).
// Run it again after any screen changes; it only rewrites what sits between the markers.
//
//   node mount-screens.mjs <screens-dir> <project-dir> [--size 1440x900 | 1440xauto]
import fs from "node:fs";
import path from "node:path";

const fail = (msg, code = 1) => {
  process.stderr.write(`mount-screens: ${msg}\n`);
  process.exit(code);
};

const argv = process.argv.slice(2);
let size = "1440x900";
const pos = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--size") size = argv[++i] ?? fail("--size needs WxH", 2);
  else if (argv[i] === "-h" || argv[i] === "--help") {
    process.stdout.write("usage: node mount-screens.mjs <screens-dir> <project-dir> [--size 1440x900 | 1440xauto]\n");
    process.exit(0);
  } else pos.push(argv[i]);
}
if (pos.length !== 2) fail("usage: node mount-screens.mjs <screens-dir> <project-dir> [--size WxH]", 2);
const [screensDir, projDir] = pos.map((p) => path.resolve(p));
const m = /^(\d+)x(\d+|auto)$/.exec(size);
if (!m) fail(`bad --size ${size}`, 2);
const hostSize = `width: ${m[1]}px; ${m[2] === "auto" ? "" : `height: ${m[2]}px; `}`;
for (const d of [screensDir, projDir]) if (!fs.existsSync(d)) fail(`no folder ${d}`);

// assets next to the screens: <source>/fonts and <source>/images (or inside the screens folder)
const assets = path.join(projDir, "assets");
const fontFaces = [];
function copyDir(name) {
  for (const base of [path.dirname(screensDir), screensDir]) {
    const from = path.join(base, name);
    if (fs.existsSync(from) && fs.statSync(from).isDirectory()) {
      fs.cpSync(from, path.join(assets, name), { recursive: true });
      return true;
    }
  }
  return false;
}
const copied = ["fonts", "images"].filter(copyDir);

const relAsset = (u) => u.replace(/^(\.\.\/|\.\/)?(fonts|images)\//, "assets/$2/");

function blob(key) {
  const file = path.join(screensDir, `${key}.html`);
  if (!fs.existsSync(file)) fail(`no screen ${file}`);
  const src = fs.readFileSync(file, "utf8");
  let css = [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((x) => x[1]).join("\n");
  for (const f of css.match(/@font-face\s*\{[^}]*\}/g) ?? []) {
    const rule = f.replace(/url\((['"]?)(?:\.\.\/|\.\/)?fonts\//g, "url($1fonts/");
    if (!fontFaces.includes(rule)) fontFaces.push(rule);
  }
  css = css
    .replace(/@font-face\s*\{[^}]*\}/g, "")
    .replace(/:root\s*\{/g, ":host {")
    .replace(/html\s*,\s*body\s*\{/g, ".scr {")
    .replace(/(^|[\s},])(html|body)\s*\{/g, "$1.scr {")
    .replace(/url\((['"]?)([^)'"]+)\1\)/g, (all, q, u) => `url(${q}${relAsset(u)}${q})`);
  const b0 = src.search(/<body[^>]*>/);
  if (b0 < 0) fail(`no <body> in ${file}`);
  const open = src.slice(b0).match(/<body[^>]*>/)[0];
  const body = src
    .slice(b0 + open.length, src.lastIndexOf("</body>"))
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/(src|href)=(["'])([^"']+)\2/g, (all, attr, q, u) => `${attr}=${q}${relAsset(u)}${q}`)
    .trim();
  const cls = (open.match(/class=(["'])(.*?)\1/) ?? [])[2];
  return `<template data-screen="${key}"><style>${css}
  :host { display: block; ${hostSize}}
  .scr { position: relative; }</style><div class="scr${cls ? " " + cls : ""}">${body}</div></template>`;
}

function htmlFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && !["node_modules", "assets", "renders", "snapshots"].includes(e.name) && !e.name.startsWith(".")) out.push(...htmlFiles(p));
    else if (e.isFile() && e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

let total = 0;
for (const p of htmlFiles(projDir)) {
  const s = fs.readFileSync(p, "utf8");
  let n = 0;
  const next = s.replace(/<!--SCREEN ([\w-]+) BEGIN-->[\s\S]*?<!--SCREEN \1 END-->/g, (_, key) => {
    n++;
    return `<!--SCREEN ${key} BEGIN-->${blob(key)}<!--SCREEN ${key} END-->`;
  });
  if (n) {
    fs.writeFileSync(p, next);
    total += n;
    console.log(`${path.relative(projDir, p)}: ${n} screen(s)`);
  }
}
if (fontFaces.length) {
  fs.mkdirSync(assets, { recursive: true });
  fs.writeFileSync(path.join(assets, "screen-fonts.css"), fontFaces.join("\n") + "\n");
  console.log(`assets/screen-fonts.css: ${fontFaces.length} @font-face rule(s); link it from the root composition`);
}
if (copied.length) console.log(`copied ${copied.map((c) => `${c}/`).join(", ")} into assets/`);
if (!total) console.log("no <!--SCREEN key BEGIN--><!--SCREEN key END--> slots found");

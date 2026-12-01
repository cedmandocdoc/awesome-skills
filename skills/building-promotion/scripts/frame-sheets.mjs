// frame-sheets.mjs: frame sheets of a rendered film, for looking at it and for the stranger. Each sheet is a grid of
// frames read left to right, top to bottom, one every --step seconds; tile i of a sheet shows its start + i × step.
// The sheet's file name carries its time range, and index.md lists every sheet. Needs ffmpeg and ffprobe.
//
//   node frame-sheets.mjs <file.mp4> [--step 0.5] [--cols 4] [--rows 4] [--width 480] [--out <dir>]
//
// --out defaults to a sheets/ folder beside the file.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const fail = (msg, code = 1) => {
  process.stderr.write(`frame-sheets: ${msg}\n`);
  process.exit(code);
};

const argv = process.argv.slice(2);
const o = { step: 0.5, cols: 4, rows: 4, width: 480, out: null, file: null };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "-h" || a === "--help") {
    process.stdout.write("usage: node frame-sheets.mjs <file.mp4> [--step 0.5] [--cols 4] [--rows 4] [--width 480] [--out <dir>]\n");
    process.exit(0);
  } else if (a === "--out") o.out = argv[++i];
  else if (["--step", "--cols", "--rows", "--width"].includes(a)) {
    const v = Number(argv[++i]);
    if (!(v > 0)) fail(`${a} needs a positive number`, 2);
    o[a.slice(2)] = v;
  } else if (a.startsWith("--")) fail(`unknown option ${a}`, 2);
  else o.file = a;
}
if (!o.file) fail("usage: node frame-sheets.mjs <file.mp4> [--step 0.5] [--out <dir>]", 2);
if (!fs.existsSync(o.file)) fail(`no file ${o.file}`);

const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", o.file], { encoding: "utf8" });
if (probe.status !== 0) fail(`ffprobe failed: ${probe.stderr.trim()}`);
const duration = Number(probe.stdout.trim());
const name = path.basename(o.file, path.extname(o.file));
const out = path.resolve(o.out ?? path.join(path.dirname(o.file), "sheets"));
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.startsWith(`${name}-sheet-`)) fs.rmSync(path.join(out, f));

const per = o.cols * o.rows;
const tmp = path.join(out, `${name}-sheet-%03d.jpg`);
const vf = `fps=${+(1 / o.step).toFixed(6)}:round=near,scale=${o.width}:-2,tile=${o.cols}x${o.rows}:padding=4:margin=4:color=0x202020`;
const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", o.file, "-vf", vf, "-q:v", "3", tmp], { encoding: "utf8" });
if (r.status !== 0) fail(`ffmpeg failed: ${r.stderr.trim()}`);

const fmt = (t) => t.toFixed(1).padStart(5, "0");
const tiles = Math.floor(duration / o.step) + 1;
const sheets = fs.readdirSync(out).filter((f) => /^.+-sheet-\d{3}\.jpg$/.test(f) && f.startsWith(`${name}-sheet-`)).sort();
const lines = [
  `# Frame sheets — ${name}`,
  "",
  `${duration.toFixed(2)} s; one frame every ${o.step} s; ${o.cols} × ${o.rows} tiles a sheet, read left to right, top to bottom. Tile i of a sheet shows its start + i × ${o.step} s.`,
  "",
];
sheets.forEach((f, k) => {
  const start = k * per * o.step;
  const last = Math.min(start + (per - 1) * o.step, (tiles - 1) * o.step);
  const final = `${name}-sheet-${String(k + 1).padStart(2, "0")}_${fmt(start)}-${fmt(last)}s.jpg`;
  fs.renameSync(path.join(out, f), path.join(out, final));
  lines.push(`- \`${final}\`: ${start.toFixed(1)}–${last.toFixed(1)} s`);
});
fs.writeFileSync(path.join(out, `${name}-index.md`), lines.join("\n") + "\n");
console.log(`${sheets.length} sheet(s) in ${path.relative(process.cwd(), out) || "."}; index ${name}-index.md`);

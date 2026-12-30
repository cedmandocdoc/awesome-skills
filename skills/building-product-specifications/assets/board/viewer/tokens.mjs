// Writes system/tokens.css from the front matter of ../design.md: variables, and one class per type style.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

const isStyle = (v) => v && typeof v === "object" && ("fontFamily" in v || "fontSize" in v);
const isMotion = (v) => v && typeof v === "object" && "duration" in v;
const flat = (o, stop, path = []) => Object.entries(o ?? {}).flatMap(([k, v]) =>
  v && typeof v === "object" && !stop?.(v) ? flat(v, stop, [...path, k]) : [[[...path, k].join("-"), v]]);
const family = (f) => (f.includes(",") ? f : `"${f}", system-ui, sans-serif`);

export function writeTokens(root) {
  const file = join(root, "../design.md");
  const yaml = existsSync(file) && /^---\n([\s\S]*?)\n---/.exec(readFileSync(file, "utf8"))?.[1];
  const d = yaml ? parse(yaml) : {};
  const vars = [
    ...flat(d.colors).map(([k, v]) => `--color-${k}: ${v};`),
    ...flat(d.spacing).map(([k, v]) => `--spacing-${k}: ${v};`),
    ...flat(d.rounded).map(([k, v]) => `--rounded-${k}: ${v};`),
    ...flat(d.motion, isMotion).map(([k, v]) => `--motion-${k}: ${v.duration} ${v.timingFunction ?? "ease"} ${v.delay ?? "0ms"};`),
  ];
  const type = flat(d.typography, isStyle).map(([k, t]) =>
    `.${k} { font: ${t.fontWeight ?? 400} ${t.fontSize}/${t.lineHeight ?? 1.5} ${family(t.fontFamily)}; letter-spacing: ${t.letterSpacing ?? "normal"};${t.fontVariation ? ` font-variation-settings: ${t.fontVariation};` : ""}${t.fontFeature ? ` font-feature-settings: ${t.fontFeature};` : ""} }`);
  const css = `/* Generated from design.md. Never edited. */\n:root {\n${vars.map((v) => `  ${v}`).join("\n")}\n}\n${type.join("\n")}\n`;
  const out = join(root, "system/tokens.css");
  if (!existsSync(out) || readFileSync(out, "utf8") !== css) writeFileSync(out, css);
}

export const tokens = () => ({
  name: "design-tokens",
  configResolved: (c) => writeTokens(c.root),
  configureServer(s) {
    const file = join(s.config.root, "../design.md");
    s.watcher.add(file);
    s.watcher.on("change", (f) => { if (f === file) writeTokens(s.config.root); });
  },
});

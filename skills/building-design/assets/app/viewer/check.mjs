// Checks that everything in the design fits together, and that design.md follows its format.
import { existsSync, readFileSync } from "node:fs";
import { lint } from "@google/design.md/linter";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true, include: [] }, cacheDir: "node_modules/.vite-check" }); // its own cache: the viewer may be open meanwhile
const { groups, drafts, flows, components, errors, notes } = (await server.ssrLoadModule("/viewer/registry.ts")).describe();
await server.close();
if (existsSync("design.md")) for (const f of lint(readFileSync("design.md", "utf8")).findings) if (f.severity !== "info") (f.severity === "error" ? errors : notes).push(`design.md: ${f.message}`);

const screens = groups.flatMap((g) => g.screens);
for (const e of errors) console.error(`Error: ${e}`);
for (const n of notes) console.log(n);
for (const d of drafts) console.log(`To choose: ${d.question}`);
console.log(`${screens.length} screens, ${screens.reduce((n, s) => n + s.views.length, 0)} views, ${flows.length} flows, ${components.length} components, ${drafts.length} drafts, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);

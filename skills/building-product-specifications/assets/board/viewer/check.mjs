// Checks the board against the specs, and says what is still open on it.
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error", optimizeDeps: { noDiscovery: true, include: [] }, cacheDir: "node_modules/.vite-check" }); // its own cache: the viewer may be open meanwhile
const { groups, drafts, flows, components, errors, notes, missing } = (await server.ssrLoadModule("/viewer/registry.ts")).describe();
await server.close();

const screens = groups.flatMap((g) => g.screens);
for (const e of errors) console.error(`Error: ${e}`);
for (const n of notes) console.log(n);
for (const [fact, on] of Object.entries(missing)) console.log(`Missing: [${fact}] on ${on.join(", ")}`);
for (const d of drafts) console.log(`To choose: ${d.question}`);
console.log(`${screens.length} screens, ${screens.reduce((n, s) => n + s.views.length, 0)} views, ${flows.length} flows, ${components.length} components, ${drafts.length} drafts, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);

// The screens as the specs name them: every row under "## Screens" in features/<feature>/frd.md, features in the order of the PRD.
export interface Listed { app?: string; name: string; feature: string; key: string } // key: "home", or "phone/home" when the table stands under a heading for its app

const frds = import.meta.glob<string>("../../features/*/frd.md", { eager: true, query: "?raw", import: "default" });
const prd = Object.values(import.meta.glob<string>("../../prd.md", { eager: true, query: "?raw", import: "default" }))[0] ?? "";

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const part = (source: string, name: string) => new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, "m").exec(source)?.[1] ?? "";
const cells = (line: string) => line.split("|").slice(1, -1).map((c) => c.trim());

const order = part(prd, "Features").split("\n").filter((l) => l.startsWith("|")).slice(2).map((l) => slug(cells(l)[1] ?? ""));
const place = (feature: string) => (order.indexOf(feature) + 1 || order.length + 1);

export const listed: Listed[] = Object.entries(frds)
  .map(([path, source]) => ({ feature: path.split("/").at(-2)!, source }))
  .sort((a, b) => place(a.feature) - place(b.feature))
  .flatMap(({ feature, source }) => {
    const all: Listed[] = [];
    let app: string | undefined, row = 0;
    for (const line of part(source, "Screens").split("\n")) {
      if (line.startsWith("### ")) app = line.slice(4).trim();
      if (!line.startsWith("|")) { row = 0; continue; }
      if (++row < 3) continue; // the names of the columns, and the line below them
      const name = cells(line)[0];
      if (name) all.push({ app, name, feature, key: `${app ? `${slug(app)}/` : ""}${slug(name)}` });
    }
    return all;
  });

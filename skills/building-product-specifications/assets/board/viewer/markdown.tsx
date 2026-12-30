// design.md, drawn.
import type { ReactNode } from "react";

export const look = Object.values(import.meta.glob<string>("../../design.md", { eager: true, query: "?raw", import: "default" }))[0] ?? "";

// Enough Markdown for these files.
export function draw(source: string): ReactNode[] {
  const out: ReactNode[] = [], front = /^---\n([\s\S]*?)\n---\n/.exec(source);
  const lines = source.slice(front?.[0].length ?? 0).replace(/<!--[\s\S]*?-->/g, "").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], item = /^(-|\d+\.) (.*)/.exec(line), head = /^(#+) (.*)/.exec(line);
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      for (; lines[i]?.startsWith("|"); i++) rows.push(lines[i].split("|").slice(1, -1).map((c) => c.trim()));
      const [top, , ...rest] = rows;
      out.push(<table key={i}><thead><tr>{top.map((c, n) => <th key={n}>{words(c)}</th>)}</tr></thead><tbody>{rest.map((r, n) => <tr key={n}>{r.map((c, m) => <td key={m}>{words(c)}</td>)}</tr>)}</tbody></table>);
    } else if (head) {
      const Tag = head[1].length === 1 ? "h2" : head[1].length === 2 ? "h3" : "h4";
      out.push(<Tag key={i}>{words(head[2])}</Tag>);
    } else if (item) out.push(<li key={i} data-no={item[1] === "-" ? "•" : `${item[1]} `}>{words(item[2])}</li>);
    else if (line.trim()) out.push(<p key={i}>{words(line)}</p>);
  }
  if (front) out.push(<h3 key="values">Values</h3>, <pre key="front">{front[1]}</pre>);
  return out;
}

export const words = (s: string): ReactNode[] => s.split(/(`[^`]+`|\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((x, i) => {
  if (/^`components\//.test(x)) { const id = x.slice(12, -1), name = id.replace(/-/g, " "); return <a key={i} href={`#/system/components/${id}`}>{name.charAt(0).toUpperCase() + name.slice(1)}</a>; }
  if (x.startsWith("`")) return <code key={i}>{x.slice(1, -1)}</code>;
  if (x.startsWith("**")) return <b key={i}>{words(x.slice(2, -2))}</b>;
  const link = /^\[([^\]]+)\]\((.+)\)$/.exec(x);
  return link ? <a key={i} href={link[2]}>{link[1]}</a> : x;
});

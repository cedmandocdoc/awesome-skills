// What every screen shares, shown and not only told: design.md and components/.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { draw, look, words } from "./markdown";
import type { ComponentInfo, Registry } from "./registry";

export interface Entry { id: string; title: string; body: ReactNode; shows?: string } // shows: its picture on a card
export interface Group { id: string; title: string; about: string; entries: Entry[] }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const NAMES: Record<string, string> = {
  "Colors": "Color", "Elevation & Depth": "Elevation", "Shapes": "Shape", "Motion & Micro-interaction": "Motion", "Voice & Content Strategy": "Voice and content",
};
const byName = <T extends { title: string }>(all: T[]) => [...all].sort((a, b) => a.title.localeCompare(b.title));

export function groupsOf(reg: Registry): Group[] {
  const sections = look.replace(/^---\n[\s\S]*?\n---\n/, "").split(/^## /m).slice(1).map((s) => { const [name, ...body] = s.split("\n"); return { name, body: body.join("\n") }; });
  const entry = (name: string, body: ReactNode): Entry => ({ id: slug(NAMES[name] ?? name), title: NAMES[name] ?? name, body });
  return [
    { id: "foundations", title: "Foundations", about: "What everything is built on: color, type, space and wording.", entries: sections.filter((s) => s.name !== "Components").map((s) => entry(s.name, <><Drawn of={s.name} reg={reg} />{draw(s.body)}</>)) },
    { id: "components", title: "Components", about: "The pieces that the screens are made of. Open one to see every way it can look.", entries: byName(reg.components).map((c) => ({ id: c.id.slice(11), title: c.title, shows: `${c.id}#${c.variants[0]}`, body: <><p>{words(c.purpose)}</p><Looks reg={reg} of={c} />{c.on.length > 0 && <p className="dv-soft">On: {c.on.length > 8 ? `${c.on.length} screens` : c.on.join(", ")}</p>}</> })) },
  ].filter((g) => g.entries.length);
}

// Foundations stay few: one page, and the sidebar leads to a place on it. Components grow with the product: cards, and a page for each.
export function System({ reg, group, open, asked, onSee }: { reg: Registry; group: Group; open?: string; asked: number; onSee: (id?: string) => void }) {
  const page = useRef<HTMLElement>(null), own = group.id !== "foundations", one = own ? group.entries.find((e) => e.id === open) : undefined;

  // Goes to the chosen place, and stays there while the drawings above it get their height.
  useEffect(() => {
    const el = page.current!, top = () => { const it = open && !own && el.querySelector<HTMLElement>(`#${CSS.escape(open)}`); el.scrollTop = it ? it.offsetTop - 24 : 0; };
    let free = false;
    const let_go = () => { free = true; };
    const see = () => {
      if (own || !free) return;
      const all = [...el.querySelectorAll<HTMLElement>("section")], end = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      onSee((end ? all.at(-1) : all.filter((s) => s.offsetTop - 120 <= el.scrollTop).at(-1))?.id);
    };
    top();
    onSee(open);
    const ro = new ResizeObserver(() => { if (!free) top(); });
    ro.observe(el.firstElementChild!);
    for (const e of ["wheel", "pointerdown", "keydown", "touchmove"]) el.addEventListener(e, let_go, { passive: true });
    el.addEventListener("scroll", see);
    return () => { ro.disconnect(); for (const e of ["wheel", "pointerdown", "keydown", "touchmove"]) el.removeEventListener(e, let_go); el.removeEventListener("scroll", see); };
  }, [group.id, open, asked]);

  return (
    <main className="dv-page" ref={page} tabIndex={-1}><div className="dv-text dv-system">
      {one ? <><h2>{one.title}</h2>{one.body}</> : <>
        <h2>{group.title}</h2>
        <p>{group.about}</p>
        {own
          ? <div className="dv-cards">{group.entries.map((e) => <a key={e.id} href={`#/system/${group.id}/${e.id}`}>{e.shows ? <Small reg={reg} of={e.shows} /> : <i />}<b>{e.title}</b></a>)}</div>
          : group.entries.map((e) => <section key={e.id} id={e.id}><h3>{e.title}</h3>{e.body}</section>)}
      </>}
    </div></main>
  );
}

const pageOf = (reg: Registry, css: string, html: string) => `<!doctype html><html><head>${reg.css.map((c) => `<style>${c}</style>`).join("")}<style>${css}</style></head><body>${html}</body></html>`;

// One look of a component, small enough for a card.
function Small({ reg, of }: { reg: Registry; of: string }) {
  const doc = useMemo(() => {
    const id = of.split("#")[0], w = reg.components.find((x) => x.id === id)?.width;
    return pageOf(reg, "html,body{height:100%}body{display:grid;place-items:center;overflow:hidden}", `<div style="width:${w ? `${w}px` : "max-content"}">${reg.pictures[of] ?? ""}</div>`);
  }, [reg, of]);
  return <iframe srcDoc={doc} title={of} tabIndex={-1} onLoad={(e) => {
    const f = e.currentTarget, d = f.contentDocument!, it = d.body.firstElementChild as HTMLElement;
    const fit = () => { it.style.zoom = "1"; it.style.zoom = String(Math.min(1, (f.clientWidth - 32) / it.offsetWidth, (f.clientHeight - 32) / it.offsetHeight)); };
    fit(); d.fonts.ready.then(fit);
  }} />;
}

type Values = Record<string, any>;
const flat = (o: Values = {}, before = ""): [string, string][] => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? flat(v, `${before}${k}-`) : [[before + k, String(v)] as [string, string]]));

// The values of one section, drawn.
function Drawn({ of, reg }: { of: string; reg: Registry }): ReactNode {
  const v = reg.values as Values;
  if (of === "Colors") return <div className="dv-swatches">{flat(v.colors).map(([name, color]) => <div key={name}><i style={{ background: color }} /><b>{name}</b><span>{color}</span></div>)}</div>;
  if (of === "Typography") return <Sheet reg={reg} html={Object.entries(v.typography as Values ?? {}).map(([name, t]) => `<p style="margin:0 0 4px;font:12px system-ui;color:#6e6e76">${name} · ${t.fontSize}</p><p class="${name}" style="margin:0 0 20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v.description ?? reg.name}</p>`).join("")} />;
  if (of === "Layout") return <div className="dv-spaces">{flat(v.spacing).map(([name, size]) => <div key={name}><b>{name}</b><span>{size}</span><i style={{ width: size }} /></div>)}</div>;
  if (of === "Shapes") return <div className="dv-swatches">{flat(v.rounded).map(([name, r]) => <div key={name}><i className="dv-corner" style={{ borderRadius: r }} /><b>{name}</b><span>{r}</span></div>)}</div>;
  return null;
}

const WIDE = 750; // one that is wider, such as the frame of a desktop page, is drawn smaller
function Looks({ reg, of }: { reg: Registry; of: ComponentInfo }) {
  const zoom = Math.min(1, WIDE / (of.width ?? 1));
  return <Sheet reg={reg} html={`<div style="display:flex;flex-wrap:wrap;gap:28px 32px;align-items:flex-start">${of.variants.map((v) => `<div><p style="margin:0 0 8px;font:12px system-ui;color:#6e6e76">${v}</p><div class="dv-component" style="max-width:none;width:${of.width ? `${of.width}px` : "max-content"};zoom:${zoom}">${reg.pictures[`${of.id}#${v}`] ?? ""}</div></div>`).join("")}</div>`} />;
}

// Drawn with the design's own styles, apart from the viewer's, and as tall as what is in it.
function Sheet({ reg, html }: { reg: Registry; html: string }) {
  const [height, setHeight] = useState(80);
  const doc = useMemo(() => pageOf(reg, "html,body{height:auto}body{padding:20px;overflow:hidden}", `<div>${html}</div>`), [reg, html]);
  return <iframe className="dv-sheet" srcDoc={doc} title="Drawn" tabIndex={-1} style={{ height }} onLoad={(e) => {
    const d = e.currentTarget.contentDocument!, fit = () => setHeight(d.body.firstElementChild!.scrollHeight + 40);
    fit(); d.fonts.ready.then(fit); new ResizeObserver(fit).observe(d.body.firstElementChild!);
  }} />;
}

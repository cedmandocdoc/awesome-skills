// Reads every *.design.ts and flows.ts, renders each view once, and describes the whole design.
// Which screens there are comes from the specs; the viewer and check.mjs use this description.
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { parse } from "yaml";
import { listed } from "./specs";
import type { ComponentDesign, DraftDesign, Flow, Move, ScreenDesign, Viewport } from "../system/define";

export interface ScreenInfo {
  id: string; // group/screen
  title: string;
  area?: string; // the folder between group and screen, when a group has many screens
  viewports: Viewport[];
  main: string; // the view on the board, and where a link without a view leads
  views: { id: string; note?: string }[];
  moves: Record<string, Move>;
}
export interface GroupInfo { id: string; title: string; screens: ScreenInfo[] }
export interface ComponentInfo { id: string; title: string; purpose: string; variants: string[]; width?: number; on: string[] } // on: the screens that use it
export interface Step { screen: string; view: string; text: string; by?: string; message?: string; click?: boolean } // by: the control used, or what happened
export interface FlowInfo { title: string; steps: Step[] }
export interface DraftInfo extends Pick<ScreenInfo, "id" | "title" | "viewports" | "main" | "area" | "views"> { question: string; about: string[] }
export interface Registry { groups: GroupInfo[]; drafts: DraftInfo[]; components: ComponentInfo[]; flows: FlowInfo[]; errors: string[]; notes: string[]; missing: Record<string, string[]>; name: string; values: Record<string, unknown>; pictures: Record<string, string>; css: string[] }
export interface Target { id: string; view: string }

const designs = import.meta.glob<{ default?: ComponentDesign | ScreenDesign }>(["/components/*/*.design.ts", "/screens/**/*.design.ts"], { eager: true });
const draftFiles = import.meta.glob<{ default?: DraftDesign }>("/drafts/*/*.draft.ts", { eager: true });
const look = Object.values(import.meta.glob<string>("../../design.md", { eager: true, query: "?raw", import: "default" }))[0] ?? "";
const styles = (o: Record<string, string>) => Object.entries(o).sort().map(([, css]) => css);
const css = [
  ...styles(import.meta.glob<string>(["/system/tokens.css", "/system/base.css"], { eager: true, query: "?inline", import: "default" })).reverse(),
  ...styles(import.meta.glob<string>("/components/*/*.css", { eager: true, query: "?inline", import: "default" })),
  ...styles(import.meta.glob<string>("/screens/**/*.css", { eager: true, query: "?inline", import: "default" })),
  ...styles(import.meta.glob<string>("/drafts/*/*.css", { eager: true, query: "?inline", import: "default" })),
  ...styles(import.meta.glob<string>("/viewer/frame.css", { eager: true, query: "?inline", import: "default" })),
];
const code = import.meta.glob<string>(["/screens/**/*.tsx", "/components/*/*.tsx"], { eager: true, query: "?raw", import: "default" });
const flowFiles = import.meta.glob<{ default?: Flow[] }>("/flows.ts", { eager: true });
const components = new Map<string, ComponentDesign>();
const screens = new Map<string, ScreenDesign>();
const drafts = new Map(Object.entries(draftFiles).filter(([, m]) => m.default).map(([path, m]) => [path.split("/").slice(1, 3).join("/"), m.default!]));
const areas = new Map<string, string>(), twice: string[] = [];
for (const [path, mod] of Object.entries(designs)) {
  const [, folder, ...rest] = path.replace(/\.design\.ts$/, "").split("/").filter(Boolean), file = rest.pop()!;
  if (mod.default?.kind === "component") components.set(`components/${folder}`, mod.default);
  if (mod.default?.kind === "screen") {
    const id = `${folder}/${file}`; // without the area, so moving a screen breaks no link
    if (screens.has(id)) twice.push(id);
    screens.set(id, mod.default);
    if (rest.length) areas.set(id, rest.join("/"));
  }
}

const mainOf = (s: ScreenDesign) => s.main ?? Object.keys(s.views)[0];
const titleOf = (id: string) => {
  const name = id.split("/").pop()!.replace(/-/g, " ");
  return name.charAt(0).toUpperCase() + name.slice(1);
};

export function resolve(t: Target): { Component: ComponentType<any>; props: Record<string, unknown>; width?: number } | null {
  const p = components.get(t.id);
  if (p) return { Component: p.component, props: { ...p.base, ...(p.variants[t.view] ?? Object.values(p.variants)[0]) }, width: p.width };
  const d = drafts.get(t.id), option = d && (d.options[t.view] ?? Object.values(d.options)[0]);
  if (option) return { Component: option.component, props: option.props ?? {} };
  const s = screens.get(t.id);
  if (s) return { Component: s.component, props: { ...s.base, ...(s.views[t.view] ?? s.views[mainOf(s)])?.props } };
  return null;
}

const text = (s: string) => s.replace(/<[^>]*>/g, " ").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => { const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag); return m ? text(m[1]) : undefined; };

export function describe(): Registry {
  const errors: string[] = twice.map((id) => `${id}: two screens have this name`), notes: string[] = [];
  const pictures: Record<string, string> = {}; // each view as plain HTML: the viewer shows many at once
  const render = (id: string, view: string) => {
    try {
      const r = resolve({ id, view })!;
      return (pictures[`${id}#${view}`] = renderToStaticMarkup(createElement(r.Component, r.props)));
    } catch (e) { errors.push(`${id} › ${view}: doesn't render: ${(e as Error).message}`); return ""; }
  };
  const find = (to: string, from: string) => {
    const [id, view] = [to.split("#")[0] || from, to.split("#")[1]];
    const s = screens.get(id);
    return s && (!view || view in s.views) ? { screen: id, view: view ?? mainOf(s) } : null;
  };

  // Every link drawn: "screen#view" → the control and where it leads.
  const links = new Map<string, { name: string; to: string }[]>();
  const reached = new Set<string>();
  const groups = new Map<string, GroupInfo>();
  const row = (id: string) => listed.findIndex((l) => l.key === id || l.key === id.split("/")[1]); // where the specs name it
  for (const [id, s] of [...screens].sort((a, b) => row(a[0]) - row(b[0]))) {
    if (row(id) < 0) errors.push(`${id}: no spec has this screen. Add it to Screens in its FRD, or remove it here`);
    if (!(mainOf(s) in s.views)) { errors.push(`${id}: main "${s.main}" isn't in views`); continue; }
    for (const view of Object.keys(s.views)) {
      const where = `${id} › ${view}`, html = render(id, view), here: { name: string; to: string }[] = [];
      for (const [, tag, inner] of html.matchAll(/<(?:button|a)\b([^>]*)>([\s\S]*?)<\/(?:button|a)>/g)) {
        const label = attr(tag, "aria-label") ?? text(inner), key = attr(tag, "data-control"), name = key ?? label, goto = attr(tag, "data-goto");
        if (/\sdisabled=/.test(tag)) continue;
        if (goto === undefined) { notes.push(`${id}: "${name}" opens nothing`); continue; }
        const t = find(goto, id);
        if (!t) { errors.push(`${where}: "${label}" leads to "${goto}", which doesn't exist`); continue; }
        const to = `${t.screen}#${t.view}`;
        here.push({ name, to });
        if (to !== `${id}#${view}`) reached.add(to);
      }
      if ((html.match(/\sdata-goto=/g)?.length ?? 0) > (html.match(/<(?:button|a)\b[^>]*\sdata-goto=/g)?.length ?? 0)) errors.push(`${where}: data-goto belongs on a button or a link`);
      links.set(`${id}#${view}`, here);
    }
    const g = id.split("/")[0];
    if (!groups.has(g)) groups.set(g, { id: g, title: titleOf(g), screens: [] });
    groups.get(g)!.screens.push({
      id, title: listed[row(id)]?.name ?? titleOf(id), area: areas.get(id), viewports: s.viewports, main: mainOf(s), moves: s.moves ?? {},
      views: Object.entries(s.views).map(([v, x]) => ({ id: v, note: x.note })),
    });
  }

  const flows = (Object.values(flowFiles)[0]?.default ?? []).map((f) => {
    const steps: Step[] = [];
    for (const step of f.steps) {
      const { to, text } = step, t = find(to, "");
      if (!t) { errors.push(`Flow "${f.title}": "${to}" doesn't exist`); continue; }
      const last = steps.at(-1), here = `${t.screen}#${t.view}`;
      if (step.when) { steps.push({ ...t, text, by: step.when, message: step.message }); reached.add(here); continue; }
      const ways = last ? [...new Set(links.get(`${last.screen}#${last.view}`)!.filter((l) => l.to === here).map((l) => l.name))] : [];
      const by = step.use ? ways.find((w) => w === step.use) : ways[0];
      if (last && !by) errors.push(`Flow "${f.title}": no control${step.use ? ` "${step.use}"` : ""} on ${last.screen} › ${last.view} leads to ${t.screen} › ${t.view}`);
      if (!step.use && ways.length > 1) errors.push(`Flow "${f.title}": ${ways.map((w) => `"${w}"`).join(" and ")} on ${last!.screen} lead to ${t.screen} › ${t.view}. Name one with use`);
      steps.push({ ...t, text, by, click: !!by });
    }
    return { title: f.title, steps };
  });

  for (const [id, s] of screens) Object.entries(s.views).forEach(([v, x]) => {
    if (v !== mainOf(s) && !x.note && !reached.has(`${id}#${v}`)) errors.push(`${id} › ${v}: nothing leads here. Link a control to it, or say in its note when it happens`);
  });
  for (const [id, p] of components) for (const v of Object.keys(p.variants)) render(id, v);

  for (const [id, d] of drafts) {
    for (const o of Object.keys(d.options)) render(id, o);
    if (Object.keys(d.options).length < 2) errors.push(`${id}: needs two options to compare`);
    for (const x of d.about ?? []) if (!screens.has(x) && !components.has(x)) errors.push(`${id}: about "${x}", which doesn't exist`);
  }

  for (const l of listed) if (![...screens.keys()].some((id) => l.key === id || l.key === id.split("/")[1])) notes.push(`Not drawn: ${l.name} (${l.feature})`);

  // The screens each component is on, also through another component.
  const uses = (source = "") => [...new Set([...source.matchAll(/["'](?:\.\.\/)+(?:components\/)?([\w-]+)\/[A-Z]/g)].map((m) => `components/${m[1]}`))].filter((c) => components.has(c));
  const inside = new Map([...components.keys()].map((c) => [c, Object.entries(code).filter(([path]) => path.startsWith(`/${c}/`)).flatMap(([, x]) => uses(x))]));
  const reach = (c: string, seen = new Set<string>()): Set<string> => { if (!seen.has(c)) { seen.add(c); inside.get(c)?.forEach((x) => reach(x, seen)); } return seen; };
  const on = new Map<string, string[]>();
  for (const g of groups.values()) for (const s of g.screens) {
    const [, source] = Object.entries(code).find(([path]) => path.startsWith(`/screens/${g.id}/`) && path.split("/").pop()!.slice(0, -4).toLowerCase() === s.id.split("/")[1].replace(/-/g, "")) ?? [];
    if (!source) errors.push(`${s.id}: no .tsx file of the same name`);
    for (const c of new Set(uses(source).flatMap((x) => [...reach(x)]))) on.set(c, [...(on.get(c) ?? []), s.title]);
  }

  // What stands in [brackets]: a fact that nobody has given yet.
  const missing: Record<string, string[]> = {};
  for (const g of groups.values()) for (const s of g.screens) for (const v of s.views) for (const [, m] of text(pictures[`${s.id}#${v.id}`] ?? "").matchAll(/\[([\p{L}\p{N}][^\]]*)\]/gu)) if (!(missing[m] ??= []).includes(s.title)) missing[m].push(s.title);

  const front = parse(/^---\n([\s\S]*?)\n---/.exec(look)?.[1] ?? "") ?? {};

  return {
    pictures, css, notes: [...new Set(notes)], missing, name: front.name ?? "Design", values: front,
    drafts: [...drafts].map(([id, d]) => ({ id, title: d.title ?? titleOf(id), question: d.question, about: d.about ?? [], viewports: d.viewports, main: Object.keys(d.options)[0], views: Object.entries(d.options).map(([o, x]) => ({ id: o, note: x.note })) })),
    groups: [...groups.values()], flows, errors: [...new Set(errors)],
    components: [...components].map(([id, p]) => ({ id, title: p.title ?? titleOf(id), purpose: p.purpose, variants: Object.keys(p.variants), width: p.width, on: on.get(id) ?? [] })),
  };
}

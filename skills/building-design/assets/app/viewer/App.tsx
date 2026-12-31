// One sidebar, and a board that shows what is chosen there. Everything on the board is a picture; a screen that is opened runs.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import "./viewer.css";
import { Board } from "./Board";
import { SIZES } from "./sizes";
import { System, groupsOf } from "./System";
import { findControl } from "./control";
import type { DraftInfo, FlowInfo, GroupInfo, Registry, ScreenInfo } from "./registry";
import type { Viewport } from "../system/define";

const NAMES: Record<Viewport, string> = { desktop: "Desktop", tablet: "Tablet", mobile: "Phone" };

// The address holds what is open: #/phone, #/phone/home/First visit, #/flows/2, #/flows/2/3 (its third step), #/office/:payroll (one area)
const path = (...p: (string | number)[]) => `#/${p.map(encodeURIComponent).join("/")}`;
const link = (to: string) => { const [id, view] = to.split("#"); return path(...id.split("/"), ...(view ? [view] : [])); };
const read = () => location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
const current = (on: boolean) => (on ? "page" as const : undefined);

export function App() {
  const [reg, setReg] = useState<Registry | null>(null);
  const [at, setAt] = useState(read);
  useEffect(() => {
    const hash = () => setAt(read());
    const all = (e: MessageEvent) => { if (e.data?.type === "all") setReg(e.data.registry); };
    window.addEventListener("hashchange", hash);
    window.addEventListener("message", all);
    return () => { window.removeEventListener("hashchange", hash); window.removeEventListener("message", all); };
  }, []);

  return <>
    <iframe src="/?frame&all" title="Description" hidden />
    {reg && <Design reg={reg} at={at} />}
  </>;
}

function Design({ reg, at }: { reg: Registry; at: string[] }) {
  const no = Math.max(1, Math.min(reg.flows.length, Number(at[1]) || 1)), task = at[0] === "flows" ? reg.flows[no - 1] : undefined;
  const shared = useMemo(() => groupsOf(reg), [reg]), system = at[0] === "system" ? shared.find((g) => g.id === at[1]) ?? shared[0] : undefined, [seen, setSeen] = useState<string>(), [asked, setAsked] = useState(0); // asked: a click on the place that is chosen already goes back to it
  const trying = reg.drafts.length > 0 && (at[0] === "drafts" || (!reg.groups.length && !system)), draft = trying ? reg.drafts.find((d) => d.id === `drafts/${at[1]}`) ?? (reg.drafts.length === 1 ? reg.drafts[0] : undefined) : undefined;
  const group = task || system || trying ? undefined : reg.groups.find((g) => g.id === at[0]) ?? reg.groups[0];
  const all = reg.groups.flatMap((g) => g.screens), only = all.length === 1 ? all[0] : undefined;
  const screen = task || system || trying ? undefined : only ?? group?.screens.find((s) => s.id === `${at[0]}/${at[1]}`);
  const view = screen && viewOf(screen, at[2]);

  // A group with areas shows one of them at a time.
  const areaOf = (g: GroupInfo) => screen?.area ?? g.screens.find((s) => `:${s.area}` === at[1])?.area ?? g.screens[0].area;
  const area = group && areaOf(group);

  // The sidebar: three menus, and only the list of the one that is chosen. A list has names, or groups with names in them, never deeper; the group you are in is open.
  const several = reg.groups.length > 1, startOf = (f: FlowInfo) => f.steps[0]?.screen.split("/")[0];
  const screens = (g: GroupInfo): Row[] => [...new Set(g.screens.map((s) => s.area))].flatMap((a) => {
    const inside = g.screens.filter((s) => s.area === a).map((s) => ({ title: s.title, to: link(s.id), on: s === screen }));
    return a ? [{ title: nameOf(a), to: path(g.id, `:${a}`), on: a === area && !screen, inside, open: a === area }] : inside;
  });
  const flows = (app?: string): Row[] => reg.flows.flatMap((f, i) => (app && startOf(f) !== app ? [] : [{ title: f.title, to: path("flows", i + 1), on: f === task }]));
  const byApp = (): Row[] => reg.groups.map((g) => ({ g, inside: flows(g.id) })).filter((x) => x.inside.length).map(({ g, inside }) => ({ title: g.title, to: inside[0].to, inside, open: startOf(task!) === g.id }));
  const menus = [
    ...(!reg.groups.length && reg.drafts.length ? [] : [{ title: "Screens", to: only ? link(only.id) : path(reg.groups[0]?.id ?? ""), on: !task && !system && !trying }]),
    ...(reg.flows.length ? [{ title: "User flows", to: path("flows"), on: !!task }] : []),
    ...(shared.length ? [{ title: "Design system", to: path("system"), on: !!system }] : []),
    ...(reg.drafts.length ? [{ title: "Drafts", to: path("drafts"), on: trying }] : []),
  ];
  const rows: Row[] = task ? (several && reg.flows.length > 8 ? byApp() : flows())
    : system ? shared.map((g) => ({ title: g.title, to: path("system", g.id), on: g === system && !seen, open: g === system, inside: g.entries.map((e) => ({ title: e.title, to: path("system", g.id, e.id), on: g === system && e.id === seen })) }))
    : trying ? reg.drafts.map((d) => ({ title: d.title, to: link(d.id), open: d === draft, inside: d.views.map((v) => ({ title: v.id, to: link(`${d.id}#${v.id}`), on: d === draft && v === viewOf(d, at[2]) })) }))
    : group ? screens(group) : [];
  return <>
    {task ? <Task key={no} reg={reg} task={task} no={no} at={Math.max(0, Math.min(task.steps.length, Number(at[2]) || 1) - 1)} />
      : draft ? <Open key={draft.id} reg={reg} group="drafts" screen={draft} now={viewOf(draft, at[2])} question={draft.question} all={!at[2]} />
      : trying ? <Board about="drafts"><Screens reg={reg} screens={reg.drafts} /></Board>
      : screen ? <Open reg={reg} group={group!.id} screen={screen} now={view!} />
      : group ? <Board about={`${group.id}/${area}`}><Screens reg={reg} screens={group.screens.filter((s) => s.area === area)} /></Board>
      : system ? <System key={system.id} reg={reg} group={system} open={at[2]} asked={asked} onSee={setSeen} />
      : <p className="dv-empty">Nothing drawn yet.</p>}
    <nav className="dv-side dv-glass" aria-label="Design">
      <h1>{reg.name}</h1>
      {menus.map((m) => <a key={m.title} className="dv-menu" href={m.to} aria-current={m.on || undefined}><svg viewBox="0 0 16 16" aria-hidden>{ICONS[m.title]}</svg>{m.title}</a>)}
      <hr />
      {group && several && <label className="dv-app"><select aria-label="App" value={group.id} onChange={(e) => { location.hash = path(e.target.value); }}>{reg.groups.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}</select></label>}
      <List key={menus.find((m) => m.on)?.title} rows={rows} seen={`${at.join("/")} ${seen}`} onGo={() => setAsked(asked + 1)} />
    </nav>
  </>;
}

interface Row { title: string; to: string; on?: boolean; inside?: Row[]; open?: boolean }
const ICONS: Record<string, ReactNode> = {
  "Screens": <><rect x="2" y="3" width="12" height="10" rx="2" /><path d="M2 6h12" /></>,
  "User flows": <><circle cx="3.5" cy="8" r="1.8" /><circle cx="12.5" cy="8" r="1.8" /><path d="M5.3 8h5.4" /></>,
  "Drafts": <><path d="M3 13l.7-3L11 2.7a1.2 1.2 0 0 1 1.7 0l.6.6a1.2 1.2 0 0 1 0 1.7L6 12.3z" /></>,
  "Design system": <><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" /><circle cx="11.2" cy="11.2" r="2.3" /></>,
};

function List({ rows, seen, onGo }: { rows: Row[]; seen: string; onGo: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current!.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" }); }, [seen]); // in a long list, the place you are at stays in sight
  const draw = (all: Row[]) => all.map((r) => (
    <div key={r.to + r.title}>
      <a href={r.to} aria-current={current(!!r.on)} data-open={r.open || undefined}>{r.title}</a>
      {r.open && <div className="dv-in">{draw(r.inside!)}</div>}
    </div>
  ));
  return <div ref={box} className="dv-list" onClick={(e) => { if ((e.target as Element).closest("a")) onGo(); }}>{draw(rows)}</div>;
}

const nameOf = (folder: string) => folder.charAt(0).toUpperCase() + folder.slice(1).replace(/-/g, " ");
type Shown = Pick<ScreenInfo, "id" | "title" | "viewports" | "main" | "area" | "views">; // a screen, or a draft with its options
const viewOf = (s: Shown, id?: string) => s.views.find((v) => v.id === id) ?? s.views.find((v) => v.id === s.main)!;
const pageOf = (reg: Registry, body: string) => `<!doctype html><html><head>${reg.css.map((c) => `<style>${c}</style>`).join("")}</head><body>${body}</body></html>`;
const Item = ({ label, note, children }: { label: string; note?: string; children: ReactNode }) => <figure><figcaption>{label}{note && <p>{note}</p>}</figcaption>{children}</figure>;

// One view as a still page. With mark, a ring shows the control that a task uses next, and clicking it goes on.
function Picture({ reg, id, view, viewport, mark }: { reg: Registry; id: string; view: string; viewport: Viewport; mark?: { name: string; to?: string; again: number } }) {
  const [width, height] = SIZES[viewport];
  const [ring, setRing] = useState<{ left: number; top: number; width: number; height: number }>();
  const html = useMemo(() => pageOf(reg, `<div id="root">${reg.pictures[`${id}#${view}`] ?? ""}</div>`), [reg, id, view]);
  const measure = (doc: Document) => {
    const el = mark && findControl(doc, mark.name);
    if (!el) return;
    for (let box = el.parentElement; box; box = box.parentElement) {
      const below = el.getBoundingClientRect().bottom + 24 - Math.min(height, box.getBoundingClientRect().bottom);
      if (below > 0) box.scrollTop += below;
    }
    const { left, top, width, height: tall } = el.getBoundingClientRect();
    setRing({ left, top, width, height: tall });
  };
  return <span className={`dv-frame is-${viewport}`} style={{ width, height }}>
    <iframe srcDoc={html} title={view} tabIndex={-1} onLoad={(e) => { const doc = e.currentTarget.contentDocument!; measure(doc); doc.fonts.ready.then(() => measure(doc)); }} />
    {ring && mark && (mark.to
      ? <a key={mark.again} className={`dv-ring${mark.again ? " is-asked" : ""}`} style={ring} href={mark.to} aria-label={mark.name} onClick={(e) => e.stopPropagation()} />
      : <span className="dv-ring" style={ring} />)}
  </span>;
}

function Screens({ reg, screens }: { reg: Registry; screens: Shown[] }) {
  const wide = screens[0].viewports[0] === "desktop";
  return (
    <div className="dv-grid" style={{ gridTemplateColumns: `repeat(${Math.min(screens.length, wide ? Math.ceil(Math.sqrt(screens.length)) : 5)}, max-content)` }}>
      {screens.map((s) => <a key={s.id} href={link(s.id)}><Item label={s.title}><Picture reg={reg} id={s.id} view={s.main} viewport={s.viewports[0]} /></Item></a>)}
    </div>
  );
}

// One task, step by step: the step in the middle is large enough to read, and a sentence above it says what happens there.
function Task({ reg, task, no, at }: { reg: Registry; task: Registry["flows"][number]; no: number; at: number }) {
  const screens = reg.groups.flatMap((g) => g.screens), steps = task.steps, last = steps.length - 1;
  const to = (i: number) => path("flows", no, i + 1);
  const [asked, setAsked] = useState(0); // clicks beside the ring: it answers by lighting up
  useEffect(() => {
    setAsked(0);
    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && at > 0) location.hash = to(at - 1);
      if (e.key === "ArrowRight" && at < last) location.hash = to(at + 1);
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [no, at]);
  return <>
    <Board about={`task,${no}`} focus={at} caption={116}>
      <div className="dv-steps">
        {steps.map((s, i) => {
          const screen = screens.find((x) => x.id === s.screen)!, next = steps[i + 1], here = i === at;
          const step = (
            <figure style={{ width: SIZES[screen.viewports[0]][0] }}>
              <figcaption>{i + 1}. {screen.title}<p>{i > 0 && !s.click && s.by} {s.text}</p>{s.message && <q>{s.message}</q>}</figcaption>
              <Picture reg={reg} id={s.screen} view={s.view} viewport={screen.viewports[0]} mark={next?.click ? { name: next.by!, to: here ? to(i + 1) : undefined, again: here ? asked : 0 } : undefined} />
            </figure>
          );
          return here ? <div key={i} className="dv-now" onClick={() => setAsked(asked + 1)}>{step}</div> : <a key={i} href={to(i)}>{step}</a>;
        })}
      </div>
    </Board>
  </>;
}

// One screen with its views in a row. The one in the middle runs: a click in it goes on to other views and screens.
const GAP = 72;
function Open({ reg, group, screen, now, question, all }: { reg: Registry; group: string; screen: Shown | DraftInfo; now: Shown["views"][number]; question?: string; all?: boolean }) {
  const [chosen, setChosen] = useState<Viewport>();
  const [ready, setReady] = useState(false);
  const live = useRef<HTMLIFrameElement>(null), inside = useRef(false); // inside: the last change came from a click in the screen
  const size = chosen && screen.viewports.includes(chosen) ? chosen : screen.viewports[0], [width, height] = SIZES[size];
  const at = screen.views.indexOf(now), to = (i: number) => link(`${screen.id}#${screen.views[i].id}`);
  const latest = useRef({ screen, now, group, at });
  latest.current = { screen, now, group, at };
  const show = () => live.current?.contentWindow?.postMessage({ type: "show", target: { id: latest.current.screen.id, view: latest.current.now.id } }, "*");

  useEffect(() => {
    const key = (k: string) => {
      const { screen, group, at } = latest.current, next = screen.views[k === "ArrowLeft" ? at - 1 : k === "ArrowRight" ? at + 1 : -1];
      if (k === "Escape") location.hash = screen.area ? path(group, `:${screen.area}`) : path(group);
      else if (next) location.hash = link(`${screen.id}#${next.id}`);
    };
    const on = (e: MessageEvent) => {
      if (e.source !== live.current?.contentWindow) return;
      if (e.data?.type === "ready") show();
      if (e.data?.type === "shown") setReady(true);
      if (e.data?.type === "escape") key("Escape");
      if (e.data?.type === "goto" && !question) { inside.current = true; location.hash = link(e.data.to.startsWith("#") ? latest.current.screen.id + e.data.to : e.data.to); } // an option of a draft stays where it is compared
    };
    const down = (e: KeyboardEvent) => key(e.key);
    window.addEventListener("message", on);
    window.addEventListener("keydown", down);
    return () => { window.removeEventListener("message", on); window.removeEventListener("keydown", down); };
  }, []);
  useEffect(() => { show(); inside.current = false; }, [screen.id, now.id]);

  return <>
    <Board about={`${screen.id},${size}`} focus={all ? undefined : at} top={question ? 64 : undefined} caption={question ? 60 : 30} still={inside.current}
      tools={screen.viewports.length > 1 && screen.viewports.map((v) => <button key={v} type="button" aria-pressed={v === size} onClick={() => setChosen(v)}>{NAMES[v]}</button>)}>
      <div className="dv-steps">
        {screen.views.map((v, i) => {
          const view = <Item label={screen.views.length > 1 ? v.id : screen.title} note={question && v.note}><Picture reg={reg} id={screen.id} view={v.id} viewport={size} /></Item>;
          return i === at ? <div key={v.id} className="dv-now">{view}</div> : <a key={v.id} href={to(i)}>{view}</a>;
        })}
        <span className={`dv-frame dv-live is-${size}`} style={{ width, height, left: at * (width + GAP), visibility: ready ? "visible" : "hidden" }}><iframe ref={live} src="/?frame&live" title={`${screen.title}, ${now.id}`} /></span>
      </div>
    </Board>
    {question && <h2 className="dv-question">{question}</h2>}
  </>;
}

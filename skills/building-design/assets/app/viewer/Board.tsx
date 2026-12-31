// The surface in the middle: drag or scroll to move, pinch or Ctrl/⌘ + scroll to zoom. With focus it glides to one step, large enough to read.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent as Press } from "react";
import { flip } from "./theme";

const LEFT = 288, RIGHT = 24, TOP = 24, BOTTOM = 76, PEEK = 96; // room for the sidebar, the bar and a bit of the next step
const START = 0.24; // no board opens smaller: a wide one starts at its left end

export function Board({ about, focus, top = TOP, caption = 0, still, tools, children }: { about: string; focus?: number; top?: number; caption?: number; still?: boolean; tools?: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null), content = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ x: LEFT, y: TOP, z: START });
  const now = useRef(at), free = useRef(false), dragged = useRef(false);
  now.current = at;

  const step = useRef(focus);
  step.current = focus;
  const [glide, setGlide] = useState(false);
  const fit = (all = false) => {
    const r = root.current!, c = content.current!, w = r.clientWidth - LEFT - RIGHT, h = r.clientHeight - top - BOTTOM;
    if (step.current !== undefined && !all) {
      const frames = [...c.querySelectorAll<HTMLElement>(".dv-frame")], big = (side: "offsetWidth" | "offsetHeight") => Math.max(...frames.map((f) => f[side]));
      const z = Math.min(1, (w - PEEK) / big("offsetWidth"), (h - caption) / big("offsetHeight")), it = c.querySelectorAll<HTMLElement>("figure")[step.current];
      free.current = false;
      return setAt({ z, x: LEFT + w / 2 - (it.offsetLeft + it.offsetWidth / 2) * z, y: top + h - c.offsetHeight * z });
    }
    const z = Math.min(1, Math.max(all ? 0.05 : START, Math.min(w / c.offsetWidth, h / c.offsetHeight)));
    free.current = all;
    setGlide(false);
    setAt({ z, x: LEFT + Math.max(0, (w - c.offsetWidth * z) / 2), y: top + Math.max(0, (h - c.offsetHeight * z) / 2) });
  };
  const move = (x: number, y: number) => { free.current = true; setGlide(false); setAt({ ...now.current, x: now.current.x + x, y: now.current.y + y }); };
  const zoom = (factor: number, px = (LEFT + innerWidth - RIGHT) / 2, py = innerHeight / 2) => {
    const { x, y, z } = now.current, next = Math.min(2, Math.max(0.05, z * factor));
    free.current = true;
    setGlide(false);
    setAt({ z: next, x: px - ((px - x) * next) / z, y: py - ((py - y) * next) / z });
  };

  // Fits what is shown, until the person moves or zooms.
  const shown = useRef(about);
  useLayoutEffect(() => { setGlide(shown.current === about && !still); shown.current = about; fit(); }, [about, focus]);
  useEffect(() => {
    const ro = new ResizeObserver(() => { if (!free.current) fit(); });
    ro.observe(root.current!);
    ro.observe(content.current!);
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) zoom(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); else move(-e.deltaX, -e.deltaY);
    };
    // The open screen keeps its own scrolling and sends a zoom here.
    const pinch = (e: MessageEvent) => {
      if (e.data?.type !== "zoom") return;
      const f = content.current!.querySelector<HTMLElement>(".dv-live iframe")!.getBoundingClientRect(), { z } = now.current;
      zoom(Math.exp(-e.data.by * 0.01), f.left + e.data.x * z, f.top + e.data.y * z);
    };
    root.current!.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("message", pinch);
    return () => { ro.disconnect(); window.removeEventListener("message", pinch); };
  }, []);

  // A press that hardly moves is a click.
  const press = (e: Press) => {
    if (e.button !== 0) return;
    const el = root.current!, start = { x: e.clientX, y: e.clientY, at: now.current };
    dragged.current = false;
    const drag = (m: PointerEvent) => {
      const x = m.clientX - start.x, y = m.clientY - start.y;
      if (!dragged.current && Math.hypot(x, y) < 4) return;
      if (!dragged.current) { dragged.current = true; el.setPointerCapture(e.pointerId); }
      free.current = true;
      setGlide(false);
      setAt({ ...start.at, x: start.at.x + x, y: start.at.y + y });
    };
    const end = () => { el.removeEventListener("pointermove", drag); el.removeEventListener("pointerup", end); el.removeEventListener("pointercancel", end); };
    el.addEventListener("pointermove", drag);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  };

  return <>
    <main ref={root} className="dv-board" onPointerDown={press} onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}>
      <div ref={content} className={`dv-content${glide ? " is-gliding" : ""}`} style={{ translate: `${at.x}px ${at.y}px`, scale: String(at.z), ["--z" as string]: at.z }}>{children}</div>
    </main>
    <div className="dv-bar dv-glass" style={{ left: `calc(50% + ${(LEFT - RIGHT) / 2}px)` }} role="toolbar" aria-label="Size and zoom">
      {tools && <>{tools}<i /></>}
      <button type="button" aria-label="Zoom out" onClick={() => zoom(1 / 1.25)}>−</button>
      <span>{Math.round(at.z * 100)}%</span>
      <button type="button" aria-label="Zoom in" onClick={() => zoom(1.25)}>+</button>
      <button type="button" onClick={() => fit(true)}>Fit</button>
      <i />
      <button type="button" aria-label="Light or dark" title="Light or dark" onClick={flip}><svg viewBox="0 0 16 16"><path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2v12" /></svg></button>
    </div>
  </>;
}

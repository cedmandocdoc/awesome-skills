// Runs design code, apart from the viewer: one screen or component, or the description of everything.
import { Component, useEffect, useState, type ReactNode } from "react";
import "../system/tokens.css";
import "../system/base.css";
import "./frame.css";
import { describe, resolve, type Target } from "./registry";

// Every style, in the order of the pictures, so that a screen looks the same when it runs.
import.meta.glob("/components/*/*.css", { eager: true });
import.meta.glob("/screens/**/*.css", { eager: true });
import.meta.glob("/drafts/*/*.css", { eager: true });

const q = new URLSearchParams(location.search);
const initial: Target | null = q.get("id") ? { id: q.get("id")!, view: q.get("view") ?? "" } : null;
const post = (m: object) => { if (window.parent !== window) window.parent.postMessage(m, "*"); };
if (q.has("all")) {
  post({ type: "all", registry: describe() });
  import.meta.hot?.on("vite:afterUpdate", () => location.reload());
}

class Boundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    return this.state.error ? <pre className="dv-error">{this.state.error.stack ?? String(this.state.error)}</pre> : this.props.children;
  }
}

// A click where nothing happens shows what does something here.
function hint() {
  document.querySelectorAll(".dv-hint").forEach((x) => x.remove());
  for (const el of document.querySelectorAll("[data-goto]:not(:disabled), label:has(input, textarea, select)")) {
    const { left, top, width, height } = el.getBoundingClientRect(), box = document.createElement("i");
    box.className = "dv-hint";
    Object.assign(box.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    box.onanimationend = () => box.remove();
    document.body.append(box);
  }
}

export function Frame() {
  const [target, setTarget] = useState(initial);

  // The open screen gets its next view as a message, so what changes between two views can move.
  useEffect(() => {
    const on = (e: MessageEvent) => { if (e.source !== window.parent) return; if (e.data?.type === "show") setTarget(e.data.target); };
    window.addEventListener("message", on);
    if (q.has("live")) post({ type: "ready" });
    return () => window.removeEventListener("message", on);
  }, []);

  // A control with data-goto opens another screen or view. Links and forms never load a page.
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a")) e.preventDefault();
      const to = el.closest<HTMLElement>("[data-goto]")?.dataset.goto;
      if (to) post({ type: "goto", to });
      else if (!el.closest("label, input, textarea, select")) hint();
    };
    const submit = (e: SubmitEvent) => e.preventDefault();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") post({ type: "escape" }); };
    const wheel = (e: WheelEvent) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); post({ type: "zoom", x: e.clientX, y: e.clientY, by: e.deltaY }); } };
    document.addEventListener("wheel", wheel, { passive: false });
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    document.addEventListener("submit", submit);
    return () => { document.removeEventListener("wheel", wheel); document.removeEventListener("keydown", key); document.removeEventListener("click", click); document.removeEventListener("submit", submit); };
  }, []);

  useEffect(() => { if (target) post({ type: "shown" }); }, [target]);

  if (q.has("all")) return null;
  const r = target && resolve(target);
  if (!target || !r) return target || !q.has("live") ? <p className="dv-error">Nothing to show for {target?.id}.</p> : null;
  const node = <Boundary key={target.id.startsWith("drafts/") ? `${target.id}#${target.view}` : target.id}><r.Component {...r.props} /></Boundary>;
  return target.id.startsWith("components/") ? <div className="dv-component" style={{ width: r.width ?? "max-content" }}>{node}</div> : node;
}

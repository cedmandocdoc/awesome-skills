// A choice that reacts to a click: only what was clicked changes. Starts again as drawn when another view is shown.
import { useEffect, useState, type SyntheticEvent } from "react";

export function useChoice<T>(drawn: T): [T, (next: T) => (e: SyntheticEvent) => void] {
  const view = JSON.stringify(drawn) ?? "";
  const [now, set] = useState({ view, value: drawn });
  useEffect(() => set({ view, value: drawn }), [view]);
  // The click ends here, so data-goto beside it only tells the flows where it leads.
  return [now.view === view ? now.value : drawn, (value) => (e) => { e.preventDefault(); e.stopPropagation(); set({ view, value }); }];
}

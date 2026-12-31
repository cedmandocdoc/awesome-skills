// The first usable control with this name: its data-control, its label or its words.
export const findControl = (doc: Document, name: string) =>
  [...doc.querySelectorAll<HTMLElement>("button, a, [data-control]")].find((e) =>
    !e.matches(":disabled") && (e.dataset.control ?? e.getAttribute("aria-label") ?? e.textContent?.replace(/\s+/g, " ").trim()) === name);

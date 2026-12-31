// The viewer only: the design keeps its own colors.
const dark = (on: boolean) => { document.documentElement.dataset.theme = on ? "dark" : "light"; };
export const flip = () => dark(document.documentElement.dataset.theme !== "dark");
dark(matchMedia("(prefers-color-scheme: dark)").matches);

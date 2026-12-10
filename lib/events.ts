// Small window events so the terminal and command palette can drive
// other parts of the page without a shared state library.

export const OPEN_PROJECT = "portfolio:open-project";
export const OPEN_PALETTE = "portfolio:open-palette";

export const openProject = (slug: string) =>
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT, { detail: slug }));

export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE));

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
};

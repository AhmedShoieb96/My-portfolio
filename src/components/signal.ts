// A page-local event stream. Nothing here leaves the browser.
export type Signal = { id: number; name: string; detail: string; at: number };
let list: Signal[] = [];
let n = 0;
const subs = new Set<() => void>();
const EMPTY: Signal[] = [];

export function signal(name: string, detail = "") {
  if (list[0]?.name === name && list[0]?.detail === detail) return;
  list = [{ id: ++n, name, detail, at: Date.now() }, ...list].slice(0, 40);
  subs.forEach((f) => f());
}
export const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};
export const getSignals = () => list;
export const getServerSignals = () => EMPTY;

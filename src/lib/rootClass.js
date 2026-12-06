// A few states live on <html> because CSS across the whole page reads them: js, boot, ready, gl, past, night.
const root = () => document.documentElement;
export const rootClass = {
  add: (...names) => root().classList.add(...names),
  toggle: (name, on) => root().classList.toggle(name, on),
  replace: (from, to) => root().classList.replace(from, to),
};

import { useEffect, useRef, useState } from 'react';

// One shared observer for every Reveal on the page.
let io;
const callbacks = new WeakMap();
const observer = () => (io ||= new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  callbacks.get(e.target)?.();
  io.unobserve(e.target);
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }));

/** Returns [ref, seen]: seen turns true once, the first time the element scrolls into view. */
export function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    callbacks.set(el, () => setSeen(true));
    observer().observe(el);
    return () => observer().unobserve(el);
  }, []);
  return [ref, seen];
}

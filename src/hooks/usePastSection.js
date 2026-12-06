import { useEffect } from 'react';
import { rootClass } from '../lib/rootClass';

/** Adds `past` to <html> once the element with this id has scrolled up under the header bar. */
export function usePastSection(id, offset = 70) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const update = () => rootClass.toggle('past', el.getBoundingClientRect().top < offset);
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, [id, offset]);
}

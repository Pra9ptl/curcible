import { useReveal } from '../../hooks/useReveal';
import './Reveal.css';

/** Wraps an element so it fades and rises in the first time it scrolls into view.
 *  `index` staggers items that sit in a row. Content is visible without JS and under reduced motion.
 *  Pass `ref` to also get the element. */
export function Reveal({ as: El = 'div', index = 0, className = '', style, ref: outer, children, ...rest }) {
  const [ref, seen] = useReveal();
  const setRef = (node) => {
    ref.current = node;
    if (typeof outer === 'function') outer(node); else if (outer) outer.current = node;
  };
  return (
    <El ref={setRef} className={`rv${seen ? ' seen' : ''} ${className}`.trim()} style={{ '--d': `${index * 90}ms`, ...style }} {...rest}>
      {children}
    </El>
  );
}

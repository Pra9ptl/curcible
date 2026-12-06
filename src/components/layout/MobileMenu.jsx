import { useEffect, useRef } from 'react';
import { MenuIcon } from '../ui/Icon';
import { NAV } from '../../content/site';

/** Collapsed navigation for narrow screens, built on <details> so it works without JS. */
export function MobileMenu() {
  const menu = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector('summary').focus();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  const closeOnLink = (e) => { if (e.target.closest('a')) menu.current.open = false; };
  return (
    <details className="menu" ref={menu} onClick={closeOnLink}>
      <summary aria-label="Menu"><MenuIcon /></summary>
      <nav aria-label="Mobile">{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
    </details>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Nav.css';

export default function Nav({ links, actions }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? ' scrolled' : ''}`}>
      <Link to="/" className="site-nav__brand">
        <img src="/assets/curcible-lockup-horizontal-ink.svg" alt="Curcible" />
      </Link>

      {links && links.length > 0 && (
        <div className="site-nav__center">
          <ul className="site-nav__links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="site-nav__actions">{actions}</div>
    </nav>
  );
}

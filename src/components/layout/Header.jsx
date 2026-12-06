import { Brand } from './Brand';
import { MobileMenu } from './MobileMenu';
import { Button } from '../ui/Button';
import { NAV } from '../../content/site';
import './Header.css';

export function Header() {
  return (
    <header className="bar">
      <Brand />
      <nav className="links" aria-label="Main">{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      <Button className="book" href="#book">Book a call</Button>
      <MobileMenu />
    </header>
  );
}

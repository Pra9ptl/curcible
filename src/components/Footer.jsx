import { Link } from 'react-router-dom';
import Wordmark from './Wordmark.jsx';
import './Footer.css';

export function SimpleFooter() {
  return (
    <footer className="site-footer--simple">
      <Link className="site-footer__wordmark" to="/">
        <Wordmark variant="ink" size="sm" />
      </Link>
      <div className="site-footer__fnote">
        Automation, <em>forged.</em>
      </div>
    </footer>
  );
}

export function FullFooter() {
  return (
    <footer className="site-footer--full">
      <div className="site-footer__inner">
        <div>
          <Link className="site-footer__brand" to="/">
            <Wordmark variant="reversed" size="lg" />
          </Link>
          <p className="site-footer__tagline">AI Automation Studio</p>
        </div>
        <div>
          <span className="site-footer__col-label">Services</span>
          <ul className="site-footer__col-links">
            <li><a href="/#services">AI Scheduling</a></li>
            <li><a href="/#services">Voice Receptionists</a></li>
            <li><a href="/#services">Workflow Automation</a></li>
            <li><a href="/#services">Order Automation</a></li>
          </ul>
        </div>
        <div>
          <span className="site-footer__col-label">Company</span>
          <ul className="site-footer__col-links">
            <li><a href="/#plans">Plans</a></li>
            <li><a href="/#workflow">How It Works</a></li>
            <li><a href="/#stack">Technology</a></li>
            <li><a href="/#process">Process</a></li>
            <li><Link to="/book-a-consultation">Book Consultation</Link></li>
          </ul>
        </div>
        <div>
          <span className="site-footer__col-label">Contact</span>
          <div className="site-footer__contact-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <a href="mailto:info@curcible.com">info@curcible.com</a>
          </div>
          <div className="site-footer__contact-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>curcible.com</span>
          </div>
          <div className="site-footer__contact-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            <a href="https://www.instagram.com/cur.cible/" target="_blank" rel="noopener noreferrer">@cur.cible</a>
          </div>
          <div className="site-footer__contact-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9"/></svg>
            <a href="https://www.youtube.com/@c-ur-cible" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
          <div className="site-footer__contact-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            <a href="https://www.facebook.com/cur.cible" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span className="site-footer__copy">© {new Date().getFullYear()} Curcible. All rights reserved.</span>
        <div className="site-footer__bottom-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

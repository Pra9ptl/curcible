import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import { SimpleFooter } from '../components/Footer.jsx';
import { usePageMeta } from '../seo.js';
import './ThankYou.css';

export default function ThankYou() {
  usePageMeta({
    title: 'Curcible — Thank you',
    description: 'Your message has reached Curcible.',
    path: '/thank-you',
    noindex: true,
  });

  return (
    <div className="thanks-page">
      <Nav actions={<Link className="site-nav__text-link" to="/">Back to curcible.com</Link>} />
      <main className="thanks-main">
        <div className="thanks-eyebrow">Message received</div>
        <h1>Thank you. We&rsquo;ll be in touch.</h1>
        <p>Your message is with us. We read every one ourselves and reply from info@curcible.com, usually within one business day.</p>
        <p>If you would rather not wait, you can pick a time to talk now.</p>
        <div className="thanks-actions">
          <Link to="/book-a-consultation" className="btn-primary">Book a free consultation</Link>
          <Link to="/" className="btn-ghost">Back to home</Link>
        </div>
      </main>
      <SimpleFooter />
    </div>
  );
}

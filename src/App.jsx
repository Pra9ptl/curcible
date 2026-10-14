import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Nav from './components/Nav.jsx';
import { SimpleFooter } from './components/Footer.jsx';
import { usePageMeta } from './seo.js';
import { AnalyticsPageViews } from './analytics.js';
import Home from './pages/Home.jsx';
import WebsiteDiscovery from './pages/WebsiteDiscovery.jsx';
import BookConsultation from './pages/BookConsultation.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';
import ThankYou from './pages/ThankYou.jsx';

function NotFound() {
  usePageMeta({
    title: 'Curcible — Page not found',
    description: 'That page does not exist. Head back to the Curcible home page.',
    path: '/404',
    noindex: true,
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: 'calc(var(--nav-h) + 3rem) 1.5rem 3rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-plum)' }}>Error 404</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '2rem', color: 'var(--color-ink)', margin: 0 }}>This page is not on the record.</h1>
        <p style={{ color: 'var(--color-ink-soft)', maxWidth: '28rem', margin: 0 }}>The link may be old or mistyped. The home page has everything we do.</p>
        <a href="/" className="btn-primary">Back to home</a>
      </main>
      <SimpleFooter />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AnalyticsPageViews />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/website-discovery" element={<WebsiteDiscovery />} />
        <Route path="/book-a-consultation" element={<BookConsultation />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import WebsiteDiscovery from './pages/WebsiteDiscovery.jsx';
import BookConsultation from './pages/BookConsultation.jsx';
import Privacy from './pages/Privacy.jsx';
import BrandGuidelines from './pages/BrandGuidelines.jsx';

function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', paddingTop: 'var(--nav-h)', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-ink)' }}>Page not found</h1>
      <a href="/" className="btn-primary">Back to home</a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/website-discovery" element={<WebsiteDiscovery />} />
        <Route path="/book-a-consultation" element={<BookConsultation />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/brand-guidelines" element={<BrandGuidelines />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

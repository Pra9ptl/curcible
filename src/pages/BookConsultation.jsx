import { useEffect, useState } from 'react';
import { usePageMeta } from '../seo.js';
import Nav from '../components/Nav.jsx';
import './BookConsultation.css';

const CALENDLY_URL = 'https://calendly.com/curcible/30min';
// Match the embedded widget to the site's own palette (hex, no '#').
const EMBED_URL = `${CALENDLY_URL}?background_color=f9f7f8&text_color=1c1618&primary_color=6a4858`;

export default function BookConsultation() {
  const [scriptError, setScriptError] = useState(false);

  usePageMeta({
    title: 'Curcible — Book a Free Consultation',
    description: 'Book a free 30-minute call with Curcible to talk through what you want to automate in your business.',
    path: '/book-a-consultation',
  });

  useEffect(() => {
    // Force a fresh init on every visit to this route: Calendly's widget.js
    // scans the DOM for .calendly-inline-widget on execution, which doesn't
    // happen again for a script tag left over from a previous SPA visit.
    document.querySelector('script[data-calendly-widget]')?.remove();

    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.dataset.calendlyWidget = 'true';
    script.onerror = () => setScriptError(true);
    document.body.appendChild(script);

    return () => script.remove();
  }, []);

  return (
    <div className="consultation-page">
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />

      <div className="calendly-fullscreen">
        {scriptError ? (
          <div className="calendly-fallback">
            Couldn&rsquo;t load the scheduler. <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Open it directly on Calendly →</a>
          </div>
        ) : (
          <div className="calendly-inline-widget" data-url={EMBED_URL} style={{ width: '100%', height: '100%' }} />
        )}
      </div>
    </div>
  );
}

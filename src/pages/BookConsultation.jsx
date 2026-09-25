import { useEffect, useState } from 'react';
import Nav from '../components/Nav.jsx';
import { SimpleFooter } from '../components/Footer.jsx';
import './BookConsultation.css';

const CALENDLY_URL = 'https://calendly.com/curcible/30min';
// Match the embedded widget to the site's own palette (hex, no '#').
const EMBED_URL = `${CALENDLY_URL}?background_color=f9f7f8&text_color=1c1618&primary_color=6a4858`;

export default function BookConsultation() {
  const [scriptError, setScriptError] = useState(false);

  useEffect(() => {
    document.title = 'Curcible — Book a Consultation';
  }, []);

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
    <div className="doc-page consultation-page">
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />

      <header className="head">
        <div className="doc">
          <div className="eyebrow">Start Today</div>
          <h1>Book a Consultation</h1>
          <p className="lede">Pick a time that works — we&rsquo;ll talk through what you want to automate and whether it&rsquo;s a fit. No commitment required.</p>
        </div>
      </header>

      <div className="calendly-wrap">
        <div className="calendly-frame">
          {scriptError ? (
            <div className="calendly-fallback">
              Couldn&rsquo;t load the scheduler. <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Open it directly on Calendly →</a>
            </div>
          ) : (
            <div className="calendly-inline-widget" data-url={EMBED_URL} style={{ minWidth: 320, height: 700 }} />
          )}
        </div>
      </div>

      <SimpleFooter />
    </div>
  );
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Google Analytics 4. Stays completely off until a measurement ID is set in
// VITE_GA_MEASUREMENT_ID (Netlify → Site settings → Environment variables, or
// a local .env file), so nothing loads and nothing is collected without one.
export const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Page views are sent per route by <AnalyticsPageViews />, since this is a
  // single-page app. Report no IP-level ad personalisation or ad signals.
  window.gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export function AnalyticsPageViews() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!GA_ID || typeof window.gtag !== 'function') return;
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);
  return null;
}

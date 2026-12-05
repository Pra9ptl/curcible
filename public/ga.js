// Google Analytics 4: visit counts only, no ad signals; skipped under Do Not Track.
(() => {
  if (navigator.doNotTrack === '1') return;
  const id = 'G-HB2KP4K9EL';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  document.head.append(Object.assign(document.createElement('script'), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` }));
})();

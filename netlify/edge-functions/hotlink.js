// Blocks other websites from embedding our images and videos.
// shortcut: Referer-based, so it stops hotlinking only, not scrapers; no Referer (direct visits, apps, email clients, link previews) is allowed.
const OK = /^(curcible\.com|www\.curcible\.com|localhost|127\.0\.0\.1|[\w-]+--[\w-]+\.netlify\.app)$/;
const OPEN = ['/assets/curcible-og.png', '/assets/curcible-mark-email.png']; // used in email signatures and link previews

export default async (request, context) => {
  const ref = request.headers.get('referer');
  if (ref && !OPEN.includes(new URL(request.url).pathname)) {
    let host = '';
    try { host = new URL(ref).hostname; } catch { /* malformed Referer: treat as foreign */ }
    if (!OK.test(host)) return new Response('Forbidden', { status: 403 });
  }
  return context.next();
};

export const config = { path: ['/assets/*', '/media/*'] };

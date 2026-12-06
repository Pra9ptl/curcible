// The one place images and videos are loaded from. Vite fingerprints each file (long-lived caching) and a name that
// does not exist throws at build time, so a typo can never ship as a broken image.
// Files that must keep a fixed public URL (share image, favicon, brand SVGs) stay in public/assets/ instead.
const urls = (files) => Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop(), url]));
// Vite needs the glob options written out literally each time.

const jobs = urls(import.meta.glob('./images/jobs/*.webp', { eager: true, query: '?url', import: 'default' }));
const mascot = urls(import.meta.glob('./images/mascot/*.webp', { eager: true, query: '?url', import: 'default' }));
const concepts = urls(import.meta.glob('./images/concepts/*.webp', { eager: true, query: '?url', import: 'default' }));
const video = urls(import.meta.glob('./video/*.{webm,mp4}', { eager: true, query: '?url', import: 'default' }));

const must = (map, file) => {
  if (!map[file]) throw new Error(`Missing asset: ${file}`);
  return map[file];
};

/** jobImage('job-booking') */
export const jobImage = (name) => must(jobs, `${name}.webp`);
/** mascotImage('front') | mascotImage('wave') */
export const mascotImage = (name) => must(mascot, `mascot-${name}.webp`);
/** conceptImage('stillvik') is the full still; a part adds a suffix: 's' (thumbnail), 'top', 'mid', 'end'. */
export const conceptImage = (id, part = '') => must(concepts, `${id}${part && `-${part}`}.webp`);
/** conceptVideo('stillvik', 'webm') is the page recording; { small: true } is the lighter one used on the 3D slabs. */
export const conceptVideo = (id, ext, { small = false } = {}) => must(video, `${id}${small ? '-m' : ''}.${ext}`);

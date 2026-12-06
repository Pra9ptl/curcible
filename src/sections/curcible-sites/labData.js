import { CONCEPTS } from '../../content/concepts';

// Which layout each site contributes for each row. A site is offered for a row only if it has a picture of that part.
export const KIND = {
  top: { stillvik: 'center', ridgeway: 'center', quillon: 'center', haywell: 'center', moth: 'poster', melli: 'poster', fennec: 'split', saltwake: 'split', vell: 'split', pellharrow: 'split' },
  mid: { stillvik: 'cards', quillon: 'cards', pellharrow: 'cards', moth: 'list', saltwake: 'list', haywell: 'statement', melli: 'steps' },
  end: { ridgeway: 'box', quillon: 'box', melli: 'box', stillvik: 'photo', fennec: 'photo', vell: 'photo', saltwake: 'rules' },
};

export const ROWS = [
  { key: 'top', legend: 'Header from', label: 'Header' },
  { key: 'mid', legend: 'Feature from', label: 'Feature' },
  { key: 'end', legend: 'Footer from', label: 'Footer' },
];

// What the first visit shows (and what the server renders); the options are then drawn at random.
export const DEFAULT_OPTIONS = {
  top: ['stillvik', 'moth', 'fennec'],
  mid: ['quillon', 'haywell', 'pellharrow'],
  end: ['saltwake', 'vell', 'ridgeway'],
};

// The header's design sets colours and type for the whole sketch.
const SERIF = ['var(--font-serif)', 400, '100%'];
export const FACE = {
  stillvik: ['Archivo', 400, '100%'], ridgeway: ['Archivo', 700, '100%'], moth: ['Archivo', 800, '125%'], melli: ['Archivo', 800, '115%'], vell: ['Archivo', 500, '100%'],
  quillon: SERIF, fennec: SERIF, saltwake: SERIF, haywell: SERIF, pellharrow: SERIF,
};

export const NAMES = Object.fromEntries(CONCEPTS.map((c) => [c.id, c.name]));

/** Three different sites for a row, drawn at random. */
export function draw(row) {
  const a = Object.keys(KIND[row]);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, 3);
}

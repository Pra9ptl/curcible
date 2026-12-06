import { CONCEPT_BY_ID } from '../../content/concepts';
import { KIND, FACE, NAMES } from './labData';
import { conceptImage } from '../../assets';

// A rough sketch of one site built from a header, a feature and a footer picked from different designs.
// Each pick sets its section's layout; the header's colours and type carry through all three; photos are tinted to match.
const Line = ({ w }) => <i className="ln" style={{ width: `${w}%` }} />;
const Pic = ({ n, k }) => <span className="mi"><img src={conceptImage(n, k)} alt="" /></span>;
const Nav = () => <nav className="mn"><b>Your name</b><i /><i /><i /><u /></nav>;
const Cols = () => (
  <div className="mcol">
    <div><Line w={80} /><Line w={55} /><Line w={70} /></div>
    <div><Line w={70} /><Line w={85} /></div>
    <div><Line w={60} /><Line w={75} /></div>
  </div>
);
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

const TOP = {
  center: ({ n }) => <><Nav /><div className="mh mh-c"><Pic n={n} k="top" /><h4>Made for the way you work</h4><Line w={46} /><u /></div></>,
  poster: ({ n }) => <><Nav /><div className="mh mh-p"><h4>Your name</h4><Pic n={n} k="top" /><Line w={42} /><Line w={28} /></div></>,
  split: ({ n }) => <><Nav /><div className="mh mh-s"><div><h4>Made for the way you work</h4><Line w={90} /><Line w={70} /><u /></div><Pic n={n} k="top" /></div></>,
};
const MID = {
  cards: () => <><h5>What you offer</h5><div className="mc">{times(3, (i) => <div key={i}><s /><Line w={80} /><Line w={55} /></div>)}</div></>,
  list: ({ n }) => <div className="ml"><div><h5>What you offer</h5>{times(4, (i) => <p key={i}><Line w={65} /></p>)}</div><Pic n={n} k="mid" /></div>,
  statement: ({ n }) => <><h4 className="ms">One clear promise, said plainly.</h4><Pic n={n} k="mid" /></>,
  steps: ({ n }) => <div className="mp"><div><h5>How it works</h5>{[1, 2, 3].map((i) => <p key={i}><b>0{i}</b><Line w={70} /></p>)}</div><Pic n={n} k="mid" /></div>,
};
const END = {
  box: () => <><div className="mb"><h5>Come and say hello</h5><u /></div><Cols /><h4 className="mw">Your name</h4></>,
  photo: ({ n }) => <><div className="mpc"><Pic n={n} k="end" /><h5>Come and say hello</h5><u /></div><Cols /></>,
  rules: () => <><div className="mr">{times(3, (i) => <div key={i}><Line w={75} /><Line w={50} /></div>)}</div><div className="mdk"><h4 className="mw">Your name</h4><Cols /></div></>,
};
const Tag = ({ part, n }) => <em className="mt">{part} · {NAMES[n]}</em>;

export function MiniSite({ top, mid, end }) {
  const p = CONCEPT_BY_ID[top].palette, f = FACE[top];
  const Top = TOP[KIND.top[top]], Mid = MID[KIND.mid[mid]], End = END[KIND.end[end]];
  return (
    <div className="mini" style={{ '--bg': p.bkInk, '--ink': p.bk, '--acc': p.t2, '--hf': f[0], '--hw': f[1], '--hs': f[2] }}>
      <header className="m1"><Top n={top} /><Tag part="Header" n={top} /></header>
      <section className={`m2 m2-${KIND.mid[mid]}`}><Mid n={mid} /><Tag part="Feature" n={mid} /></section>
      <footer className={`m3 m3-${KIND.end[end]}`}><End n={end} /><Tag part="Footer" n={end} /></footer>
    </div>
  );
}

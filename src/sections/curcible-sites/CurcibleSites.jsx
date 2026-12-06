import { SectionHead } from '../../components/ui/SectionHead';
import { Reveal } from '../../components/ui/Reveal';
import { FLOW } from '../../content/jobs';
import { Lab } from './Lab';
import './CurcibleSites.css';

/** The in-development website maker, with a small header/feature/footer mixing demo. */
export function CurcibleSites() {
  return (
    <section className="fusion band" id="curcible-sites" aria-labelledby="h-fusion">
      <div className="wrap">
        <SectionHead id="h-fusion" title="Curcible Sites" tag="In development">
          Our own website maker for small businesses. It gives you the front. We build the back and put it live.
        </SectionHead>
        <ol className="flow">
          {FLOW.map((s, i) => (
            <Reveal as="li" index={i} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}{s.extra && <span className="try">{s.extra}</span>}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="lab-reveal"><Lab /></Reveal>
      </div>
    </section>
  );
}

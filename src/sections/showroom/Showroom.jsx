import { useRef, useState } from 'react';
import { Reveal } from '../../components/ui/Reveal';
import { CONCEPTS } from '../../content/concepts';
import { useInView } from '../../hooks/useInView';
import { DeviceCard } from './DeviceCard';
import { ConceptPicker } from './ConceptPicker';
import './Showroom.css';

/** Ten finished pages for invented businesses: pick one, turn it round to see the work behind it. */
export function Showroom() {
  const [index, setIndex] = useState(0);
  const [turned, setTurned] = useState(false);
  const stage = useRef(null);
  const onScreen = useInView(stage);
  const concept = CONCEPTS[index];

  const choose = (i) => {
    setIndex(i); setTurned(false);
    // A pick made while the card is scrolled under the header brings it back into view.
    if (stage.current.getBoundingClientRect().top < 70) {
      stage.current.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return (
    <section className="sites band" id="websites" aria-labelledby="h-sites">
      <div className="wrap show">
        <DeviceCard stageRef={stage} concept={concept} turned={turned} onTurn={() => setTurned((t) => !t)} playing={onScreen && !turned} />
        <Reveal className="info">
          <h2 id="h-sites">The front, drawn for one business</h2>
          <p>Your page is written in your words and made to work on a phone first. These ten are finished pages we built for invented businesses, not client work. Turn one round to see what we would set up behind it.</p>
          <p className="who"><b>{concept.name}</b><span>{concept.what}</span></p>
          <ConceptPicker selected={index} onSelect={choose} />
        </Reveal>
      </div>
    </section>
  );
}

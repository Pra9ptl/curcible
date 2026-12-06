import { useEffect, useRef, useState } from 'react';
import './Hero.css';
import { conceptImage } from '../../assets';

const BEATS = [
  { title: 'Every website has a back.', text: 'Curcible builds both sides: the page your customers see, and the work that runs behind it.', Heading: 'h1' },
  { title: 'Behind each one, five jobs.', text: 'Answering, booking, following up, WhatsApp orders and connecting your tools. We set them up and join them to your page, so they stop landing on you.', side: 'right' },
  { title: 'No two fronts alike.', text: 'Ten finished pages we built for invented businesses, from a roofer to a fjord cabin. Concepts, not client work. Pick one to bring it forward.', raised: true },
];

/** The opening film: three text beats over a fixed 3D canvas. Without WebGL it falls back to a still image and plain sections. */
export function Hero() {
  const canvas = useRef(null), film = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let stop, gone = false;
    // three.js loads as its own chunk, so the page text never waits for it.
    import('./scene/startScene').then(({ startScene }) => {
      if (!gone) stop = startScene({ canvas: canvas.current, film: film.current, onBeat: setActive });
    });
    return () => { gone = true; stop?.(); };
  }, []);

  return (
    <>
      <canvas className="film-canvas" ref={canvas} aria-hidden="true" />
      <div className="beats" id="top" ref={film}>
        <img className="still" src={conceptImage('stillvik')} alt="" width="1200" height="750" />
        {BEATS.map(({ title, text, Heading = 'h2', side, raised }, i) => (
          <section key={title} className={side}>
            <div className={`in${raised ? ' top' : ''}${active === i ? ' on' : ''}`}>
              <Heading>{title}</Heading>
              <p>{text}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

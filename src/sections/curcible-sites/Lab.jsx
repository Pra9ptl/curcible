import { useEffect, useState } from 'react';
import { MiniSite } from './MiniSite';
import { ROWS, DEFAULT_OPTIONS, NAMES, draw } from './labData';
import { conceptImage } from '../../assets';

const firsts = (options) => Object.fromEntries(ROWS.map(({ key }) => [key, options[key][0]]));

/** Pick a header, a feature and a footer from different designs and see them drawn as one site. Nothing is sent anywhere. */
export function Lab() {
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [choice, setChoice] = useState(firsts(DEFAULT_OPTIONS));

  // Each row offers three different sites, drawn at random on every visit (after hydration, so the server and browser agree).
  useEffect(() => {
    const drawn = Object.fromEntries(ROWS.map(({ key }) => [key, draw(key)]));
    setOptions(drawn); setChoice(firsts(drawn));
  }, []);

  const { top, mid, end } = choice;
  return (
    <form className="lab" onSubmit={(e) => e.preventDefault()}>
      <div className="picks">
        {ROWS.map(({ key, legend }) => (
          <fieldset key={key}>
            <legend>{legend}</legend>
            {options[key].map((n) => (
              <label key={n}>
                <input type="radio" name={key} value={n} checked={choice[key] === n} onChange={() => setChoice((c) => ({ ...c, [key]: n }))} />
                <img src={conceptImage(n, key)} alt="" width="512" height="320" />
                <span>{NAMES[n]}</span>
              </label>
            ))}
          </fieldset>
        ))}
        <p className="said" role="status">
          Header from {NAMES[top]}, feature from {NAMES[mid]}, footer from {NAMES[end]}, drawn as one site: {NAMES[top]}&rsquo;s colours and type carry through all three. A rough sketch of the idea, not the finished page.
        </p>
      </div>
      <div className="out">
        <div className="frame" aria-hidden="true"><MiniSite key={`${top}${mid}${end}`} top={top} mid={mid} end={end} /></div>
      </div>
    </form>
  );
}

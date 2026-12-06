import { CONCEPTS } from '../../content/concepts';

export function ConceptPicker({ selected, onSelect }) {
  return (
    <ul className="picks-row" aria-label="Choose a concept">
      {CONCEPTS.map((c, i) => (
        <li key={c.id}>
          <button type="button" className={`pick${i === selected ? ' on' : ''}`} aria-pressed={i === selected} onClick={() => onSelect(i)}>
            <img src={`/assets/${c.id}-s.webp`} alt="" width="512" height="320" loading="lazy" />
            <span><b>{c.name}</b></span>
          </button>
        </li>
      ))}
    </ul>
  );
}

import { Reveal } from './Reveal';
import { Tag } from './Tag';
import './SectionHead.css';

/** Two-column section opener: the title on the left, a short paragraph on the right. */
export function SectionHead({ id, title, tag, children }) {
  const heading = <h2 id={id}>{title}</h2>;
  return (
    <Reveal className="head">
      {tag ? <div><Tag>{tag}</Tag>{heading}</div> : heading}
      <p>{children}</p>
    </Reveal>
  );
}

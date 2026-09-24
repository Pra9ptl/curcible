import './Wordmark.css';

// The icon + text brand mark, for compact spots where the full horizontal
// lockup SVG (mark + wordmark + tagline) reads as illegible mush — Nav,
// footers. The full lockup is still used where it has room, e.g. the
// Brand Guidelines hero.
export default function Wordmark({ variant = 'ink', size = 'md' }) {
  const markSrc = variant === 'reversed' ? '/assets/curcible-mark-reversed.svg' : '/assets/curcible-mark-ink.svg';

  return (
    <span className={`wordmark wordmark--${variant} wordmark--${size}`}>
      <img src={markSrc} alt="" aria-hidden="true" className="wordmark__icon" />
      <span className="wordmark__text">
        C<span className="wordmark__accent">ur</span>cible<span className="wordmark__accent">.</span>
      </span>
    </span>
  );
}

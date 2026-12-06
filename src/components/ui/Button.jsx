import './Button.css';

/** Pill button. Renders a link when given href, otherwise a <button>. */
export function Button({ className = '', ...props }) {
  const cls = `btn ${className}`.trim();
  return props.href ? <a className={cls} {...props} /> : <button type="button" className={cls} {...props} />;
}

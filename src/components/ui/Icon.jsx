// Inline 24px line icons. They inherit colour through currentColor and are hidden from screen readers.
const Svg = ({ children, ...p }) => <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>{children}</svg>;

export const MailIcon = () => <Svg><path d="M3 6h18v12H3z" /><path d="m3 7 9 6 9-6" /></Svg>;
export const PhoneIcon = () => <Svg><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></Svg>;
export const InstagramIcon = () => (
  <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></Svg>
);
export const FlipIcon = () => <Svg><path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4" /></Svg>;
export const MenuIcon = () => <Svg><path className="l1" d="M4 7h16" /><path className="l2" d="M4 12h16" /><path className="l3" d="M4 17h16" /></Svg>;

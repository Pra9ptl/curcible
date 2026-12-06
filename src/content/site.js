export const NAV = [
  { href: '#behind', label: 'Automations' },
  { href: '#websites', label: 'Websites' },
  { href: '#curcible-sites', label: 'Curcible Sites' },
  { href: '#how', label: 'How it works' },
  { href: '#contact', label: 'Contact' },
];

export const CONTACT = {
  email: 'info@curcible.com',
  phone: '+1 (469) 905-2472',
  phoneHref: 'tel:+14699052472',
  instagram: '@cur.cible',
  instagramHref: 'https://www.instagram.com/cur.cible',
};

// n8n workflow "Curcible booking page to Private Email calendar" (n8n.curcible.com/workflow/4gBR2XPh1GoMpHrM).
export const BOOKING_API = import.meta.env.VITE_BOOKING_API || 'https://n8n.curcible.com/webhook';

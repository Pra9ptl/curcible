import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';
const subscribe = (cb) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export const prefersReducedMotion = () => matchMedia(QUERY).matches;
export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => false);

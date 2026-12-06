import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { fetchSlots } from './api';
import { isLastPage } from './slots';

/** Free booking slots (load() resolves with the full merged list), loaded a week at a time (the workflow answers one week per call and stops about 60 days out).
 *  status: 'loading' | 'ready' | 'off' (off means booking is unavailable and the email fallback shows). */
export function useSlots(api) {
  const store = useRef({ slots: [], until: '', last: false, loading: null });
  const [, rerender] = useReducer((n) => n + 1, 0);
  const [status, setStatus] = useState('loading');

  const load = useCallback(() => {
    const s = store.current;
    if (s.last) return Promise.resolve(s.slots);
    return (s.loading ||= (async () => {
      const from = s.until;
      const d = await fetchSlots(api, from);
      s.slots = [...new Set([...s.slots, ...(d.slots || [])])].sort();
      s.last = isLastPage(d.until, from);
      s.until = d.until || s.until;
      rerender();
      return s.slots;
    })().finally(() => { s.loading = null; }));
  }, [api]);

  useEffect(() => { load().then(() => setStatus('ready'), () => setStatus('off')); }, [load]);

  const s = store.current;
  return {
    slots: s.slots,
    last: s.last,
    status,
    load,
    /** Keep loading weeks until at least `days` days of times are available. */
    async ensureAhead(days) { while (!s.last && Date.parse(s.until) - Date.now() < days * 864e5) await load(); },
    remove(slot) { s.slots = s.slots.filter((x) => x !== slot); rerender(); },
    fail: () => setStatus('off'),
  };
}

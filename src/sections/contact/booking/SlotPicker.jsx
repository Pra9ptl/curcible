import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { dayLabel } from './formats';
import { firstSlotByDay, pickSoonest, slotsOn } from './slots';

/** Step 1: the soonest times as buttons, plus "Another day or time" with two plain menus. */
export function SlotPicker({ ref, slots, last, status, fmt, ensureAhead, load, onFail, onChoose }) {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [busy, setBusy] = useState(false);
  const [focusDay, setFocusDay] = useState(0);
  const soon = useRef(null), more = useRef(null), daySel = useRef(null);

  // Lets the card put focus back where the visitor was after "Change".
  useImperativeHandle(ref, () => ({
    focusBack(slot) {
      (soon.current.querySelector(`[data-s="${slot}"]`) || (open ? daySel.current : soon.current.querySelector('button')) || more.current).focus();
    },
  }));
  useEffect(() => { if (focusDay) daySel.current?.focus(); }, [focusDay]);

  const picks = fmt ? pickSoonest(slots, fmt) : [];
  const byDay = fmt ? firstSlotByDay(slots, fmt) : new Map();
  const effDay = byDay.has(day) ? day : [...byDay.keys()][0] || '';
  const times = fmt ? slotsOn(slots, effDay, fmt) : [];
  const effTime = times.includes(time) ? time : times[0] || '';

  const toggle = async () => {
    const opening = !open;
    setOpen(opening);
    if (!opening) return;
    // Three weeks to choose from straight away; more on request.
    try { await ensureAhead(20); } catch { return onFail(); }
    setDay(''); setFocusDay((n) => n + 1);
  };
  const pickDay = async (value) => {
    if (value !== 'later') return setDay(value);
    // "Later dates" fetches the next week, then lands on the first day that was not offered before.
    const before = new Set(slots.map((s) => fmt.dayKey.format(new Date(s))));
    setBusy(true);
    let next;
    try { next = await load(); } catch { return onFail(); } finally { setBusy(false); }
    setDay(next.map((s) => fmt.dayKey.format(new Date(s))).find((k) => !before.has(k)) || '');
    setFocusDay((n) => n + 1);
  };

  return (
    <div className="step" id="s1">
      <div className="soon" ref={soon} role="group" aria-label="Soonest free times">
        {status === 'loading' || !fmt ? <p className="wait">Finding free times</p>
          : !picks.length ? <p>No free times this week. Try another day.</p>
          : picks.map((s) => {
            const d = new Date(s);
            return (
              <button type="button" key={s} data-s={s} aria-label={`${fmt.longDay.format(d)} at ${fmt.time.format(d)}`} onClick={() => onChoose(s)}>
                <span>{dayLabel(d, fmt)}</span><b>{fmt.time.format(d)}</b>
              </button>
            );
          })}
      </div>
      <button type="button" className="more" ref={more} aria-expanded={open} aria-controls="alt" onClick={toggle}>
        {open ? 'Fewer options' : 'Another day or time'}
      </button>
      <div className="alt" id="alt" hidden={!open}>
        <label>Day
          <select ref={daySel} value={effDay} disabled={busy} onChange={(e) => pickDay(e.target.value)}>
            {[...byDay].map(([k, s]) => <option key={k} value={k}>{fmt.shortDay.format(new Date(s))}</option>)}
            {!last && <option value="later">Later dates</option>}
          </select>
        </label>
        <label>Time
          <select value={effTime} onChange={(e) => setTime(e.target.value)}>
            {times.map((s) => <option key={s} value={s}>{fmt.time.format(new Date(s))}</option>)}
          </select>
        </label>
        <button type="button" className="go" disabled={!times.length} onClick={() => effTime && onChoose(effTime)}>Use this time</button>
      </div>
    </div>
  );
}

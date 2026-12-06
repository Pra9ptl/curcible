// Pure helpers over the list of free slots (ISO strings, sorted). No DOM, so they are easy to test.

/** The soonest slot on each of the next `n` days that have one; topped up with later slots if fewer days are free. */
export function pickSoonest(slots, f, n = 4) {
  const picks = [], seen = new Set();
  for (const s of slots) {
    const k = f.dayKey.format(new Date(s));
    if (!seen.has(k)) { seen.add(k); picks.push(s); }
    if (picks.length === n) break;
  }
  for (const s of slots) { if (picks.length === n) break; if (!picks.includes(s)) picks.push(s); }
  return picks.sort();
}

/** Map of local day key to that day's first slot, in order. */
export function firstSlotByDay(slots, f) {
  const byDay = new Map();
  for (const s of slots) { const k = f.dayKey.format(new Date(s)); if (!byDay.has(k)) byDay.set(k, s); }
  return byDay;
}

export const slotsOn = (slots, day, f) => slots.filter((s) => f.dayKey.format(new Date(s)) === day);

/** True when the workflow has no further week to offer. */
export const isLastPage = (until, from, now = Date.now()) => !until || Date.parse(until) - (from ? Date.parse(from) : now) < 6 * 864e5;

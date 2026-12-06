// Date and time formatting for the booking card, always in the visitor's own time zone.
export const localTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

export function makeFormats(tz = localTimeZone()) {
  const f = (o) => new Intl.DateTimeFormat(undefined, { ...o, timeZone: tz });
  return {
    tz,
    weekdayLong: f({ weekday: 'long' }),
    shortDay: f({ weekday: 'short', month: 'short', day: 'numeric' }),
    longDay: f({ weekday: 'long', month: 'long', day: 'numeric' }),
    time: f({ hour: 'numeric', minute: '2-digit' }),
    dayKey: new Intl.DateTimeFormat('en-CA', { timeZone: tz }), // YYYY-MM-DD, used to group slots by local day
  };
}

/** Today, Tomorrow, a weekday name inside the next week, a short date after that. */
export function dayLabel(date, f, now = Date.now()) {
  const k = f.dayKey.format(date);
  if (k === f.dayKey.format(now)) return 'Today';
  if (k === f.dayKey.format(now + 864e5)) return 'Tomorrow';
  return date - now < 6 * 864e5 ? f.weekdayLong.format(date) : f.shortDay.format(date);
}

// The n8n workflow behind the booking card: it reads and writes the calendar. Success is shown only after it confirms.
export async function fetchSlots(api, from) {
  const r = await fetch(`${api}/curcible-slots${from ? `?from=${encodeURIComponent(from)}` : ''}`, { cache: 'no-store' });
  if (!r.ok) throw new Error(r.status);
  return r.json(); // { slots: ISO[], until: ISO }
}

/** Resolves { status, body }; rejects only on a network failure. */
export async function postBooking(api, payload) {
  const r = await fetch(`${api}/curcible-book`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return { status: r.status, ok: r.ok, body: await r.json().catch(() => ({})) };
}

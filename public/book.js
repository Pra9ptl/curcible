// Booking card in the contact section, in two steps: pick a time, then name and email.
// Free times come from the n8n workflow behind data-api, which reads and writes the Private Email calendar.
// Success is shown only after the workflow confirms the booking.
(() => {
  const f = document.getElementById('book');
  if (!f) return;
  const api = f.dataset.api, $ = (s) => f.querySelector(s);
  const soon = $('#soon'), more = $('#more'), alt = $('#alt'), daySel = $('#day'), timeSel = $('#time'), go = $('#go');
  const s1 = $('#s1'), s2 = $('#s2'), start = $('#start'), chosen = $('#chosen'), addNote = $('#add-note'), note = $('#note');
  const msg = $('#msg'), send = $('#send');
  const off = () => f.classList.add('off');
  if (!api) return off();

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const fmt = (o) => new Intl.DateTimeFormat(undefined, { ...o, timeZone: tz });
  const weekdayLong = fmt({ weekday: 'long' }), shortDay = fmt({ weekday: 'short', month: 'short', day: 'numeric' });
  const longDay = fmt({ weekday: 'long', month: 'long', day: 'numeric' }), time = fmt({ hour: 'numeric', minute: '2-digit' });
  const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: tz });
  const say = (text, bad) => { msg.textContent = text; msg.classList.toggle('bad', !!bad); };
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  $('#tz').append(` Times are in your time zone (${tz.split('/').pop().replace(/_/g, ' ')}).`);

  // Today, Tomorrow, a weekday name inside the next week, a short date after that.
  const dayLabel = (d) => {
    const k = dayKey.format(d), now = Date.now();
    if (k === dayKey.format(now)) return 'Today';
    if (k === dayKey.format(now + 864e5)) return 'Tomorrow';
    return d - now < 6 * 864e5 ? weekdayLong.format(d) : shortDay.format(d);
  };

  let slots = [], until = '', last = false, loading = null;
  // Adds the next week of free times; the workflow answers one week per call and stops about 60 days out.
  function load() {
    if (last) return Promise.resolve();
    return (loading ||= (async () => {
      const from = until;
      const r = await fetch(`${api}/curcible-slots${from ? `?from=${encodeURIComponent(from)}` : ''}`, { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      slots = [...new Set([...slots, ...(d.slots || [])])].sort();
      last = !d.until || Date.parse(d.until) - (from ? Date.parse(from) : Date.now()) < 6 * 864e5;
      until = d.until || until;
    })().finally(() => { loading = null; }));
  }

  // Step 1: the soonest time on each of the next four days that have one.
  function drawSoon() {
    const picks = [], seen = new Set();
    for (const s of slots) { const k = dayKey.format(new Date(s)); if (!seen.has(k)) { seen.add(k); picks.push(s); } if (picks.length === 4) break; }
    for (const s of slots) { if (picks.length === 4) break; if (!picks.includes(s)) picks.push(s); }
    picks.sort();
    if (!picks.length) { soon.replaceChildren(el('p', { textContent: 'No free times this week. Try another day.' })); return; }
    soon.replaceChildren(...picks.map((s) => {
      const d = new Date(s), b = el('button', { type: 'button' }, el('span', { textContent: dayLabel(d) }), el('b', { textContent: time.format(d) }));
      b.setAttribute('aria-label', `${longDay.format(d)} at ${time.format(d)}`);
      b.dataset.s = s;
      b.addEventListener('click', () => choose(s));
      return b;
    }));
  }

  // "Another day or time": two plain menus; the last day option fetches the week after.
  const LATER = 'later';
  function drawDays(keep) {
    const byDay = new Map();
    for (const s of slots) { const k = dayKey.format(new Date(s)); if (!byDay.has(k)) byDay.set(k, s); }
    daySel.replaceChildren(...[...byDay].map(([k, s]) => el('option', { value: k, textContent: shortDay.format(new Date(s)) })),
      ...(last ? [] : [el('option', { value: LATER, textContent: 'Later dates' })]));
    daySel.value = keep && byDay.has(keep) ? keep : daySel.options[0]?.value || '';
    drawTimes();
  }
  function drawTimes() {
    const list = slots.filter((s) => dayKey.format(new Date(s)) === daySel.value);
    timeSel.replaceChildren(...list.map((s) => el('option', { value: s, textContent: time.format(new Date(s)) })));
    go.disabled = !list.length;
  }
  daySel.addEventListener('change', async () => {
    if (daySel.value !== LATER) return drawTimes();
    const before = new Set(slots.map((s) => dayKey.format(new Date(s))));
    daySel.disabled = true;
    try { await load(); } catch (e) { return off(); } finally { daySel.disabled = false; }
    drawDays(slots.map((s) => dayKey.format(new Date(s))).find((k) => !before.has(k)));
    daySel.focus();
  });
  more.addEventListener('click', async () => {
    const open = alt.hidden;
    alt.hidden = !open;
    more.setAttribute('aria-expanded', open);
    more.textContent = open ? 'Fewer options' : 'Another day or time';
    if (!open) return;
    // Three weeks to choose from straight away; more on request.
    try { while (!last && Date.parse(until) - Date.now() < 20 * 864e5) await load(); } catch (e) { return off(); }
    drawDays();
    daySel.focus();
  });
  go.addEventListener('click', () => timeSel.value && choose(timeSel.value));

  // Step 2: the time moves up beside the heading; the visitor adds name and email.
  function choose(s) {
    const d = new Date(s), change = el('button', { type: 'button', className: 'change', textContent: 'Change' });
    change.addEventListener('click', back);
    start.value = s;
    chosen.replaceChildren(el('b', { textContent: `${longDay.format(d)} at ${time.format(d)}` }), change);
    chosen.hidden = false; s1.hidden = true; s2.hidden = false;
    say('');
    f.elements.name.focus();
  }
  function back() {
    const was = start.value;
    start.value = ''; chosen.hidden = true; s2.hidden = true; s1.hidden = false;
    (soon.querySelector(`[data-s="${was}"]`) || (alt.hidden ? soon.querySelector('button') : daySel) || more).focus();
  }
  addNote.addEventListener('click', () => { note.hidden = false; addNote.hidden = true; note.querySelector('textarea').focus(); });

  const bad = (field, text) => { say(text, true); field.setAttribute('aria-invalid', 'true'); field.focus(); };
  f.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    if (!data.start_time) { back(); say('Pick a time first.', true); return; }
    if (!data.name.trim()) return bad(f.elements.name, 'Add your name.');
    if (!data.email.trim() || !f.elements.email.checkValidity()) return bad(f.elements.email, 'Add an email address that works.');
    send.disabled = true;
    say('Booking your call');
    try {
      const r = await fetch(`${api}/curcible-book`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, timezone: tz }) });
      const body = await r.json().catch(() => ({}));
      if (r.ok && body.ok) return booked(body, data.email.trim());
      if (r.status === 409) {
        slots = slots.filter((s) => s !== data.start_time);
        back(); drawSoon(); if (!alt.hidden) drawDays(daySel.value);
        say('That time has just gone, so nothing was booked. Pick another time.', true);
      } else if (r.status === 400) say(body.error || 'Check your details and try again.', true);
      else say('The booking did not go through, so nothing was booked. Try again, or email info@curcible.com.', true);
    } catch {
      say('The booking did not go through, so nothing was booked. Try again, or email info@curcible.com.', true);
    } finally {
      send.disabled = false;
      if (document.activeElement === document.body) send.focus(); // disabling the button dropped focus
    }
  });

  function booked(res, email) {
    const d = new Date(res.start_time), link = el('a', { href: res.video, textContent: res.video });
    const done = el('div', { className: 'done', tabIndex: -1 },
      el('h3', { textContent: 'You are booked.' }),
      el('p', { textContent: `${longDay.format(d)} at ${time.format(d)}, your time.` }),
      res.emailed ? el('p', {}, `The invite is on its way to ${email}. Join the call here: `, link)
        : el('p', {}, 'The invite email did not go out, so keep this link for the call: ', link));
    f.replaceChildren(done);
    done.focus();
  }

  load().then(drawSoon, off);
})();

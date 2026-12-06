import { useEffect, useRef, useState } from 'react';
import { BOOKING_API, CONTACT } from '../../../content/site';
import { postBooking } from './api';
import { makeFormats } from './formats';
import { useSlots } from './useSlots';
import { SlotPicker } from './SlotPicker';
import { BookingDone } from './BookingDone';
import { Button } from '../../../components/ui/Button';
import { Reveal } from '../../../components/ui/Reveal';
import './BookingCard.css';

const FAILED = `The booking did not go through, so nothing was booked. Try again, or email ${CONTACT.email}.`;

/** Two steps: pick a time, then give a name and email. Success shows only after the workflow confirms the booking. */
export function BookingCard() {
  const { slots, last, status, load, ensureAhead, remove, fail } = useSlots(BOOKING_API);
  const [fmt, setFmt] = useState(null); // set after mount: the visitor's time zone is not known on the server
  const [step, setStep] = useState(1);
  const [chosen, setChosen] = useState('');
  const [msg, setMsg] = useState({ text: '', bad: false });
  const [invalid, setInvalid] = useState('');
  const [sending, setSending] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [result, setResult] = useState(null);
  const picker = useRef(null), form = useRef(null), nameInput = useRef(null), emailInput = useRef(null), send = useRef(null), noteInput = useRef(null);
  const backTo = useRef(null), sentBefore = useRef(false);

  useEffect(() => setFmt(makeFormats()), []);
  const say = (text, bad = false) => setMsg({ text, bad });

  // Focus follows the step: to the name when a time is chosen, back to where the visitor was after "Change".
  useEffect(() => {
    if (step === 2) nameInput.current.focus();
    else if (backTo.current !== null) { picker.current.focusBack(backTo.current); backTo.current = null; }
  }, [step]);
  useEffect(() => { if (noteOpen) noteInput.current.focus(); }, [noteOpen]);
  useEffect(() => { // disabling the button dropped focus
    if (!sending && sentBefore.current && document.activeElement === document.body) send.current?.focus();
    sentBefore.current = sending;
  }, [sending]);

  const choose = (s) => { setChosen(s); setStep(2); say(''); };
  const back = () => { backTo.current = chosen; setChosen(''); setStep(1); };
  const bad = (field, ref, text) => { say(text, true); setInvalid(field); ref.current.focus(); };

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form.current));
    if (!data.start_time) { back(); say('Pick a time first.', true); return; }
    if (!data.name.trim()) return bad('name', nameInput, 'Add your name.');
    if (!data.email.trim() || !emailInput.current.checkValidity()) return bad('email', emailInput, 'Add an email address that works.');
    setSending(true); say('Booking your call');
    try {
      const { ok, status: code, body } = await postBooking(BOOKING_API, { ...data, timezone: fmt.tz });
      if (ok && body.ok) return setResult({ ...body, email: data.email.trim() });
      if (code === 409) { remove(data.start_time); back(); say('That time has just gone, so nothing was booked. Pick another time.', true); }
      else if (code === 400) say(body.error || 'Check your details and try again.', true);
      else say(FAILED, true);
    } catch { say(FAILED, true); }
    finally { setSending(false); }
  }

  const d = chosen && fmt ? new Date(chosen) : null;
  return (
    <Reveal as="form" className={`cal${status === 'off' ? ' off' : ''}`} id="book" ref={form} noValidate onSubmit={submit}>
      {result ? <BookingDone result={result} fmt={fmt} /> : (
        <>
          <p className="nojs">Online booking is not available right now. Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with a few times that suit you.</p>
          <div className="intro">
            <h3 id="book-h">Pick a time to talk</h3>
            <p className="tz">A <span className="nw">30-minute</span> video call.{fmt && ` Times are in your time zone (${fmt.tz.split('/').pop().replace(/_/g, ' ')}).`}</p>
            <p className="chosen" hidden={!d}>
              {d && <><b>{fmt.longDay.format(d)} at {fmt.time.format(d)}</b><button type="button" className="change" onClick={back}>Change</button></>}
            </p>
          </div>
          <div className="steps-b">
            <div hidden={step !== 1}>
              <SlotPicker ref={picker} slots={slots} last={last} status={status} fmt={fmt} load={load} ensureAhead={ensureAhead} onFail={fail} onChoose={choose} />
            </div>
            <div className="step" id="s2" hidden={step !== 2}>
              <input type="hidden" name="start_time" value={chosen} />
              <div className="pair">
                <label>Name<input name="name" ref={nameInput} autoComplete="name" required maxLength={120} aria-describedby="msg" aria-invalid={invalid === 'name' || undefined} onInput={() => setInvalid('')} /></label>
                <label>Email<input name="email" type="email" ref={emailInput} autoComplete="email" required maxLength={200} aria-describedby="msg" aria-invalid={invalid === 'email' || undefined} onInput={() => setInvalid('')} /></label>
              </div>
              <button type="button" className="more" hidden={noteOpen} aria-expanded={noteOpen} aria-controls="note" onClick={() => setNoteOpen(true)}>Add a note</button>
              <label id="note" hidden={!noteOpen}>Anything to know first?<textarea name="notes" ref={noteInput} rows={3} maxLength={1000} /></label>
              <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <Button type="submit" ref={send} disabled={sending}>Book the call</Button>
            </div>
            <p className={`msg${msg.bad ? ' bad' : ''}`} id="msg" role="status">{msg.text}</p>
          </div>
        </>
      )}
    </Reveal>
  );
}

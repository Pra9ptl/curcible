import { useEffect, useRef, useState } from 'react';
import './RunHistoryCard.css';

// Spans the same industries as the Industry Solutions section — the feed
// should read as "any small business," not one vertical.
const EVENTS = [
  ['Order confirmed', 'WhatsApp bot · restaurant pickup', 'Sent'],
  ['Appointment booked', 'AI receptionist · salon, cut + color', 'Confirmed'],
  ['Call answered', 'AI receptionist · clinic, new patient', 'Booked'],
  ['Lead classified', 'Web form · real estate inquiry', 'Routed'],
  ['Job dispatched', 'SMS · HVAC service call', 'Assigned'],
  ['Invoice issued', 'Stripe · agency retainer', 'Paid'],
  ['Signup synced', 'CRM · new SaaS trial', 'Synced'],
  ['Proposal sent', 'Email · consulting follow-up', 'Sent'],
];

function formatTime(d) {
  return d.toTimeString().slice(0, 8);
}

// An illustration for the hero: a staged feed of the kind of events a
// Curcible system records, on an even cadence (Hero C - Ledger design).
// It is labelled as an example, and it shows no counts, because none of
// these events are real.
export default function RunHistoryCard() {
  const [rows, setRows] = useState([]);
  const nextId = useRef(0);
  const nextEvent = useRef(3);

  useEffect(() => {
    const now = new Date();
    const initial = [];
    for (let i = 0; i < 3; i++) {
      const e = EVENTS[i % EVENTS.length];
      initial.push({
        id: nextId.current++,
        time: formatTime(new Date(now - (i + 1) * 47000)),
        action: e[0],
        detail: e[1],
        status: e[2],
      });
    }
    setRows(initial);

    const interval = setInterval(() => {
      if (document.hidden) return;
      const e = EVENTS[nextEvent.current++ % EVENTS.length];
      setRows((prev) => [
        { id: nextId.current++, time: formatTime(new Date()), action: e[0], detail: e[1], status: e[2], fresh: true },
        ...prev,
      ].slice(0, 3));
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="run-history">
      <div className="run-history__header">
        <div className="run-history__title"><span className="run-history__dot" />Systems Ledger</div>
        <div className="run-history__version">Example</div>
      </div>

      {rows.map((r, i) => (
        <div key={r.id} className={`run-history__row${r.fresh ? ' run-history__row--new' : ''}`}>
          <span className="run-history__time">{r.time}</span>
          <span className="run-history__action">
            <span className="run-history__action-name">{r.action}</span>
            <span className="run-history__action-detail">{r.detail}</span>
          </span>
          <span className={`run-history__status${i === 0 ? ' run-history__status--pill' : ''}`}>{r.status}</span>
        </div>
      ))}

      <div className="run-history__footer">
        <span>Every step on the record</span>
        <span>Example events</span>
      </div>
    </div>
  );
}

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

// A staged "proof" widget for the hero — fakes a live feed of automation
// events on an even cadence, mirroring the Hero C - Ledger design.
export default function RunHistoryCard() {
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(1284);
  const nextId = useRef(0);
  const nextEvent = useRef(7);

  useEffect(() => {
    const now = new Date();
    const initial = [];
    for (let i = 0; i < 7; i++) {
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
      const e = EVENTS[nextEvent.current++ % EVENTS.length];
      setCount((n) => n + 1);
      setRows((prev) => [
        { id: nextId.current++, time: formatTime(new Date()), action: e[0], detail: e[1], status: e[2] },
        ...prev,
      ].slice(0, 7));
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="run-history">
      <div className="run-history__header">
        <div>
          <div className="run-history__title">Run history</div>
          <div className="run-history__subtitle">Your business · all systems</div>
        </div>
        <div className="run-history__live"><span className="run-history__dot" />Live</div>
      </div>

      <div className="run-history__cols">
        <span>Time</span><span>Action</span><span>Status</span>
      </div>

      {rows.map((r) => (
        <div key={r.id} className="run-history__row">
          <span className="run-history__time">{r.time}</span>
          <span className="run-history__action">
            <span className="run-history__action-name">{r.action}</span>
            <span className="run-history__action-detail">{r.detail}</span>
          </span>
          <span className="run-history__status">{r.status}</span>
        </div>
      ))}

      <div className="run-history__footer">
        <span>{count.toLocaleString()} actions this month</span>
        <span>0 manual steps</span>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import './ConsultationModal.css';

const initialForm = { name: '', email: '', phone: '', message: '' };

// Netlify Forms: posts to the hidden "consultation" form declared as static
// markup in index.html (see the comment there). That stub is what lets
// Netlify's build bot register the form; this component just submits to it.
export default function ConsultationModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const firstFieldRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    firstFieldRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setForm(initialForm);
        setStatus('idle');
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function close() {
    setForm(initialForm);
    setStatus('idle');
    onClose();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    const payload = new URLSearchParams();
    payload.append('form-name', 'consultation');
    payload.append('bot-field', '');
    payload.append('name', form.name);
    payload.append('email', form.email);
    payload.append('phone', form.phone);
    payload.append('message', form.message);

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      if (!res.ok) throw new Error(`Bad response: ${res.status}`);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <div className="consult-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="consult-modal" role="dialog" aria-modal="true" aria-labelledby="consult-title">
        <button type="button" className="consult-close" onClick={close} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        {status === 'success' ? (
          <div className="consult-success">
            <div className="consult-eyebrow">Request sent</div>
            <h2 className="consult-title">We'll be in touch.</h2>
            <p className="consult-body" style={{ marginBottom: '1.5rem' }}>
              Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''} — your message is on its way to info@curcible.com. We reply within one business day.
            </p>
            <button type="button" className="btn-primary consult-submit" onClick={close}>Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="consult-eyebrow">Start Today</div>
            <h2 className="consult-title" id="consult-title">Book a Consultation</h2>
            <p className="consult-body">Tell us a bit about your business and what you&rsquo;d like to automate. We&rsquo;ll reply from info@curcible.com.</p>

            <div className="consult-field">
              <label htmlFor="consult-name">Name</label>
              <input ref={firstFieldRef} id="consult-name" name="name" type="text" required value={form.name} onChange={handleChange} />
            </div>

            <div className="consult-split">
              <div className="consult-field">
                <label htmlFor="consult-email">Email</label>
                <input id="consult-email" name="email" type="email" required value={form.email} onChange={handleChange} />
              </div>
              <div className="consult-field">
                <label htmlFor="consult-phone">Phone <span className="consult-optional">Optional</span></label>
                <input id="consult-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
              </div>
            </div>

            <div className="consult-field">
              <label htmlFor="consult-message">What would you like to discuss?</label>
              <textarea id="consult-message" name="message" required value={form.message} onChange={handleChange}></textarea>
            </div>

            {status === 'error' && (
              <p className="consult-error">Could not send right now — check your connection and try again, or email info@curcible.com directly.</p>
            )}

            <button type="submit" className="btn-primary consult-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

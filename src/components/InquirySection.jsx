import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UTM_FIELDS, readCampaign } from '../attribution.js';
import './InquirySection.css';

const initialForm = { name: '', business: '', email: '', phone: '', message: '', heard_about: '', 'bot-field': '' };

const HEARD_ABOUT = [
  'Instagram',
  'Facebook',
  'YouTube',
  'Google or another search engine',
  'A friend or colleague',
  'Somewhere else',
];

// Netlify Forms: posts to the hidden "inquiry" form declared as static
// markup in index.html. That stub is what lets Netlify's build bot
// register the form; this component just submits to it.
export default function InquirySection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    const payload = new URLSearchParams();
    payload.append('form-name', 'inquiry');
    // Honeypot: people never see this field, so anything in it is a bot.
    payload.append('bot-field', form['bot-field']);
    payload.append('name', form.name);
    payload.append('business', form.business);
    payload.append('email', form.email);
    payload.append('phone', form.phone);
    payload.append('message', form.message);
    payload.append('heard_about', form.heard_about);
    const campaign = readCampaign();
    for (const field of UTM_FIELDS) {
      if (campaign[field]) payload.append(field, campaign[field]);
    }

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      if (!res.ok) throw new Error(`Bad response: ${res.status}`);
      setForm(initialForm);
      navigate('/thank-you');
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="tinted">
      <div className="section-inner">
        <div className="inquiry-inner">
          <div>
            <h2 className="page-title">We read every message ourselves.</h2>
            <p className="page-desc">Tell us what you&rsquo;re trying to automate. We reply from info@curcible.com, usually within one business day.</p>
            <a href="mailto:info@curcible.com" className="btn-ghost">
              Email us directly
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
          </div>

          <div className="inquiry-card">
            <form onSubmit={handleSubmit}>
              <p className="inquiry__trap" aria-hidden="true">
                <label>Leave this empty <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" value={form['bot-field']} onChange={handleChange} /></label>
              </p>
              <div className="inquiry__split">
                <div className="inquiry__field">
                  <label htmlFor="inquiry-name">Name</label>
                  <input id="inquiry-name" name="name" type="text" required value={form.name} onChange={handleChange} />
                </div>
                <div className="inquiry__field">
                  <label htmlFor="inquiry-email">Email</label>
                  <input id="inquiry-email" name="email" type="email" required value={form.email} onChange={handleChange} />
                </div>
              </div>

              <div className="inquiry__split">
                <div className="inquiry__field">
                  <label htmlFor="inquiry-business">Business Name</label>
                  <input id="inquiry-business" name="business" type="text" required value={form.business} onChange={handleChange} />
                </div>
                <div className="inquiry__field">
                  <label htmlFor="inquiry-phone">Phone</label>
                  <input id="inquiry-phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} />
                </div>
              </div>

              <div className="inquiry__field">
                <label htmlFor="inquiry-message">What can we help with?</label>
                <textarea id="inquiry-message" name="message" required value={form.message} onChange={handleChange}></textarea>
              </div>

              <div className="inquiry__field">
                <label htmlFor="inquiry-heard">How did you hear about us?</label>
                <select id="inquiry-heard" name="heard_about" value={form.heard_about} onChange={handleChange}>
                  <option value="">Choose one (optional)</option>
                  {HEARD_ABOUT.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              {status === 'error' && (
                <div className="inquiry__status">Could not send right now — check your connection and try again, or email info@curcible.com directly.</div>
              )}

              <button type="submit" className="btn-primary inquiry__submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

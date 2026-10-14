import { useRef, useState } from 'react';
import { usePageMeta } from '../seo.js';
import Nav from '../components/Nav.jsx';
import { SimpleFooter } from '../components/Footer.jsx';
import './WebsiteDiscovery.css';

// Netlify Forms: the static <form> declaration that lets Netlify's build bot
// register this form lives in the root index.html (hidden, never rendered
// here) so it exists in the deployed HTML regardless of client-side routing.
// This page POSTs to it by name via fetch() — see handleSave() below.

export default function WebsiteDiscovery() {
  const mainRef = useRef(null);
  const [toast, setToast] = useState({ message: '', show: false });
  const hideTimer = useRef(null);

  usePageMeta({
    title: 'Curcible — Website Discovery',
    description: 'Curcible client questionnaire for scoping a website project.',
    path: '/website-discovery',
    noindex: true,
  });

  function showToast(message) {
    setToast({ message, show: true });
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 5000);
  }

  // Walks the rendered form, pairing each question label with its answer(s).
  function collectFormData() {
    const root = mainRef.current;
    const lines = [];

    root.querySelectorAll('.meta .cell').forEach((cell) => {
      const label = cell.querySelector('label').textContent.trim();
      const val = cell.querySelector('input').value.trim();
      lines.push(`${label}: ${val || '—'}`);
    });
    lines.push('');

    root.querySelectorAll('section, .studio').forEach((group) => {
      const titleEl = group.querySelector('.sec-title');
      if (!titleEl) return;
      const numEl = group.querySelector('.sec-num');
      const num = numEl ? numEl.textContent.trim() : '';
      const heading = (num && num !== '—' ? `${num} — ` : '') + titleEl.textContent.trim();
      lines.push(`— ${heading.toUpperCase()} —`);

      group.querySelectorAll('.field').forEach((field) => {
        const qEl = field.querySelector('.q');
        if (!qEl) return;
        let qText = '';
        qEl.childNodes.forEach((node) => {
          if (node.nodeType === 3) qText += node.textContent;
        });
        qText = qText.trim();

        let answer = '';
        const radios = field.querySelectorAll('input[type=radio]:checked');
        const checks = field.querySelectorAll('input[type=checkbox]:checked');
        const textInput = field.querySelector(':scope > input[type=text]');
        const textarea = field.querySelector(':scope > textarea');
        const select = field.querySelector(':scope > select');

        if (radios.length) {
          answer = Array.prototype.map.call(radios, (r) => r.closest('.opt').textContent.trim()).join(', ');
        } else if (checks.length) {
          answer = Array.prototype.map.call(checks, (c) => c.closest('.opt').textContent.trim()).join(', ');
        } else if (textInput) {
          answer = textInput.value.trim();
        } else if (textarea) {
          answer = textarea.value.trim();
        } else if (select) {
          answer = select.value.trim();
        }

        lines.push(`${qText}: ${answer || '—'}`);
      });
      lines.push('');
    });

    return lines.join('\n');
  }

  // Submits every answered field to Netlify Forms (see the hidden
  // "website-discovery" form declared in index.html). Netlify captures the
  // submission server-side — turn on an email notification to
  // info@curcible.com from the site's Netlify dashboard under
  // Forms → Settings → Notifications → Email notification. Only works once
  // this page is actually deployed on Netlify (fetch has no target on
  // file:// or on a non-Netlify host).
  async function handleSave() {
    const clientInput = mainRef.current.querySelector('.meta .cell input');
    const client = (clientInput && clientInput.value.trim()) || 'New Submission';
    const details = collectFormData();

    const payload = new URLSearchParams();
    payload.append('form-name', 'website-discovery');
    payload.append('bot-field', '');
    payload.append('client', client);
    payload.append('details', details);

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      if (!res.ok) throw new Error(`Bad response: ${res.status}`);
      showToast('Saved to Curcible.');
    } catch (err) {
      showToast('Could not save right now — check your connection and try again.');
    }
  }

  return (
    <div className="doc-page discovery-page">
      <Nav actions={<button className="btn-nav-primary" onClick={handleSave} type="button">Save</button>} />

      <header className="head">
        <div className="doc">
          <div className="eyebrow">Client Discovery</div>
          <h1>Website Discovery</h1>
          <p className="lede">Scope, priorities, and constraints — captured before a line of design is drawn. Complete during the discovery call or send ahead.</p>
          <div className="head-tag">Automation, <em>forged.</em></div>

          <div className="meta">
            <div className="cell"><label>Client / Business</label><input type="text" /></div>
            <div className="cell"><label>Primary Contact</label><input type="text" /></div>
            <div className="cell"><label>Email / Phone</label><input type="text" /></div>
            <div className="cell"><label>Current Website</label><input type="text" placeholder="url or none" /></div>
            <div className="cell"><label>Date</label><input type="text" /></div>
            <div className="cell"><label>Prepared By</label><input type="text" placeholder="Curcible" /></div>
          </div>
        </div>
      </header>

      <main className="doc" ref={mainRef}>
        {/* 01 */}
        <section>
          <div className="sec-head">
            <span className="sec-num">01</span>
            <span className="sec-title">Goals &amp; Business</span>
          </div>

          <div className="field">
            <span className="q">Primary goal for the site</span>
            <div className="choices">
              <label className="opt"><input type="radio" name="goal" /> Sell rugs online</label>
              <label className="opt"><input type="radio" name="goal" /> Drive showroom visits</label>
              <label className="opt"><input type="radio" name="goal" /> Generate inquiries / quotes</label>
              <label className="opt"><input type="radio" name="goal" /> Establish credibility</label>
            </div>
          </div>

          <div className="field">
            <span className="q">Where do sales happen today?</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Showroom</label>
              <label className="opt"><input type="checkbox" /> Phone</label>
              <label className="opt"><input type="checkbox" /> Existing website</label>
              <label className="opt"><input type="checkbox" /> Marketplaces (Amazon/Etsy)</label>
            </div>
          </div>

          <div className="field">
            <span className="q">What isn't working about the current setup?<span className="hint">Old site, no site, low inquiries, hard to update, etc.</span></span>
            <textarea></textarea>
          </div>

          <div className="field">
            <span className="q">Who is the target customer?<span className="hint">Homeowners, designers, trade/wholesale, region.</span></span>
            <textarea></textarea>
          </div>

          <div className="field">
            <span className="q">Competitor or reference sites they admire</span>
            <textarea></textarea>
          </div>
        </section>

        {/* 02 */}
        <section>
          <div className="sec-head">
            <span className="sec-num">02</span>
            <span className="sec-title">Scope &amp; Features</span>
          </div>

          <div className="field">
            <span className="q">Site type<span className="hint">Single biggest driver of price and timeline.</span></span>
            <div className="choices stack">
              <label className="opt"><input type="radio" name="type" /> Catalog only — showcase, no cart</label>
              <label className="opt"><input type="radio" name="type" /> Catalog + inquiry — browse then request/quote</label>
              <label className="opt"><input type="radio" name="type" /> Full e-commerce — buy online, checkout, payment</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Approx. number of products (SKUs)</span>
              <input type="text" />
            </div>
            <div className="field">
              <span className="q">Catalog growing over time?</span>
              <select defaultValue="">
                <option value="">Select</option>
                <option>Yes — added regularly</option>
                <option>Mostly static</option>
                <option>Unsure</option>
              </select>
            </div>
          </div>

          <div className="field">
            <span className="q">Filtering / browse needs</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Size</label>
              <label className="opt"><input type="checkbox" /> Color</label>
              <label className="opt"><input type="checkbox" /> Material</label>
              <label className="opt"><input type="checkbox" /> Room / use</label>
              <label className="opt"><input type="checkbox" /> Style</label>
              <label className="opt"><input type="checkbox" /> Price</label>
            </div>
          </div>

          <div className="field">
            <span className="q">Features requested</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Custom-rug / quote request</label>
              <label className="opt"><input type="checkbox" /> Appointment booking</label>
              <label className="opt"><input type="checkbox" /> Reviews / testimonials</label>
              <label className="opt"><input type="checkbox" /> Blog</label>
              <label className="opt"><input type="checkbox" /> Newsletter signup</label>
              <label className="opt"><input type="checkbox" /> Wishlist / favorites</label>
              <label className="opt"><input type="checkbox" /> Live chat</label>
              <label className="opt"><input type="checkbox" /> Multi-language</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Client needs to edit content themselves?</span>
              <select defaultValue="">
                <option value="">Select</option>
                <option>Yes — self-service CMS</option>
                <option>No — Curcible maintains</option>
              </select>
            </div>
            <div className="field">
              <span className="q">Estimated pages / sections</span>
              <input type="text" />
            </div>
          </div>
        </section>

        {/* 03 */}
        <section>
          <div className="sec-head">
            <span className="sec-num">03</span>
            <span className="sec-title">Content &amp; Assets</span>
            <span className="sec-note">Biggest hidden cost</span>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Product photography</span>
              <select defaultValue="">
                <option value="">Select</option>
                <option>Have all, high quality</option>
                <option>Have some / mixed quality</option>
                <option>Need photography</option>
              </select>
            </div>
            <div className="field">
              <span className="q">Copywriting</span>
              <select defaultValue="">
                <option value="">Select</option>
                <option>Client provides</option>
                <option>Curcible writes</option>
                <option>Mix</option>
              </select>
            </div>
          </div>

          <div className="field">
            <span className="q">Existing brand assets</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Logo</label>
              <label className="opt"><input type="checkbox" /> Color palette</label>
              <label className="opt"><input type="checkbox" /> Fonts</label>
              <label className="opt"><input type="checkbox" /> Brand guidelines</label>
              <label className="opt"><input type="checkbox" /> None — needs branding</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Domain owned?</span>
              <input type="text" placeholder="Yes / No — which registrar" />
            </div>
            <div className="field">
              <span className="q">Hosting in place?</span>
              <input type="text" placeholder="Yes / No — where" />
            </div>
          </div>
        </section>

        {/* 04 */}
        <section>
          <div className="sec-head">
            <span className="sec-num">04</span>
            <span className="sec-title">E-commerce</span>
            <span className="sec-note">If selling online</span>
          </div>

          <div className="field">
            <span className="q">Payment processing</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Stripe</label>
              <label className="opt"><input type="checkbox" /> PayPal</label>
              <label className="opt"><input type="checkbox" /> Shopify Payments</label>
              <label className="opt"><input type="checkbox" /> Other / undecided</label>
            </div>
          </div>

          <div className="field">
            <span className="q">Shipping model<span className="hint">Rugs are heavy and oversized — this is rarely simple.</span></span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Flat rate</label>
              <label className="opt"><input type="checkbox" /> Calculated by weight/size</label>
              <label className="opt"><input type="checkbox" /> Freight / LTL</label>
              <label className="opt"><input type="checkbox" /> Local delivery</label>
              <label className="opt"><input type="checkbox" /> In-store pickup</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Existing POS / inventory to integrate</span>
              <input type="text" placeholder="System name or none" />
            </div>
            <div className="field">
              <span className="q">Regions / tax jurisdictions sold to</span>
              <input type="text" />
            </div>
          </div>

          <div className="field">
            <span className="q">Returns policy &amp; handling</span>
            <textarea></textarea>
          </div>
        </section>

        {/* 05 */}
        <section>
          <div className="sec-head">
            <span className="sec-num">05</span>
            <span className="sec-title">Commercial</span>
          </div>

          <div className="field">
            <span className="q">Budget range<span className="hint">Ask directly — it anchors the entire scope conversation.</span></span>
            <div className="choices">
              <label className="opt"><input type="radio" name="budget" /> Under $5k</label>
              <label className="opt"><input type="radio" name="budget" /> $5k–$10k</label>
              <label className="opt"><input type="radio" name="budget" /> $10k–$20k</label>
              <label className="opt"><input type="radio" name="budget" /> $20k+</label>
              <label className="opt"><input type="radio" name="budget" /> Unsure</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Target launch date</span>
              <input type="text" />
            </div>
            <div className="field">
              <span className="q">Decision maker / approver</span>
              <input type="text" />
            </div>
          </div>

          <div className="field">
            <span className="q">Interested in ongoing maintenance / hosting retainer?</span>
            <select defaultValue="">
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Open to discussion</option>
            </select>
          </div>

          <div className="field">
            <span className="q">Anything else that matters</span>
            <textarea></textarea>
          </div>
        </section>

        {/* Studio internal */}
        <div className="studio">
          <div className="sec-head">
            <span className="sec-num">—</span>
            <span className="sec-title">Studio Notes</span>
            <span className="sec-note">Internal only</span>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Scope tier</span>
              <select defaultValue="">
                <option value="">Select</option>
                <option>Catalog + inquiry ($3k–6k)</option>
                <option>Custom + lead capture ($6k–12k)</option>
                <option>Full e-commerce ($10k–25k+)</option>
              </select>
            </div>
            <div className="field">
              <span className="q">Estimated range</span>
              <input type="text" />
            </div>
          </div>

          <div className="field">
            <span className="q">Complexity flags</span>
            <div className="choices">
              <label className="opt"><input type="checkbox" /> Photography needed</label>
              <label className="opt"><input type="checkbox" /> Freight shipping logic</label>
              <label className="opt"><input type="checkbox" /> POS/inventory integration</label>
              <label className="opt"><input type="checkbox" /> Large / growing SKU count</label>
              <label className="opt"><input type="checkbox" /> Multi-language</label>
              <label className="opt"><input type="checkbox" /> No existing branding</label>
            </div>
          </div>

          <div className="split">
            <div className="field">
              <span className="q">Deposit terms</span>
              <input type="text" placeholder="50% upfront" />
            </div>
            <div className="field">
              <span className="q">Retainer pitched</span>
              <input type="text" placeholder="$/mo" />
            </div>
          </div>

          <div className="field">
            <span className="q">Notes / next step</span>
            <textarea></textarea>
          </div>
        </div>
      </main>

      <SimpleFooter />

      <div className={`toast${toast.show ? ' show' : ''}`} role="status" aria-live="polite">{toast.message}</div>
    </div>
  );
}

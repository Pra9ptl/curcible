import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import { FullFooter } from '../components/Footer.jsx';
import RunHistoryCard from '../components/RunHistoryCard.jsx';
import InquirySection from '../components/InquirySection.jsx';
import Reveal from '../components/Reveal.jsx';
import './Home.css';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#stack', label: 'Stack' },
  { href: '#process', label: 'Process' },
];

function LogoChips() {
  return (
    <>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        n8n
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>
        OpenAI
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        Vapi.ai
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        Twilio
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
        Docker
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        Google Cloud
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>
        Airtable
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
        Stripe
      </div>
      <div className="logo-chip">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        Netlify
      </div>
    </>
  );
}

export default function Home() {
  const rootRef = useRef(null);

  useEffect(() => {
    document.title = 'Curcible — AI Automation Studio';
  }, []);

  useEffect(() => {
    const counters = rootRef.current.querySelectorAll('.metric-item__num');
    const seen = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || seen.has(entry.target)) return;
          seen.add(entry.target);
          const el = entry.target;
          const raw = el.textContent;
          const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
          const suffix = raw.replace(/[0-9.,]/g, '').trim();
          const dur = 1400;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = eased * num;
            el.textContent = (num >= 100 ? Math.round(val).toLocaleString() : val.toFixed(val < 10 ? 1 : 0)) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home" ref={rootRef}>
      <Nav
        links={NAV_LINKS}
        actions={
          <>
            <a href="#contact" className="btn-nav-ghost">Contact</a>
            <Link to="/book-a-consultation" className="btn-nav-primary">Book Consultation</Link>
          </>
        }
      />

      {/* HERO */}
      <section id="hero" className="hero-ledger">
        <div className="hero-ledger__grid">
          <div className="hero-ledger__copy">
            <div className="hero-ledger__eyebrow">AI Automation Studio</div>
            <h1 className="hero-ledger__title">Automation for small businesses, with <span className="plum-accent">every step on the record.</span></h1>
            <p className="hero-ledger__desc">For clinics, salons, restaurants, trades and agencies. Calls answered, bookings made, CRM updated, and every action logged where you can see it.</p>
            <div className="hero-ledger__actions">
              <Link to="/book-a-consultation" className="btn-primary">
                Book a Consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <a href="#services" className="btn-ghost">Explore Services</a>
            </div>
            <div className="hero-ledger__proof">
              <div className="hero-ledger__proof-num">26 → 3<span>hrs/wk</span></div>
              <div className="hero-ledger__proof-caption">Average admin time reclaimed — scheduling, follow-ups, and reporting.</div>
            </div>
          </div>
          <div className="hero-ledger__card-wrap">
            <RunHistoryCard />
            <div className="hero-sticker" aria-hidden="true">
              <span className="hero-sticker__dot"></span> Live · updating now
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS — continuous marquee */}
      <div className="logos-band">
        <div className="logos-inner">
          <p className="logos-label">Powered by leading AI infrastructure</p>
          <div className="logos-marquee">
            <div className="logos-track">
              <LogoChips />
              <LogoChips />
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-inner">
          <Reveal><p className="section-label">01 — Core Services</p></Reveal>
          <Reveal>
            <div className="services-head">
              <div>
                <h2 className="page-title">Every system your<br />business needs to <em>scale.</em></h2>
              </div>
              <p className="page-desc">Six automation verticals built to eliminate manual work and deploy AI across every touchpoint of your operations.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </div>
                <div className="service-card__title">AI Scheduling Systems</div>
                <div className="service-card__desc">End-to-end appointment automation with calendar orchestration, WhatsApp reminders, and AI booking assistants.</div>
                <div className="service-card__tags"><span className="tag">Calendar API</span><span className="tag">WhatsApp</span><span className="tag">AI Assistant</span></div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                </div>
                <div className="service-card__title">AI Voice Receptionists</div>
                <div className="service-card__desc">24/7 virtual front desk systems powered by Vapi.ai — handling calls, capturing leads, and routing intelligently.</div>
                <div className="service-card__tags"><span className="tag">Vapi.ai</span><span className="tag">Lead Capture</span><span className="tag">24/7</span></div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <div className="service-card__title">Workflow Automation</div>
                <div className="service-card__desc">n8n-powered orchestration pipelines connecting your CRM, Slack, email, and data sources into unified systems.</div>
                <div className="service-card__tags"><span className="tag">n8n</span><span className="tag">CRM</span><span className="tag">Slack</span></div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div className="service-card__title">AI Order Automation</div>
                <div className="service-card__desc">WhatsApp order bots for restaurants and retail — automated confirmations, inventory sync, and customer engagement.</div>
                <div className="service-card__tags"><span className="tag">WhatsApp Bot</span><span className="tag">Orders</span><span className="tag">Retail</span></div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
                </div>
                <div className="service-card__title">AI Video Pipelines</div>
                <div className="service-card__desc">Veo3-powered content automation — intelligent video generation, prompt orchestration, and AI media workflows.</div>
                <div className="service-card__tags"><span className="tag">Veo3</span><span className="tag">Content AI</span><span className="tag">Pipelines</span></div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
                </div>
                <div className="service-card__title">DevOps Infrastructure</div>
                <div className="service-card__desc">Docker deployment, CI/CD automation, and cloud monitoring infrastructure built for AI-native businesses.</div>
                <div className="service-card__tags"><span className="tag">Docker</span><span className="tag">CI/CD</span><span className="tag">Monitoring</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* METRICS — the one deliberate dark moment */}
      <section className="tinted dark-proof">
        <div className="section-inner">
          <Reveal><p className="section-label">02 — Impact</p></Reveal>
          <Reveal><h2 className="page-title">Measurable results,<br />at every deployment.</h2></Reveal>
          <Reveal>
            <div className="metrics-band">
              <div className="metric-item">
                <div className="metric-item__num">12,000+</div>
                <div className="metric-item__label">Hours Automated</div>
                <div className="metric-item__sub">across all deployments</div>
              </div>
              <div className="metric-item">
                <div className="metric-item__num">340+</div>
                <div className="metric-item__label">Workflows Deployed</div>
                <div className="metric-item__sub">in production</div>
              </div>
              <div className="metric-item">
                <div className="metric-item__num">98.4%</div>
                <div className="metric-item__label">System Uptime</div>
                <div className="metric-item__sub">enterprise reliability</div>
              </div>
              <div className="metric-item">
                <div className="metric-item__num">68%</div>
                <div className="metric-item__label">Cost Reduction</div>
                <div className="metric-item__sub">avg. operational savings</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow">
        <div className="section-inner">
          <Reveal><p className="section-label">03 — Workflow Intelligence</p></Reveal>
          <div className="workflow-inner">
            <Reveal>
              <div className="flow-diagram">
                <div className="flow-diagram__header">
                  <span className="flow-diagram__title">Live Automation Pipeline</span>
                  <span className="flow-status">Running</span>
                </div>
                <div className="flow-nodes">
                  <div className="flow-node">
                    <div className="flow-node__icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
                    </div>
                    <div className="flow-node__info">
                      <div className="flow-node__name">Lead Captured</div>
                      <div className="flow-node__sub">Form submit → webhook trigger</div>
                    </div>
                    <div className="flow-node__stat plum">+1 lead</div>
                  </div>
                  <div className="flow-connector"><div className="flow-connector__line"><div className="flow-connector__dot"></div></div></div>
                  <div className="flow-node">
                    <div className="flow-node__icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>
                    </div>
                    <div className="flow-node__info">
                      <div className="flow-node__name">AI Classification</div>
                      <div className="flow-node__sub">Intent scoring + routing logic</div>
                    </div>
                    <div className="flow-node__stat muted">98% conf.</div>
                  </div>
                  <div className="flow-connector"><div className="flow-connector__line"><div className="flow-connector__dot" style={{ animationDelay: '0.5s' }}></div></div></div>
                  <div className="flow-node">
                    <div className="flow-node__icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    </div>
                    <div className="flow-node__info">
                      <div className="flow-node__name">Auto-Scheduled</div>
                      <div className="flow-node__sub">Calendar blocked, invite sent</div>
                    </div>
                    <div className="flow-node__stat muted">Confirmed</div>
                  </div>
                  <div className="flow-connector"><div className="flow-connector__line"><div className="flow-connector__dot" style={{ animationDelay: '1s' }}></div></div></div>
                  <div className="flow-node">
                    <div className="flow-node__icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </div>
                    <div className="flow-node__info">
                      <div className="flow-node__name">WhatsApp Sent</div>
                      <div className="flow-node__sub">Confirmation + reminder queued</div>
                    </div>
                    <div className="flow-node__stat muted">Delivered</div>
                  </div>
                  <div className="flow-connector"><div className="flow-connector__line"><div className="flow-connector__dot" style={{ animationDelay: '1.5s' }}></div></div></div>
                  <div className="flow-node">
                    <div className="flow-node__icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                    </div>
                    <div className="flow-node__info">
                      <div className="flow-node__name">CRM + Analytics</div>
                      <div className="flow-node__sub">Record created, pipeline updated</div>
                    </div>
                    <div className="flow-node__stat plum">Synced</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h2 className="page-title">From input to <em>outcome.</em><br />Fully automated.</h2>
                <p className="page-desc" style={{ marginBottom: '2rem' }}>Every customer touchpoint, business process, and data flow orchestrated by AI — without a single manual step.</p>
                <ul className="workflow-list">
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    Zero-latency trigger-to-action pipelines
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    Multi-system data synchronization
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    AI-powered decision routing at every node
                  </li>
                  <li>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    Real-time monitoring and error recovery
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="tinted">
        <div className="section-inner">
          <Reveal><p className="section-label">04 — Industry Solutions</p></Reveal>
          <Reveal>
            <div className="industries-head">
              <h2 className="page-title">Built for <em>real businesses.</em></h2>
              <p className="page-desc">Curcible automation adapts to your industry's specific workflows, compliance requirements, and customer patterns.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="industries-grid">
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>
                </div>
                <div className="industry-card__name">Restaurants</div>
                <div className="industry-card__sub">Orders · Bookings</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>
                </div>
                <div className="industry-card__name">Salons &amp; Spas</div>
                <div className="industry-card__sub">Scheduling · Reminders</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>
                </div>
                <div className="industry-card__name">Clinics</div>
                <div className="industry-card__sub">Appointments · Records</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div className="industry-card__name">Real Estate</div>
                <div className="industry-card__sub">Leads · Follow-ups</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                </div>
                <div className="industry-card__name">HVAC Services</div>
                <div className="industry-card__sub">Dispatch · Scheduling</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                </div>
                <div className="industry-card__name">Agencies</div>
                <div className="industry-card__sub">Pipelines · Reporting</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                </div>
                <div className="industry-card__name">SaaS Startups</div>
                <div className="industry-card__sub">Onboarding · Support</div>
              </div>
              <div className="industry-card">
                <div className="industry-card__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div className="industry-card__name">Consultants</div>
                <div className="industry-card__sub">Intake · Proposals</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STACK */}
      <section id="stack">
        <div className="section-inner">
          <div className="stack-inner">
            <Reveal>
              <div>
                <p className="section-label">05 — Technology Stack</p>
                <h2 className="page-title">Enterprise-grade tools.<br /><em>Real results.</em></h2>
                <p className="page-desc" style={{ marginBottom: '2rem' }}>We build on the most powerful AI infrastructure available — combining best-in-class platforms into unified intelligent systems.</p>
                <a href="mailto:info@curcible.com" className="btn-ghost">
                  Get in touch
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            </Reveal>
            <Reveal>
              <div className="stack-grid">
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 7.7 10.5 15M15.5 7.7 13.5 15"/></svg>
                  </div>
                  <div className="stack-tile__name">n8n</div>
                  <div className="stack-tile__cat">Orchestration</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 14.4 9.2 22 12 14.4 14.8 12 22 9.6 14.8 2 12 9.6 9.2 12 2Z"/></svg>
                  </div>
                  <div className="stack-tile__name">OpenAI</div>
                  <div className="stack-tile__cat">AI Models</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div className="stack-tile__name">Vapi.ai</div>
                  <div className="stack-tile__cat">Voice AI</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="8" width="14" height="10" rx="3"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M12 8V5M9.5 5h5"/></svg>
                  </div>
                  <div className="stack-tile__name">Botpress</div>
                  <div className="stack-tile__cat">Chatbots</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <div className="stack-tile__name">Twilio</div>
                  <div className="stack-tile__cat">Messaging</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
                  </div>
                  <div className="stack-tile__name">Docker</div>
                  <div className="stack-tile__cat">Infrastructure</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
                  </div>
                  <div className="stack-tile__name">GitHub Actions</div>
                  <div className="stack-tile__cat">Automation</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19H6a4 4 0 0 1-.7-7.94 5.5 5.5 0 0 1 10.6-2.35A4.5 4.5 0 0 1 17.5 19Z"/></svg>
                  </div>
                  <div className="stack-tile__name">Google Cloud</div>
                  <div className="stack-tile__cat">Cloud</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>
                  </div>
                  <div className="stack-tile__name">Airtable</div>
                  <div className="stack-tile__cat">Database</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="tinted">
        <div className="section-inner">
          <Reveal><p className="section-label">06 — How We Work</p></Reveal>
          <Reveal>
            <div className="process-head">
              <h2 className="page-title" style={{ maxWidth: 'none' }}>From discovery to <em>autonomous operations.</em></h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="process-timeline">
              <div className="process-step">
                <span className="process-step__num">01</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <div className="process-step__name">Discovery</div>
                <div className="process-step__desc">Audit your current workflows, tools, and manual operations</div>
              </div>
              <div className="process-step">
                <span className="process-step__num">02</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                </div>
                <div className="process-step__name">System Design</div>
                <div className="process-step__desc">Architect the automation infrastructure blueprint</div>
              </div>
              <div className="process-step">
                <span className="process-step__num">03</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>
                </div>
                <div className="process-step__name">AI Mapping</div>
                <div className="process-step__desc">Map every workflow node to the right AI and automation layer</div>
              </div>
              <div className="process-step">
                <span className="process-step__num">04</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
                <div className="process-step__name">Deployment</div>
                <div className="process-step__desc">Build and launch all systems to production</div>
              </div>
              <div className="process-step">
                <span className="process-step__num">05</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                </div>
                <div className="process-step__name">Optimization</div>
                <div className="process-step__desc">Monitor, tune, and improve system performance</div>
              </div>
              <div className="process-step">
                <span className="process-step__num">06</span>
                <div className="process-step__icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>
                </div>
                <div className="process-step__name">Scaling</div>
                <div className="process-step__desc">Expand automation to every corner of your business</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section id="cta">
        <Reveal className="cta-inner">
          <div className="cta-eyebrow">Start Today</div>
          <h2 className="cta-title">Build your <em>AI operating layer.</em></h2>
          <p className="cta-desc">Transform your workflows into intelligent autonomous systems.<br />Start with a free consultation — no commitment required.</p>
          <div className="cta-actions">
            <Link to="/book-a-consultation" className="btn-primary-inv">
              Schedule Consultation
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <a href="#services" className="btn-ghost-inv">View Services</a>
          </div>
        </Reveal>
      </section>

      <InquirySection />

      <FullFooter />
    </div>
  );
}

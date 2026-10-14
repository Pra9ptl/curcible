import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import { FullFooter } from '../components/Footer.jsx';
import RunHistoryCard from '../components/RunHistoryCard.jsx';
import InquirySection from '../components/InquirySection.jsx';
import Reveal from '../components/Reveal.jsx';
import FaqSection from '../components/FaqSection.jsx';
import { usePageMeta } from '../seo.js';
import './Home.css';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#stack', label: 'Stack' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
];

export default function Home() {
  usePageMeta({
    title: 'Curcible — AI Automation Studio',
    description: 'Curcible builds AI-powered automation systems that give small businesses the operational leverage of enterprises. Scheduling, voice receptionists, workflows and orders.',
    path: '/',
  });

  return (
    <div className="home">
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
            <h1 className="hero-ledger__title">Automation for small businesses, with <span className="plum-accent">every step on the record.</span></h1>
            <p className="hero-ledger__desc">We build transparent, reliable AI systems that handle scheduling, orders, and support — so your team focuses on growth, not busywork.</p>
            <div className="hero-ledger__actions">
              <Link to="/book-a-consultation" className="btn-primary hero-ledger__cta">
                Get Started
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <a href="#services" className="btn-ghost">See How It Works</a>
            </div>
          </div>
          <div className="hero-ledger__card-wrap">
            <RunHistoryCard />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="section-inner">
          <Reveal>
            <div className="services-head">
              <div>
                <h2 className="page-title">Every system your<br />business needs to scale.</h2>
              </div>
              <p className="page-desc">Four automation verticals built to eliminate manual work and deploy AI across every touchpoint of your operations.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="services-grid">
              <div className="service-card service-card--featured">
                <div className="service-card__content">
                  <div className="service-card__icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </div>
                  <div className="service-card__title">AI Scheduling Systems</div>
                  <div className="service-card__desc">End-to-end appointment automation with calendar orchestration, WhatsApp reminders, and AI booking assistants.</div>
                  <div className="service-card__tags"><span className="tag">Calendar API</span><span className="tag">WhatsApp</span><span className="tag">AI Assistant</span></div>
                </div>
                <div className="service-card__preview">
                  <div className="service-card__preview-label">Process_log // Scheduling</div>
                  <div className="service-card__preview-bars">
                    <div className="preview-bar" style={{ width: '68%' }}></div>
                    <div className="preview-bar" style={{ width: '86%' }}></div>
                    <div className="preview-bar preview-bar--accent" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                </div>
                <div className="service-card__title">AI Voice Receptionists</div>
                <div className="service-card__desc">24/7 virtual front desk systems powered by Vapi.ai — handling calls, capturing leads, and routing intelligently.</div>
              </div>
              <div className="service-card">
                <div className="service-card__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <div className="service-card__title">Workflow Automation</div>
                <div className="service-card__desc">n8n-powered orchestration pipelines connecting your CRM, Slack, email, and data sources into unified systems.</div>
              </div>
              <div className="service-card service-card--featured">
                <div className="service-card__preview">
                  <div className="service-card__preview-label">Transaction_flow</div>
                  <div className="service-card__preview-fields">
                    <div className="preview-field"></div>
                    <div className="preview-field"></div>
                  </div>
                </div>
                <div className="service-card__content">
                  <div className="service-card__icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <div className="service-card__title">AI Order Automation</div>
                  <div className="service-card__desc">WhatsApp order bots for restaurants and retail — automated confirmations, inventory sync, and customer engagement.</div>
                  <div className="service-card__tags"><span className="tag">WhatsApp Bot</span><span className="tag">Orders</span><span className="tag">Retail</span></div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow">
        <div className="section-inner">
          <div className="workflow-inner">
            <Reveal>
              <div className="flow-diagram">
                <div className="flow-diagram__header">
                  <span className="flow-diagram__title">Example Automation Pipeline</span>
                  <span className="flow-status flow-status--example">Example</span>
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
                <h2 className="page-title">From input to outcome.<br />Fully automated.</h2>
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
          <Reveal>
            <div className="industries-head">
              <h2 className="page-title">Built for real businesses.</h2>
              <p className="page-desc">Curcible automation adapts to your industry's specific workflows, compliance requirements, and customer patterns.</p>
            </div>
          </Reveal>
          <Reveal>
            <ul className="industries-list">
              <li className="industry"><span className="industry__name">Restaurants</span><span className="industry__sub">Orders · Bookings</span></li>
              <li className="industry"><span className="industry__name">Salons &amp; Spas</span><span className="industry__sub">Scheduling · Reminders</span></li>
              <li className="industry"><span className="industry__name">Clinics</span><span className="industry__sub">Appointments · Records</span></li>
              <li className="industry"><span className="industry__name">Real Estate</span><span className="industry__sub">Leads · Follow-ups</span></li>
              <li className="industry"><span className="industry__name">HVAC Services</span><span className="industry__sub">Dispatch · Scheduling</span></li>
              <li className="industry"><span className="industry__name">Agencies</span><span className="industry__sub">Pipelines · Reporting</span></li>
              <li className="industry"><span className="industry__name">SaaS Startups</span><span className="industry__sub">Onboarding · Support</span></li>
              <li className="industry"><span className="industry__name">Consultants</span><span className="industry__sub">Intake · Proposals</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* STACK */}
      <section id="stack">
        <div className="section-inner">
          <div className="stack-inner">
            <Reveal>
              <div>
                <h2 className="page-title">Enterprise-grade tools.<br />Real results.</h2>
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
                  <div className="stack-tile__name">n8n</div>
                  <div className="stack-tile__cat">Orchestration</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">OpenAI</div>
                  <div className="stack-tile__cat">AI Models</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">Vapi.ai</div>
                  <div className="stack-tile__cat">Voice AI</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">Botpress</div>
                  <div className="stack-tile__cat">Chatbots</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">Twilio</div>
                  <div className="stack-tile__cat">Messaging</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">Docker</div>
                  <div className="stack-tile__cat">Infrastructure</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">GitHub Actions</div>
                  <div className="stack-tile__cat">Automation</div>
                </div>
                <div className="stack-tile">
                  <div className="stack-tile__name">Google Cloud</div>
                  <div className="stack-tile__cat">Cloud</div>
                </div>
                <div className="stack-tile">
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
          <Reveal>
            <div className="process-head">
              <h2 className="page-title" style={{ maxWidth: 'none' }}>From discovery to autonomous operations.</h2>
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

      <FaqSection />

      <InquirySection />

      <FullFooter />
    </div>
  );
}

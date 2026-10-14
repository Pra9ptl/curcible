import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import './FaqSection.css';

// Plain-text answers double as the FAQPage structured data below, so what
// search engines read matches what visitors see.
export const FAQS = [
  {
    q: 'What does Curcible do?',
    a: 'We build and run AI-powered automation for small businesses: appointment scheduling, voice receptionists, workflow automation between your tools, and WhatsApp order handling.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'Restaurants, salons and spas, clinics, real estate, HVAC and field services, agencies, SaaS startups and consultants. If you run repeatable work by hand, it is worth a conversation.',
  },
  {
    q: 'What happens in the free consultation?',
    a: 'It is a 30-minute call. You tell us how the business runs today and what takes up your team’s time, and we tell you what we would automate first. There is no commitment.',
  },
  {
    q: 'How does a project run?',
    a: 'Six steps: discovery, system design, AI mapping, deployment, optimization and scaling. We audit your current workflows first, then build, launch and tune the systems.',
  },
  {
    q: 'What tools do you build with?',
    a: 'n8n for orchestration, OpenAI models, Vapi.ai for voice, Botpress for chatbots, Twilio for messaging, and standard infrastructure such as Docker, GitHub Actions, Google Cloud and Airtable.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on what you want automated, so we scope it with you after the consultation rather than quoting a flat price up front.',
  },
  {
    q: 'How quickly will you reply?',
    a: 'We reply from info@curcible.com, usually within one business day. Every message is read by us directly.',
  },
  {
    q: 'What happens to the information I send you?',
    a: 'We use it only to reply and to scope your project, and we delete it on request. The details are in our privacy policy.',
    link: { to: '/privacy', label: 'Read the privacy policy' },
  },
];

export default function FaqSection() {
  // FAQPage structured data, added while this section is on screen.
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);

  return (
    <section id="faq">
      <div className="section-inner">
        <Reveal>
          <div className="faq-head">
            <h2 className="page-title">Questions people ask first.</h2>
            <p className="page-desc">Short answers before you book a call. Anything else, <a href="#contact">send us a message</a>.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="faq-list">
            {FAQS.map(({ q, a, link }) => (
              <details className="faq-item" key={q}>
                <summary>
                  <span>{q}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </summary>
                <p>
                  {a}
                  {link && <> <Link to={link.to}>{link.label}</Link>.</>}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

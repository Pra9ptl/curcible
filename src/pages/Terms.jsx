import { usePageMeta } from '../seo.js';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import { SimpleFooter } from '../components/Footer.jsx';
import './Terms.css';

export default function Terms() {
  usePageMeta({
    title: 'Curcible — Terms of Service',
    description: 'The terms that apply when you use curcible.com and work with Curcible.',
    path: '/terms',
  });

  return (
    <div className="doc-page terms-page">
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />

      <header className="head">
        <div className="doc">
          <div className="eyebrow">Legal</div>
          <h1>Terms of Service</h1>
          <p className="lede">The rules for using curcible.com and for working with us. Written in the same plain language as our privacy policy.</p>
          <div className="head-tag">Last updated 26 September 2026</div>
        </div>
      </header>

      <main className="doc">
        <section id="agreement">
          <div className="sec-head"><span className="sec-num">01</span><h2>Agreement to these terms</h2></div>
          <div className="body">
            <p>By using curcible.com, booking a consultation, or submitting our website discovery form, you agree to these terms. If you do not agree, please do not use the site.</p>
          </div>
        </section>

        <section id="who">
          <div className="sec-head"><span className="sec-num">02</span><h2>Who this is for</h2></div>
          <div className="body">
            <p>Curcible is an AI automation studio. In these terms, &ldquo;we&rdquo; and &ldquo;Curcible&rdquo; mean the studio that runs curcible.com. Our services are built for businesses and business owners, not consumers, and this site is not directed at anyone under 18.</p>
            <div className="contact">Questions about these terms: <a href="mailto:info@curcible.com">info@curcible.com</a></div>
          </div>
        </section>

        <section id="website">
          <div className="sec-head"><span className="sec-num">03</span><h2>Using this website</h2></div>
          <div className="body">
            <p>Everything on curcible.com — the text, design, graphics, and the Curcible name and mark — belongs to Curcible unless we say otherwise. You are welcome to browse and share pages normally. Please do not copy our content or design, scrape the site at scale, or use our branding to represent your own business.</p>
            <p>Keep your use of the site lawful, and do not try to disrupt it, probe it for vulnerabilities without our permission, or access it in a way a normal browser would not.</p>
          </div>
        </section>

        <section id="services">
          <div className="sec-head"><span className="sec-num">04</span><h2>Our services</h2></div>
          <div className="body">
            <p>We build automation systems across four areas: AI Scheduling Systems, AI Voice Receptionists, Workflow Automation, and AI Order Automation. What is described on this site is a general guide to what we build. It is not a quote, a guarantee, or a contract for any specific project.</p>
            <p>The scope, timeline, price, and deliverables for actual project work are agreed with each client separately, in writing, before we start. These terms cover the website and your general dealings with us; a signed project agreement governs the work itself.</p>
          </div>
        </section>

        <section id="consultations">
          <div className="sec-head"><span className="sec-num">05</span><h2>Consultations and the discovery form</h2></div>
          <div className="body">
            <p>Booking a free consultation through our scheduler, or submitting our website discovery form, does not create a contract or obligate either of us to anything. It is how we learn about your business and figure out whether we are a good fit. Please do not put passwords, payment details, or other sensitive information into either one. See our <Link to="/privacy">Privacy Policy</Link> for what we do with what you send us.</p>
          </div>
        </section>

        <section id="ip">
          <div className="sec-head"><span className="sec-num">06</span><h2>Intellectual property</h2></div>
          <div className="body">
            <p>The Curcible name, our logo, and the design of this site are ours. If we deliver custom work for you under a signed project agreement, ownership of that work is set out in that agreement. These terms do not add to or take away from it.</p>
          </div>
        </section>

        <section id="third-party">
          <div className="sec-head"><span className="sec-num">07</span><h2>Third-party services</h2></div>
          <div className="body">
            <p>A few outside services are involved in running this site and booking consultations:</p>
            <ul>
              <li><strong>Netlify</strong> hosts the site. See <a href="https://www.netlify.com/legal/terms-of-use/" rel="noopener">Netlify&rsquo;s Terms of Use</a>.</li>
              <li><strong>Calendly</strong> powers our consultation scheduler. See <a href="https://calendly.com/terms" rel="noopener">Calendly&rsquo;s Terms and Conditions</a>.</li>
              <li><strong>Google Fonts</strong> supplies our typefaces. See <a href="https://policies.google.com/terms" rel="noopener">Google&rsquo;s Terms of Service</a>.</li>
            </ul>
            <p>Your use of those services is between you and them, under their own terms.</p>
          </div>
        </section>

        <section id="no-guarantees">
          <div className="sec-head"><span className="sec-num">08</span><h2>No guarantees</h2></div>
          <div className="body">
            <p>We build real systems and stand behind our work, but we do not guarantee specific business results, revenue, or outcomes from anything described on this site: automation performance depends on your own operations and data. The site and its content are provided &ldquo;as is,&rdquo; without warranties of any kind, and we do not guarantee it will always be available or error-free.</p>
          </div>
        </section>

        <section id="liability">
          <div className="sec-head"><span className="sec-num">09</span><h2>Limitation of liability</h2></div>
          <div className="body">
            <p>To the extent the law allows, Curcible is not liable for indirect, incidental, or consequential damages arising from your use of this website. Where liability cannot be excluded, it is limited to the amount you have paid us, if any, for the specific service giving rise to the claim.</p>
          </div>
        </section>

        <section id="law">
          <div className="sec-head"><span className="sec-num">10</span><h2>Governing law</h2></div>
          <div className="body">
            <p>These terms are governed by the laws of the United States, without regard to its conflict-of-laws principles. If a disagreement cannot be resolved directly between us, it will be handled in the U.S. courts with jurisdiction over the matter.</p>
          </div>
        </section>

        <section id="changes" style={{ borderBottom: 'none' }}>
          <div className="sec-head"><span className="sec-num">11</span><h2>Changes to these terms</h2></div>
          <div className="body">
            <p>We may update these terms as the business changes. If we do, we will update this page and the date at the top.</p>
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}

import { usePageMeta } from '../seo.js';
import { GA_ID } from '../analytics.js';
import Nav from '../components/Nav.jsx';
import { SimpleFooter } from '../components/Footer.jsx';
import './Privacy.css';

export default function Privacy() {
  usePageMeta({
    title: 'Curcible — Privacy Policy',
    description: 'What Curcible collects, why, and how to ask us to delete it. Written in plain language.',
    path: '/privacy',
  });

  return (
    <div className="doc-page privacy-page">
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />

      <header className="head">
        <div className="doc">
          <div className="eyebrow">Legal</div>
          <h1>Privacy Policy</h1>
          <p className="lede">What we collect, why we collect it, and how to ask us to delete it. Written in plain language.</p>
          <div className="head-tag">Last updated 20 September 2026</div>
        </div>
      </header>

      <main className="doc">
        <section id="who">
          <div className="sec-head"><span className="sec-num">01</span><h2>Who we are</h2></div>
          <div className="body">
            <p>Curcible is an AI automation studio. In this policy, &ldquo;we&rdquo; and &ldquo;Curcible&rdquo; mean the studio that runs curcible.com.</p>
            <div className="contact">Questions about this policy or your information: <a href="mailto:info@curcible.com">info@curcible.com</a></div>
          </div>
        </section>

        <section id="website">
          <div className="sec-head"><span className="sec-num">02</span><h2>This website</h2></div>
          <div className="body">
            <p>curcible.com is a static marketing site. It has no accounts and no sign-in. We do not use advertising tools.</p>
            {GA_ID ? (
              <p>We use Google Analytics 4 to count visits and see which pages are read. It sets cookies in your browser and sends Google your page views and approximate location. We do not turn on advertising personalisation, and it is skipped if your browser sends a Do Not Track signal. See <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses data from sites that use its services</a>.</p>
            ) : (
              <p>The site itself does not set cookies and does not use analytics.</p>
            )}
            <p>These outside services are involved when you visit:</p>
            <ul>
              <li><strong>Netlify</strong> hosts the site. Like any host, it processes standard server logs, such as your IP address, browser type and the pages requested, to deliver the site and keep it secure. See <a href="https://www.netlify.com/privacy/" rel="noopener">Netlify&rsquo;s privacy policy</a>.</li>
              {GA_ID && <li><strong>Google Analytics</strong> measures how the site is used, as described above.</li>}
              <li><strong>Google Fonts</strong> supplies our typefaces. Your browser requests them from Google, which receives your IP address. See <a href="https://policies.google.com/privacy" rel="noopener">Google&rsquo;s privacy policy</a>.</li>
            </ul>
          </div>
        </section>

        <section id="contact">
          <div className="sec-head"><span className="sec-num">03</span><h2>When you contact us</h2></div>
          <div className="body">
            <p>If you email us, we receive your email address and whatever you choose to write. We use it to reply and to keep a record of the conversation.</p>
          </div>
        </section>

        <section id="discovery">
          <div className="sec-head"><span className="sec-num">04</span><h2>The client discovery form</h2></div>
          <div className="body">
            <p>If we send you our website discovery form, the answers you choose to submit, such as your business name, goals, budget and preferences, are delivered to Curcible through Netlify Forms. We use them only to scope and deliver your project. Netlify stores the submission for us, and we can delete it on request.</p>
            <p>Please do not put passwords, payment details or other sensitive personal information into the form.</p>
          </div>
        </section>

        <section id="youtube">
          <div className="sec-head"><span className="sec-num">05</span><h2>Curcible Studio and YouTube</h2></div>
          <div className="body">
            <p>Curcible Studio is our own production tool. It uploads the videos Curcible makes to Curcible&rsquo;s own YouTube channel, using YouTube API Services.</p>
            <ul>
              <li>It signs in through Google with a single permission: to upload videos to our channel. It does not read data about other people, viewers or other YouTube accounts.</li>
              <li>The sign-in token is stored on Curcible&rsquo;s own computer. We do not share it, sell it, or use information received from Google for advertising.</li>
              <li>Curcible Studio is used only by Curcible to publish Curcible&rsquo;s own channel. It is not offered to the public and holds no information about anyone else.</li>
              <li>Our use of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Google API Services User Data Policy</a>.</li>
            </ul>
            <p>By using YouTube API Services, we are bound by the <a href="https://www.youtube.com/t/terms" rel="noopener">YouTube Terms of Service</a>, and Google handles information under the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>. Access can be revoked at any time in your Google account at <a href="https://myaccount.google.com/permissions" rel="noopener">myaccount.google.com/permissions</a>.</p>
          </div>
        </section>

        <section id="use">
          <div className="sec-head"><span className="sec-num">06</span><h2>How we use and share information</h2></div>
          <div className="body">
            <p>We use information only for the purposes described above. We do not sell personal information and we do not use it for advertising. We share it only with the providers that run the tools named in this policy, and where the law requires it.</p>
          </div>
        </section>

        <section id="keep">
          <div className="sec-head"><span className="sec-num">07</span><h2>How long we keep it</h2></div>
          <div className="body">
            <p>We keep emails and form answers for as long as we work with you and for as long as we need them for our records, then we delete them. You can ask us to delete yours sooner.</p>
          </div>
        </section>

        <section id="choices">
          <div className="sec-head"><span className="sec-num">08</span><h2>Your choices</h2></div>
          <div className="body">
            <p>You can ask what we hold about you, ask us to correct it, or ask us to delete it, by emailing <a href="mailto:info@curcible.com">info@curcible.com</a>. Depending on where you live, the law may give you further rights, and we will respect them.</p>
          </div>
        </section>

        <section id="children">
          <div className="sec-head"><span className="sec-num">09</span><h2>Children</h2></div>
          <div className="body">
            <p>Our work is for businesses. We do not knowingly collect personal information from children.</p>
          </div>
        </section>

        <section id="changes" style={{ borderBottom: 'none' }}>
          <div className="sec-head"><span className="sec-num">10</span><h2>Changes to this policy</h2></div>
          <div className="body">
            <p>If our practices change, we will update this page and the date at the top.</p>
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}

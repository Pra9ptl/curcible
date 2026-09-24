import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav.jsx';
import './BrandGuidelines.css';

export default function BrandGuidelines() {
  useEffect(() => {
    document.title = 'Curcible — Brand Guidelines';
  }, []);

  return (
    <div className="brand-page">
      <Nav actions={<a className="site-nav__text-link" href="/">Back to curcible.com</a>} />

      <div className="bg-hero">
        <div className="bg-hero__inner">
          <div className="bg-hero__top">
            <img className="bg-hero__logo" src="/assets/curcible-lockup-horizontal-reversed.svg" alt="Curcible" />
            <div className="bg-hero__version">Brand guidelines · v1.0 · Sep 2026</div>
          </div>
          <div className="bg-hero__title">Automation,<br /><span>forged.</span></div>
          <div className="bg-hero__sub">How Curcible looks and sounds — on the company site, in sales material, and across the products we make, starting with OpsCore.</div>
          <div className="bg-hero__nav">
            <a href="#b01">01 Essence</a>
            <a href="#b02">02 Logo</a>
            <a href="#b03">03 Colour</a>
            <a href="#b04">04 Type</a>
            <a href="#b05">05 Shape</a>
            <a href="#b06">06 Components</a>
            <a href="#b07">07 Voice</a>
            <a href="#b08">08 Products</a>
            <a href="#b09">09 Do / Don't</a>
          </div>
        </div>
      </div>

      <div className="bg-wrap">

        {/* 01 ESSENCE */}
        <div id="b01" className="bg-section">
          <div className="bg-label">01 · Essence</div>
          <div className="bg-heading">A crucible turns raw material into something that holds.</div>
          <div className="bg-desc">Curcible takes the messy, manual operations of small service businesses and forges them into automation their owners can trust. The name, the mark and the tagline all come from that one idea.</div>
          <div className="bg-two-col">
            <div className="bg-card">
              <div className="bg-card__label">Evidence over claims</div>
              <div className="bg-card__text">Every number comes from the customer's own data and can be traced to the rows behind it.</div>
            </div>
            <div className="bg-card">
              <div className="bg-card__label">Calm authority</div>
              <div className="bg-card__text">We sound like a trusted consultant. No hype, no alarms, no exclamation marks.</div>
            </div>
            <div className="bg-card">
              <div className="bg-card__label">The owner stays in control</div>
              <div className="bg-card__text">Our products earn autonomy step by step. Stopping them is always one tap away, and we say so.</div>
            </div>
          </div>
        </div>

        {/* 02 LOGO */}
        <div id="b02" className="bg-section">
          <div className="bg-label">02 · Logo</div>
          <div className="bg-heading">The mark, the wordmark, the drop.</div>
          <div className="bg-desc">The mark is a crucible with a single plum drop — the finished product leaving the vessel. The drop is the only colour in the logo and it is always plum, on every background.</div>

          <div className="bg-logo-grid bg-logo-grid--wide">
            <div className="bg-logo-tile bg-logo-tile--paper">
              <img src="/assets/curcible-lockup-horizontal-ink.svg" alt="Curcible horizontal lockup" />
              <div className="bg-logo-tile__cap">Horizontal lockup · primary</div>
            </div>
            <div className="bg-logo-tile bg-logo-tile--ink">
              <img src="/assets/curcible-lockup-horizontal-reversed.svg" alt="Curcible horizontal lockup reversed" />
              <div className="bg-logo-tile__cap">Horizontal lockup · reversed</div>
            </div>
          </div>

          <div className="bg-logo-grid bg-logo-grid--narrow">
            <div className="bg-mark-tile bg-mark-tile--paper">
              <img src="/assets/curcible-lockup-stacked-ink.svg" alt="Curcible stacked lockup" style={{ width: '100%', maxWidth: 200 }} />
              <div className="bg-logo-tile__cap">Stacked · square spaces</div>
            </div>
            <div className="bg-mark-tile bg-mark-tile--ink">
              <img src="/assets/curcible-lockup-stacked-reversed.svg" alt="Curcible stacked lockup reversed" style={{ width: '100%', maxWidth: 200 }} />
              <div className="bg-logo-tile__cap" style={{ color: 'var(--color-mauve)' }}>Stacked · reversed</div>
            </div>
            <div className="bg-mark-tile bg-mark-tile--parchment">
              <img src="/assets/curcible-mark-ink.svg" alt="Curcible mark" style={{ width: 120 }} />
              <div className="bg-logo-tile__cap" style={{ color: 'var(--color-muted)' }}>Mark only</div>
            </div>
            <div className="bg-mark-tile bg-mark-tile--plum">
              <img src="/assets/curcible-mark-reversed.svg" alt="Curcible mark reversed" style={{ width: 120 }} />
              <div className="bg-logo-tile__cap" style={{ color: 'var(--color-highlight)' }}>Mark on deep plum</div>
            </div>
          </div>

          <div className="bg-two-col">
            <div className="bg-card">
              <div className="bg-subhead">App icon and favicon</div>
              <div className="bg-icon-row">
                <img className="appicon" src="/assets/curcible-appicon-ink.svg" alt="App icon ink" />
                <img className="appicon appicon--paper" src="/assets/curcible-appicon-paper.svg" alt="App icon paper" />
                <div className="bg-favicon-group">
                  <img src="/assets/curcible-favicon-ink.svg" alt="Favicon" style={{ width: 32 }} />
                  <img src="/assets/curcible-favicon-reversed.svg" alt="Favicon reversed" style={{ width: 32 }} />
                  <img src="/assets/curcible-favicon-ink.svg" alt="Favicon 16" style={{ width: 16 }} />
                </div>
              </div>
              <div className="bg-note">Icons use the mark alone on an ink or paper tile. Never add the wordmark inside an icon.</div>
            </div>
            <div className="bg-card">
              <div className="bg-subhead">Clear space and size</div>
              <div className="bg-clearspace">
                <div className="bg-clearspace__frame"><img src="/assets/curcible-mark-ink.svg" alt="" /></div>
                <div className="bg-clearspace__list">
                  <div>Clear space = width of the drop × 2, on all sides.</div>
                  <div>Horizontal lockup: min 120px / 30mm wide.</div>
                  <div>Mark alone: min 20px / 6mm.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 03 COLOUR */}
        <div id="b03" className="bg-section">
          <div className="bg-label">03 · Colour</div>
          <div className="bg-heading">Ink, paper and one plum.</div>
          <div className="bg-desc">Warm neutrals with a single accent, taken straight from the drop in the mark. Plum marks the one action or the one number that matters. If two things are plum, one of them is wrong.</div>

          <div className="bg-ratio-bar">
            <div style={{ flex: 55, background: 'var(--color-paper)' }} />
            <div style={{ flex: 20, background: 'var(--color-parchment)' }} />
            <div style={{ flex: 17, background: 'var(--color-ink)' }} />
            <div style={{ flex: 8, background: 'var(--color-plum)' }} />
          </div>
          <div className="bg-ratio-labels">
            <div style={{ flex: 55 }}>Paper 55%</div>
            <div style={{ flex: 20 }}>Parchment 20%</div>
            <div style={{ flex: 17 }}>Ink 17%</div>
            <div style={{ flex: 8 }}>Plum 8%</div>
          </div>

          <div className="bg-swatch-grid">
            <div className="bg-swatch">
              <div className="bg-swatch__fill" style={{ background: 'var(--color-ink)' }} />
              <div className="bg-swatch__body">
                <div className="bg-swatch__name">Ink</div>
                <div className="bg-swatch__meta">#1C1618<br />Mark, headlines, dark fields</div>
              </div>
            </div>
            <div className="bg-swatch">
              <div className="bg-swatch__fill" style={{ background: 'var(--color-paper)', borderBottom: '1px solid var(--color-border)' }} />
              <div className="bg-swatch__body">
                <div className="bg-swatch__name">Paper</div>
                <div className="bg-swatch__meta">#F9F7F8<br />Page background</div>
              </div>
            </div>
            <div className="bg-swatch">
              <div className="bg-swatch__fill" style={{ background: 'var(--color-parchment)' }} />
              <div className="bg-swatch__body">
                <div className="bg-swatch__name">Parchment</div>
                <div className="bg-swatch__meta">#F2EEF0<br />Callouts, secondary panels</div>
              </div>
            </div>
            <div className="bg-swatch">
              <div className="bg-swatch__fill" style={{ background: 'var(--color-plum)' }} />
              <div className="bg-swatch__body">
                <div className="bg-swatch__name">Plum</div>
                <div className="bg-swatch__meta">#6A4858<br />The drop · primary action</div>
              </div>
            </div>
          </div>

          <div className="bg-tint-grid">
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-plum-deep)' }} /><div className="bg-tint__label">Deep plum<br />#4A3140</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-plum-mid)' }} /><div className="bg-tint__label">Plum mid<br />#7D5569</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-mauve)' }} /><div className="bg-tint__label">Mauve<br />#B79AA5</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-highlight)' }} /><div className="bg-tint__label">Highlight<br />#EFE7EB</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-ink-soft)' }} /><div className="bg-tint__label">Ink soft<br />#36262C</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-muted)' }} /><div className="bg-tint__label">Muted<br />#847278</div></div>
            <div className="bg-tint"><div className="bg-tint__swatch" style={{ background: 'var(--color-line)' }} /><div className="bg-tint__label">Line<br />#DCD4D7</div></div>
          </div>
        </div>

        {/* 04 TYPE */}
        <div id="b04" className="bg-section">
          <div className="bg-label">04 · Typography</div>
          <div className="bg-heading" style={{ marginBottom: 34 }}>A warm serif, a clear sans, a quiet mono.</div>
          <div className="bg-type-grid">
            <div className="bg-type-card">
              <div className="bg-type-card__glyph" style={{ fontFamily: 'var(--font-display)' }}>Aa</div>
              <div className="bg-type-card__name">Young Serif</div>
              <div className="bg-type-card__desc">Headlines, hero numbers, product wordmarks. Chunky, soft-cornered, one weight only.</div>
            </div>
            <div className="bg-type-card">
              <div className="bg-type-card__glyph" style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>Aa</div>
              <div className="bg-type-card__name">Figtree</div>
              <div className="bg-type-card__desc">Body copy and interface. 400 for reading, 500–600 for emphasis and buttons.</div>
            </div>
            <div className="bg-type-card">
              <div className="bg-type-card__glyph" style={{ fontFamily: 'var(--font-mono)' }}>Aa</div>
              <div className="bg-type-card__name">Red Hat Mono</div>
              <div className="bg-type-card__desc">Labels, data, provenance. Uppercase with wide tracking for labels.</div>
            </div>
          </div>

          <div className="bg-specimen">
            <div className="bg-specimen__row">
              <div className="bg-specimen__tag">Display · 96</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,7vw,96px)', lineHeight: 1, letterSpacing: '-0.02em' }}>Automation, forged.</div>
            </div>
            <div className="bg-specimen__row">
              <div className="bg-specimen__tag">H1 · 42</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, lineHeight: 1.1, letterSpacing: '-0.01em' }}>Software that earns its keep</div>
            </div>
            <div className="bg-specimen__row">
              <div className="bg-specimen__tag">H2 · 26</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.2 }}>When your leads arrive, and when you reply</div>
            </div>
            <div className="bg-specimen__row">
              <div className="bg-specimen__tag">Body · 16 / 400</div>
              <div style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--color-ink-soft)' }}>It sends nothing to anyone until you switch that on yourself.</div>
            </div>
            <div className="bg-specimen__row">
              <div className="bg-specimen__tag">Label · 10 mono</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-muted)' }}>Revenue recovered</div>
            </div>
          </div>
        </div>

        {/* 05 SHAPE */}
        <div id="b05" className="bg-section">
          <div className="bg-label">05 · Shape and depth</div>
          <div className="bg-heading">Soft corners, flat surfaces.</div>
          <div className="bg-desc">The curves echo the rounded body of the crucible. Radius grows with surface size, and every action is a pill. Depth comes from tone and hairlines — one soft shadow for the outermost frame only.</div>
          <div className="bg-shape-grid">
            <div className="bg-shape-item"><div className="bg-shape-item__swatch" style={{ borderRadius: 'var(--radius-xs)' }} /><div className="bg-shape-item__label">4px<br />Inline highlight</div></div>
            <div className="bg-shape-item"><div className="bg-shape-item__swatch" style={{ borderRadius: 'var(--radius-sm)' }} /><div className="bg-shape-item__label">10px<br />Small panels</div></div>
            <div className="bg-shape-item"><div className="bg-shape-item__swatch" style={{ borderRadius: 'var(--radius-md)' }} /><div className="bg-shape-item__label">12–14px<br />Cards, tables</div></div>
            <div className="bg-shape-item"><div className="bg-shape-item__swatch" style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-frame)' }} /><div className="bg-shape-item__label">18px + shadow<br />Frames, hero tiles</div></div>
            <div className="bg-shape-item">
              <div className="bg-shape-pill-wrap"><div className="bg-shape-pill" /></div>
              <div className="bg-shape-item__label">999px<br />Buttons, chips</div>
            </div>
          </div>
        </div>

        {/* 06 COMPONENTS */}
        <div id="b06" className="bg-section">
          <div className="bg-label">06 · Core components</div>
          <div className="bg-heading" style={{ marginBottom: 34 }}>Shared across every surface.</div>
          <div className="bg-components-grid">
            <div className="bg-card">
              <div className="bg-subhead">Buttons</div>
              <div className="bg-comp-buttons">
                <div className="bg-comp-btn-primary">Book a call</div>
                <div className="bg-comp-btn-secondary">See OpsCore</div>
                <div className="bg-comp-btn-tertiary">Read more</div>
              </div>
              <div className="bg-note" style={{ marginTop: 0 }}>One plum button per view. Secondary is outlined ink. Tertiary is text only.</div>
            </div>
            <div className="bg-card">
              <div className="bg-subhead">Chips</div>
              <div className="bg-comp-chips">
                <div className="bg-chip bg-chip--ink">All products</div>
                <div className="bg-chip bg-chip--outline">Field services</div>
                <div className="bg-chip bg-chip--highlight">New</div>
              </div>
              <div className="bg-note" style={{ marginTop: 0 }}>Filters and status. Always mono, always pill-shaped, selected state in ink.</div>
            </div>
            <div className="bg-hero-figure">
              <div className="bg-hero-figure__label">Hero figure</div>
              <div className="bg-hero-figure__num">$4,800</div>
              <div className="bg-hero-figure__sub">per month, from the customer's own data</div>
              <div className="bg-hero-figure__note">Only one inverted tile per screen. Always paired with its working.</div>
            </div>
            <div className="bg-card">
              <div className="bg-subhead">Callout</div>
              <div className="bg-callout">41% of your leads arrive after 6pm. Your median reply to those is <strong style={{ fontWeight: 600 }}>14 hours</strong>.</div>
              <div className="bg-note" style={{ marginTop: 0 }}>One finding, one sentence, bold on the number.</div>
            </div>
          </div>
        </div>

        {/* 07 VOICE */}
        <div id="b07" className="bg-section">
          <div className="bg-label">07 · Voice</div>
          <div className="bg-heading">Plain, specific, second person.</div>
          <div className="bg-desc">Write like a consultant reading owners their own ledger. Short sentences, real numbers, no AI jargon. The company speaks as &ldquo;we&rdquo;; the customer is always &ldquo;you&rdquo;.</div>
          <div className="bg-voice-table">
            <div className="bg-voice-row bg-voice-row--head"><div>We write</div><div>Not</div></div>
            <div className="bg-voice-row"><div>You lost $4,800 last month. OpsCore is $697.</div><div className="not">Unlock massive ROI with AI-powered growth!</div></div>
            <div className="bg-voice-row"><div>We build automation for service businesses.</div><div className="not">We're revolutionising the future of work.</div></div>
            <div className="bg-voice-row"><div>It sends nothing until you switch that on yourself.</div><div className="not">Our autonomous agents handle everything for you.</div></div>
            <div className="bg-voice-row"><div>Priced off your 14 comparable jobs.</div><div className="not">Our proprietary pricing algorithm.</div></div>
          </div>
        </div>

        {/* 08 PRODUCTS */}
        <div id="b08" className="bg-section">
          <div className="bg-label">08 · Product brands</div>
          <div className="bg-heading">Products carry their own name, and ours.</div>
          <div className="bg-desc">Curcible products are endorsed brands. Each has a Young Serif wordmark and no mark of its own. The Curcible mark appears as the endorsement, and every product shares this system unchanged.</div>
          <div className="bg-product-grid">
            <div className="bg-product-tile bg-product-tile--ink">
              <div className="bg-product-tile__name">OpsCore</div>
              <div className="bg-product-tile__endorse"><img src="/assets/curcible-mark-reversed.svg" alt="" /><span>by Curcible</span></div>
            </div>
            <div className="bg-product-tile bg-product-tile--paper">
              <div className="bg-product-tile__name">OpsCore</div>
              <div className="bg-product-tile__endorse"><img src="/assets/curcible-mark-ink.svg" alt="" /><span>by Curcible</span></div>
            </div>
          </div>
          <div className="bg-rule-grid">
            <div className="bg-rule-card"><strong style={{ fontWeight: 500 }}>Inside the product</strong> — product wordmark only; the endorsement lives in the footer and login.</div>
            <div className="bg-rule-card"><strong style={{ fontWeight: 500 }}>Sales and audits</strong> — product wordmark leads, &ldquo;by Curcible&rdquo; below.</div>
            <div className="bg-rule-card"><strong style={{ fontWeight: 500 }}>Company site</strong> — Curcible lockup leads; products are listed by name.</div>
            <div className="bg-rule-card"><strong style={{ fontWeight: 500 }}>Numbers</strong> — whole dollars, en-dash ranges ($385–430), plain time units (18 min).</div>
          </div>
        </div>

        {/* 09 DO / DON'T */}
        <div id="b09" className="bg-section">
          <div className="bg-label">09 · Do and don't</div>
          <div className="bg-heading" style={{ marginBottom: 34 }}>The short list.</div>
          <div className="bg-dodont-grid">
            <div className="bg-dodont-card bg-dodont-card--do">
              <div className="bg-dodont-badge bg-dodont-badge--do">Do</div>
              <div className="bg-dodont-list">
                <div>Use the supplied logo files; keep the drop plum on every background.</div>
                <div>Lead with one number the customer cares about, and show its working.</div>
                <div>Keep plum for the single most important action.</div>
                <div>Round every surface; make every action a pill.</div>
                <div>Give the serif room to breathe on generous paper.</div>
              </div>
            </div>
            <div className="bg-dodont-card bg-dodont-card--dont">
              <div className="bg-dodont-badge bg-dodont-badge--dont">Don't</div>
              <div className="bg-dodont-list">
                <div>Recolour, stretch, outline or rotate the mark.</div>
                <div>Give a product its own symbol or accent colour.</div>
                <div>Use red, alarms or gradients to create urgency.</div>
                <div>Bold the serif or set it below 20px.</div>
                <div>Mix square and rounded corners on one surface.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-footer">
          <img src="/assets/curcible-lockup-horizontal-ink.svg" alt="Curcible" />
          <div className="bg-footer__note">Brand guidelines v1.0 · <Link to="/">Back to site</Link></div>
        </div>
      </div>
    </div>
  );
}

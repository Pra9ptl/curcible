// Everything here except the 3D: menu, nav state, scroll reveals, websites showroom, Curcible Sites demo.
(() => {
  const $ = (s) => document.querySelector(s), root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');


  const menu = $('.menu');
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  const behind = $('#behind');
  const onScroll = () => {
    root.classList.toggle('past', behind.getBoundingClientRect().top < 70);
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  // Content below the 3D film settles in as it scrolls into view; items in a row follow each other.
  if (!calm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    document.querySelectorAll('.head, .rack li, .how .me, .how h3, .steps li, .stage, .info, .flow li, .lab, .contact .hi, .contact li, .cal').forEach((el) => {
      const i = el.parentElement.matches('.rack, .steps, .flow, .contact ul') ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty('--d', `${i * 90}ms`); el.classList.add('rv'); io.observe(el);
    });
  }


  // Websites showroom: pick a concept, turn it round to see the back.
  const SITES = [["stillvik", "Stillvik", "three fjord cabins", ["Date enquiries answered", "Nights held on the calendar", "Boat times sent before arrival"], ["#232B40", "#F6ECE6", "#F6ECE6", "#232B40", "#FFA071", "#232B40", "#232B40"]], ["ridgeway", "Ridgeway Roofing", "local roofer", ["Leak photos answered at night", "A roofer booked for the same evening", "The quote sent the next morning"], ["#0B1426", "#F7F8DC", "#F7F8DC", "#0B1426", "#F0A24A", "#0B1426", "#0B1426"]], ["quillon", "Quillon Homes", "estate agent", ["Viewing requests answered", "Viewings held on the calendar", "New homes sent when they list"], ["#171717", "#F2EFE9", "#F2EFE9", "#171717", "#D9632A", "#171717", "#D9632A"]], ["moth", "Moth", "design studio", ["Shop enquiries answered", "A first call booked", "Drafts sent for approval"], ["#081247", "#DFE6FF", "#DFE6FF", "#081247", "#2A63FF", "#FFFFFF", "#2A63FF"]], ["fennec", "Fennec Tea Bar", "tea bar", ["Cup orders taken on WhatsApp", "Each order read back", "A message when it is ready"], ["#1A1410", "#F4ECE4", "#F4ECE4", "#1A1410", "#E8742A", "#1A1410", "#1A1410"]], ["saltwake", "Saltwake", "harbour tavern", ["Table requests answered", "Tables held for the evening", "Menu questions answered"], ["#16130E", "#F1ECDD", "#F1ECDD", "#16130E", "#7C2D12", "#F1ECDD", "#7C2D12"]], ["haywell", "Haywell", "allergy clinic", ["Appointment questions answered", "Visits held on the calendar", "A reminder before the skin test"], ["#2B1538", "#F7F4FC", "#F7F4FC", "#2B1538", "#6A3F92", "#F7F4FC", "#6A3F92"]], ["melli", "Melli", "honey brand", ["Jar orders taken", "Each order read back and confirmed", "A note when the next harvest is in"], ["#0D0B1A", "#E7E3FB", "#E7E3FB", "#0D0B1A", "#5B3BD1", "#E7E3FB", "#5B3BD1"]], ["vell", "Maison Vell", "fashion store", ["Size questions answered", "Pieces held for a fitting", "A note when the order ships"], ["#16191F", "#F6F9FC", "#F6F9FC", "#16191F", "#5B626C", "#F6F9FC", "#737B86"]], ["pellharrow", "Pell & Harrow", "family-firm accountants", ["First-hour requests answered", "Hours booked from the calendar", "Deadline reminders sent once"], ["#191919", "#F4F3F3", "#F4F3F3", "#191919", "#5A52B0", "#F4F3F3", "#5A52B0"]]];
  const stage = $('#stage'), turn = $('#turn'), shot = $('#shot');
  // Recorded scroll-throughs: light WebM with an MP4 fallback, loaded only when on screen, never played under reduced motion.
  // AV1 WebM first, H.264 MP4 if the browser lacks AV1 or fails to decode it.
  const AV1 = 'video/webm; codecs="av01.0.05M.08"';
  const vid = (el, n) => { el.removeAttribute("src"); el.replaceChildren(...[['webm', AV1], ['mp4', 'video/mp4']].map(([x, t]) => Object.assign(document.createElement('source'), { src: `/assets/v/${n}.${x}`, type: t }))); el.load(); };
  const rescue = (el) => el.addEventListener('error', () => { const s = el.currentSrc; if (s.endsWith('.webm')) { el.src = s.replace(/\.webm$/, '.mp4'); el.play().catch(() => {}); } }, true);
  rescue(shot);
  const watch = (el, cb) => new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin: '120px' }).observe(el);
  const run = (v, on) => { if (on && !calm) v.play().catch(() => {}); else v.pause(); };
  let showLive = false;
  const playShot = () => run(shot, showLive && !stage.classList.contains('turned'));
  watch(stage, (v) => { showLive = v; playShot(); });
  const list = (el, jobs) => { el.replaceChildren(...jobs.map((x) => Object.assign(document.createElement('li'), { textContent: x }))); };
  const flip = (on) => { stage.classList.toggle('turned', on); turn.setAttribute('aria-pressed', on); turn.setAttribute('aria-label', on ? 'Show the front of the page' : 'Turn it round to see what runs behind it'); playShot(); };
  const tint = (v) => ['bk', 'bk-ink', 't1', 't1i', 't2', 't2i', 'lamp'].forEach((k, i) => stage.style.setProperty(`--${k}`, v[i]));
  turn.addEventListener('click', () => flip(!stage.classList.contains('turned')));
  document.querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => {
    const [n, name, what, jobs, pal] = SITES[+b.dataset.i];
    document.querySelectorAll('.pick').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    shot.poster = `/assets/${n}.webp`; shot.setAttribute('aria-label', `${name} page, scrolling from the top to the footer`); vid(shot, n);
    $('#url').textContent = `${n}.example`; $('#who').textContent = name; $('#what').textContent = what; $('#bkName').textContent = name;
    list($('#bkJobs'), jobs); flip(false);
    tint(pal);
    if (stage.getBoundingClientRect().top < 70) stage.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  }));
  if (calm) document.querySelector('.card').style.transition = 'none';

  const NAME = Object.fromEntries(SITES.map(([n, name]) => [n, name]));
  // What each site's opening, middle and closing section shows; a site is offered for a row only if it has a clip for it.
  const LOOK = {
    top: {
      stillvik: 'a large light title over a drawn purple fjord with a glowing cabin', ridgeway: 'a centred title over a farmhouse at dusk with a morning and night toggle',
      quillon: 'a centred title over a curved strip of room photos', moth: 'a poster-scale wordmark behind a portrait on electric blue',
      fennec: 'a 3D red panda beside a handwritten-style title', saltwake: 'an engraved-style title beside a drawn sailing ship',
      haywell: 'a centred serif title over a floating blossom tree', melli: 'a heavy black title over a bee on a purple flower',
      vell: 'a runway look beside a column of products', pellharrow: 'a serif title beside a drawn building with three question tabs',
    },
    mid: {
      stillvik: 'cabin cards beside a misty photo', quillon: 'three dark cards with lit icons, one per hour of the day',
      moth: 'a list of names on a navy panel beside a large rope photo', saltwake: 'a dark menu list beside one large photo',
      haywell: 'one large statement over a blossom close-up', melli: 'a numbered story that follows the bee from flower to flower',
      pellharrow: 'dark floor-by-floor cards from ground floor to attic',
    },
    end: {
      stillvik: 'a rounded photo card asking for dates above a three-column footer', ridgeway: 'a dark closing box over a giant faded wordmark',
      quillon: 'a dark closing box above a large wordmark', fennec: 'a dark photo panel for ordering ahead over a pale footer',
      saltwake: 'house-rule cards over a dark footer with a large wordmark', melli: 'a dark closing box over a faded wordmark',
      vell: 'a snowy mountain photo behind the footer and a large wordmark',
    },
  };
  const lab = $('#lab'), said = $('#said'), parts = { top: $('.part.top'), mid: $('.part.mid'), end: $('.part.end') };
  // Each row offers three different sites, drawn at random on every visit, each shown by that row's own section.
  const draw = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 3); };
  lab.querySelectorAll('fieldset').forEach((f) => {
    const k = f.querySelector('input').name;
    f.querySelectorAll('label').forEach((l) => l.remove());
    draw(Object.keys(LOOK[k])).forEach((n, i) => {
      const l = document.createElement('label');
      l.innerHTML = `<input type="radio" name="${k}" value="${n}"${i ? '' : ' checked'}><img src="/assets/${n}-${k}.webp" alt="" width="512" height="320"><span></span>`;
      l.lastChild.textContent = NAME[n];
      f.append(l);
    });
  });
  const pick = () => Object.fromEntries(new FormData(lab));
  const show = () => {
    const c = pick();
    for (const k in parts) {
      parts[k].style.backgroundImage = `url(/assets/${c[k]}-${k}.webp)`;
    }
    said.textContent = `Top from ${NAME[c.top]}, middle from ${NAME[c.mid]}, end from ${NAME[c.end]}. Three finished designs, one page. Curcible Sites then draws them into one look.`;
  };
  lab.addEventListener('change', show);
  lab.addEventListener('submit', (e) => e.preventDefault());
  show();
})();

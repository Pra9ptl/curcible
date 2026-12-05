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
  // Curcible Sites demo: pick a header, a feature and a footer from different designs. The preview sketches them as ONE site:
  // each pick sets its section's layout, the header's design sets colours and type for all three, and photos are tinted to match.
  // A section is offered for a row only if that site has a picture of it.
  const KIND = {
    top: { stillvik: 'center', ridgeway: 'center', quillon: 'center', haywell: 'center', moth: 'poster', melli: 'poster', fennec: 'split', saltwake: 'split', vell: 'split', pellharrow: 'split' },
    mid: { stillvik: 'cards', quillon: 'cards', pellharrow: 'cards', moth: 'list', saltwake: 'list', haywell: 'statement', melli: 'steps' },
    end: { ridgeway: 'box', quillon: 'box', melli: 'box', stillvik: 'photo', fennec: 'photo', vell: 'photo', saltwake: 'rules' },
  };
  const SERIF = ['"Young Serif",Georgia,serif', 400, '100%'];
  const FACE = { stillvik: ['Archivo', 400, '100%'], ridgeway: ['Archivo', 700, '100%'], moth: ['Archivo', 800, '125%'], melli: ['Archivo', 800, '115%'], vell: ['Archivo', 500, '100%'], quillon: SERIF, fennec: SERIF, saltwake: SERIF, haywell: SERIF, pellharrow: SERIF };
  const PAL = Object.fromEntries(SITES.map((s) => [s[0], s[4]]));
  const L = (w) => `<i class="ln" style="width:${w}%"></i>`;
  const pic = (n, k) => `<span class="mi"><img src="/assets/${n}-${k}.webp" alt=""></span>`;
  const nav = '<nav class="mn"><b>Your name</b><i></i><i></i><i></i><u></u></nav>';
  const cols = `<div class="mcol"><div>${L(80)}${L(55)}${L(70)}</div><div>${L(70)}${L(85)}</div><div>${L(60)}${L(75)}</div></div>`;
  const TOP = {
    center: (n) => `${nav}<div class="mh mh-c">${pic(n, 'top')}<h4>Made for the way you work</h4>${L(46)}<u></u></div>`,
    poster: (n) => `${nav}<div class="mh mh-p"><h4>Your name</h4>${pic(n, 'top')}${L(42)}${L(28)}</div>`,
    split: (n) => `${nav}<div class="mh mh-s"><div><h4>Made for the way you work</h4>${L(90)}${L(70)}<u></u></div>${pic(n, 'top')}</div>`,
  };
  const MID = {
    cards: () => `<h5>What you offer</h5><div class="mc">${`<div><s></s>${L(80)}${L(55)}</div>`.repeat(3)}</div>`,
    list: (n) => `<div class="ml"><div><h5>What you offer</h5>${`<p>${L(65)}</p>`.repeat(4)}</div>${pic(n, 'mid')}</div>`,
    statement: (n) => `<h4 class="ms">One clear promise, said plainly.</h4>${pic(n, 'mid')}`,
    steps: (n) => `<div class="mp"><div><h5>How it works</h5>${[1, 2, 3].map((i) => `<p><b>0${i}</b>${L(70)}</p>`).join('')}</div>${pic(n, 'mid')}</div>`,
  };
  const END = {
    box: () => `<div class="mb"><h5>Come and say hello</h5><u></u></div>${cols}<h4 class="mw">Your name</h4>`,
    photo: (n) => `<div class="mpc">${pic(n, 'end')}<h5>Come and say hello</h5><u></u></div>${cols}`,
    rules: () => `<div class="mr">${`<div>${L(75)}${L(50)}</div>`.repeat(3)}</div><div class="mdk"><h4 class="mw">Your name</h4>${cols}</div>`,
  };
  const tag = (t, n) => `<em class="mt">${t} · ${NAME[n]}</em>`;
  const lab = $('#lab'), said = $('#said'), frame = $('#frame');
  // Each row offers three different sites, drawn at random on every visit.
  const draw = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 3); };
  lab.querySelectorAll('fieldset').forEach((f) => {
    const k = f.querySelector('input').name;
    f.querySelectorAll('label').forEach((l) => l.remove());
    draw(Object.keys(KIND[k])).forEach((n, i) => {
      const l = document.createElement('label');
      l.innerHTML = `<input type="radio" name="${k}" value="${n}"${i ? '' : ' checked'}><img src="/assets/${n}-${k}.webp" alt="" width="512" height="320"><span></span>`;
      l.lastChild.textContent = NAME[n];
      f.append(l);
    });
  });
  const pick = () => Object.fromEntries(new FormData(lab));
  const show = () => {
    const c = pick(), p = PAL[c.top], f = FACE[c.top], m = KIND.mid[c.mid], e = KIND.end[c.end];
    frame.innerHTML = `<div class="mini" style="--bg:${p[1]};--ink:${p[0]};--acc:${p[4]};--hf:${f[0]};--hw:${f[1]};--hs:${f[2]}">`
      + `<header class="m1">${TOP[KIND.top[c.top]](c.top)}${tag('Header', c.top)}</header>`
      + `<section class="m2 m2-${m}">${MID[m](c.mid)}${tag('Feature', c.mid)}</section>`
      + `<footer class="m3 m3-${e}">${END[e](c.end)}${tag('Footer', c.end)}</footer></div>`;
    said.textContent = `Header from ${NAME[c.top]}, feature from ${NAME[c.mid]}, footer from ${NAME[c.end]}, drawn as one site: ${NAME[c.top]}'s colours and type carry through all three. A rough sketch of the idea, not the finished page.`;
  };
  lab.addEventListener('change', show);
  lab.addEventListener('submit', (e) => e.preventDefault());
  show();
})();

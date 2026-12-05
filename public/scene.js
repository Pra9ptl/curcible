// Direction sketch. Text works without this file; the 3D is added only once it renders.
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('c');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x), span = (p, a, b) => ease(clamp((p - a) / (b - a)));
const renderer = new T.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.NoToneMapping;
const scene = new T.Scene(), STUDIO = new T.Color(), NIGHT = new T.Color();
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
scene.background = STUDIO.clone(); scene.fog = new T.Fog(STUDIO.clone(), 16, 34);
scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .55;
const cam = new T.PerspectiveCamera(32, 1, .1, 90);
const key = new T.DirectionalLight(0xffffff, 2.1); key.position.set(-5, 9, 8); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 9; key.shadow.bias = -.0004;
Object.assign(key.shadow.camera, { left: -14, right: 14, top: 10, bottom: -8, far: 40 }); scene.add(key);
const floor = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ opacity: .2 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -2.16; floor.receiveShadow = true; scene.add(floor);

const names = ['stillvik', 'ridgeway', 'quillon', 'moth', 'fennec', 'saltwake', 'haywell', 'melli', 'vell', 'pellharrow'];
const loader = new T.TextureLoader();
const tex = Object.fromEntries(await Promise.all(names.map(async (n) => {
  const t = await loader.loadAsync(`/assets/${n}.webp`); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return [n, t];
})));
const W = 6.4, H = 4;
const shellMat = new T.MeshPhysicalMaterial({ color: 0x1b1e24, metalness: .75, roughness: .28, clearcoat: .6 });
const backMat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .42, metalness: .1, clearcoat: .5, clearcoatRoughness: .25 });
const paint = () => { STUDIO.set(css('--studio')); NIGHT.set(css('--night')); backMat.color.set(css('--ink')); };
paint();
const face = (t, w = W - .12, h = H - .12) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t }));
const slab = (n) => {
  const g = new T.Group();
  const s = new T.Mesh(new RoundedBoxGeometry(W, H, .2, 4, .08), shellMat); s.castShadow = true; g.add(s);
  const f = face(tex[n]); f.position.z = .104; g.add(f); g.userData.face = f;
  const b = new T.Mesh(new T.PlaneGeometry(W - .12, H - .12), backMat); b.position.z = -.104; b.rotation.y = Math.PI; b.receiveShadow = true; g.add(b);
  return g;
};

// Recorded scroll-throughs on the slab fronts: the still shows until a clip is playing, and a clip plays only while its slab is on screen.
const clips = [];
const clip = (mesh, n) => {
  let c; const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none' });
  for (const [x, t] of [['webm', 'video/webm; codecs="av01.0.05M.08"'], ['mp4', 'video/mp4']]) v.append(Object.assign(document.createElement('source'), { src: `/assets/v/${n}.${x}`, type: t }));
  v.addEventListener('error', () => { if (v.currentSrc.endsWith('.webm')) { v.src = v.currentSrc.replace(/\.webm$/, '.mp4'); if (c.want) v.play().catch(() => {}); } }, true);
  c = { v, want: false };
  v.addEventListener('playing', () => { const t = new T.VideoTexture(v); t.colorSpace = T.SRGBColorSpace; mesh.material.map = t; mesh.material.needsUpdate = true; }, { once: true });
  clips.push(c); return c;
};
const want = (c, on) => { if (!c || calm || on === c.want) return; c.want = on; if (on) c.v.play().catch(() => {}); else c.v.pause(); };

// The hero slab, with a working back.
const hero = slab('stillvik'); scene.add(hero); const heroClip = clip(hero.userData.face, 'stillvik-m');
const back = new T.Group(); back.rotation.y = Math.PI; back.position.z = -.1; hero.add(back);
const label = (title, sub, dark) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 288; const x = c.getContext('2d');
  x.fillStyle = dark ? '#14161A' : '#FBFCFA'; x.fillRect(0, 0, 512, 288); x.fillStyle = dark ? '#FBFCFA' : '#14161A';
  x.font = '700 64px Archivo, Arial'; x.fillText(title, 40, 130); x.font = '500 38px Archivo, Arial'; x.globalAlpha = .78; x.fillText(sub, 40, 196);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};
await document.fonts.load('700 64px Archivo').catch(() => {});
const lamps = [];
const mod = (title, sub, x, y, dark) => {
  const g = new T.Group(); g.position.set(x, y, .16);
  const b = new T.Mesh(new RoundedBoxGeometry(1.5, .88, .34, 4, .07), new T.MeshPhysicalMaterial({ color: dark ? 0x14161a : 0xfbfcfa, roughness: .35, clearcoat: .6 }));
  b.castShadow = true; g.add(b);
  const f = new T.Mesh(new T.PlaneGeometry(1.36, .765), new T.MeshBasicMaterial({ map: label(title, sub, dark) })); f.position.z = .174; g.add(f);
  const l = new T.Mesh(new T.SphereGeometry(.055, 20, 16), new T.MeshStandardMaterial({ color: 0x333333, emissive: 0x000000 })); l.position.set(.56, .27, .19); g.add(l); lamps.push(l);
  back.add(g); return g;
};
const M = [mod('Call', '6:42 pm, missed', -2.2, 1.05, true), mod('Reply', 'Booking or order?', 0, 1.05), mod('Calendar', 'Thursday, 2 pm', 2.2, 1.05),
  mod('Order', 'Two boxes', -2.2, -1.05, true), mod('Confirm', 'Saturday pickup', 0, -1.05), mod('Reminder', 'Goes on the day', 2.2, -1.05)];
const ends = [[0, 1], [1, 2], [2, 5], [3, 4], [4, 5]];
const cables = ends.map(([a, b]) => {
  const A = M[a].position, B = M[b].position, vert = Math.abs(A.x - B.x) < .1;
  const s = vert ? new T.Vector3(A.x, A.y - .44, .14) : new T.Vector3(A.x + .75, A.y, .14), e = vert ? new T.Vector3(B.x, B.y + .44, .14) : new T.Vector3(B.x - .75, B.y, .14);
  const m = s.clone().lerp(e, .5); m.z = .42; if (!vert) m.y -= .12;
  const curve = new T.QuadraticBezierCurve3(s, m, e);
  const mesh = new T.Mesh(new T.TubeGeometry(curve, 24, .05, 12), new T.MeshPhysicalMaterial({ color: 0x0b0e16, roughness: .45, clearcoat: .4 })); mesh.castShadow = true; back.add(mesh);
  const dot = new T.Mesh(new T.SphereGeometry(.1, 20, 16), new T.MeshBasicMaterial({ color: 0xffffff })); dot.visible = false; back.add(dot);
  return { curve, dot };
});
// The physical switch
const swBase = new T.Mesh(new RoundedBoxGeometry(1.5, .62, .24, 5, .1), new T.MeshPhysicalMaterial({ color: 0x0b0e16, roughness: .4, clearcoat: .6 }));
swBase.position.set(0, 0, .14); swBase.castShadow = true; back.add(swBase);
const groove = new T.Mesh(new T.CapsuleGeometry(.2, .72, 8, 24), new T.MeshStandardMaterial({ color: 0x66737a, emissive: 0x66737a, emissiveIntensity: .55, roughness: .5 }));
groove.rotation.z = Math.PI / 2; groove.scale.z = .25; groove.position.set(0, 0, .26); back.add(groove);
const knob = new T.Mesh(new T.CylinderGeometry(.22, .24, .26, 48), new T.MeshPhysicalMaterial({ color: 0xfbfcfa, roughness: .22, clearcoat: 1 }));
knob.rotation.x = Math.PI / 2; knob.position.set(-.38, 0, .38); knob.castShadow = true; back.add(knob);

// The other nine, and the fused one.
const row = names.slice(1, 10).map((n, i) => { const s = slab(n); s.visible = false; scene.add(s); s.userData.i = i; s.userData.clip = clip(s.userData.face, `${n}-m`); return s; });
// The fused page: top, middle and end, each a short loop cut from its site's recording (as in the Prompt Fusion demo).
const strips = [['quillon', 1 - .46, 1], ['saltwake', .24, .54], ['melli', 0, .24]].map(([n, v0, v1], i) => {
  const w = W - .12, h = (H - .12) * (v1 - v0), geo = new T.PlaneGeometry(w, h), uv = geo.attributes.uv;
  for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) ? v1 : v0);
  const g = new T.Group(), b = new T.Mesh(new RoundedBoxGeometry(W, h, .2, 4, .04), shellMat); b.castShadow = true;
  const f = new T.Mesh(geo, new T.MeshBasicMaterial({ map: tex[n] })); f.position.z = .104; g.add(b, f); g.visible = false; scene.add(g);
  return { g, y: (H - .12) * ((v0 + v1) / 2 - .5), i, c: clip(f, `${n}-${['top', 'mid', 'end'][i]}`) };
});

const film = document.querySelector('.beats'), beats = [...document.querySelectorAll('.beats section')], ins = beats.map((s) => s.firstElementChild);

// Gallery: the ten pages (the hero slab is the first) glide forward one at a time; click or tap one to bring it to the front.
// The nearest few play their recordings. Hovering a page stops the gliding; reduced motion never glides.
const slabs = [hero, ...row], N = slabs.length;
let sel = 0, gal = 0, hover = false, holdUntil = performance.now() + 4500, gOut = 0, gFuse = 0;
const bring = (k, rest = 8000) => { sel = Math.round(sel + ((k - sel) % N + N * 1.5) % N - N / 2); holdUntil = performance.now() + rest; };
const ray = new T.Raycaster(), ndc = new T.Vector2();
const hit = (e) => {
  if (gOut < .9 || gFuse > .05) return -1;
  ndc.set(e.clientX / VW * 2 - 1, 1 - e.clientY / VH * 2); ray.setFromCamera(ndc, cam);
  let o = ray.intersectObjects(slabs, true)[0]?.object; while (o && !slabs.includes(o)) o = o.parent; return o ? slabs.indexOf(o) : -1;
};
canvas.addEventListener('click', (e) => { const k = hit(e); if (k >= 0) bring(k); });
canvas.addEventListener('pointermove', (e) => { hover = e.pointerType === 'mouse' && hit(e) >= 0; canvas.style.cursor = hover ? 'pointer' : ''; });
canvas.addEventListener('pointerleave', () => { hover = false; canvas.style.cursor = ''; });
const slot = (k) => { const d = ((k - gal) % N + N * 1.5) % N - N / 2, a = Math.abs(d); return { d, a, x: d * (narrow ? 3.4 : 3.9), z: -2.2 - a * 1.35, r: -Math.sign(d) * Math.min(1, a) * .5, s: mix(1, .9, Math.min(1, a / 5)) }; };

let VW = 1, VH = 1, narrow = false, target = 0, p = 0, mx = 0, my = 0, time = 0, last = 0, on = 0;
const size = () => { VW = innerWidth; VH = innerHeight; narrow = VW < 821; renderer.setSize(VW, VH, false); cam.aspect = VW / VH; cam.updateProjectionMatrix(); };
const read = () => {
  const mid = scrollY + VH / 2; let i = 0;
  beats.forEach((s, k) => { if (s.offsetTop <= mid) i = k; });
  const s = beats[i], f = clamp((mid - s.offsetTop) / s.offsetHeight);
  target = Math.max(0, i + f - (i === beats.length - 1 ? .15 : .33));
  const end = film.getBoundingClientRect().bottom < VH * .25;
  ins.forEach((el, k) => el.classList.toggle('on', k === i && !end));

};
addEventListener('resize', () => { size(); read(); }); addEventListener('scroll', read, { passive: true });
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { mx = e.clientX / VW - .5; my = e.clientY / VH - .5; }, { passive: true });

const look = new T.Vector3();
const place = () => {
  const turn = span(p, .25, 1.15), near = span(p, 1.2, 1.9), sws = span(p, 2.55, 3), out = span(p, 3.6, 4.15), fuse = span(p, 4.4, 4.95);
  gOut = out; gFuse = fuse;
  const side = narrow ? 0 : mix(mix(2.85, -2.8, turn), mix(2.75, -2.75, sws), near) * (1 - out);
  hero.position.set(side, narrow ? mix(-.1, .0, out) : 0, 0);
  hero.position.y += Math.sin(time * .8) * .04 + .12;
  hero.rotation.y = mix(-.52, Math.PI + .42, turn) + mix(0, -.18 - .3 * sws, near) + mx * .16 * (1 - out);
  hero.rotation.y = mix(hero.rotation.y, Math.PI * 2, out);
  hero.rotation.x = my * .06;
  hero.position.z = mix(0, -2.2, out);
  const h0 = slot(0); hero.position.x += out * h0.x; hero.position.z = mix(0, h0.z, out); hero.rotation.y += out * h0.r; hero.scale.setScalar(mix(1, h0.s, out));
  const dz = narrow ? mix(mix(27, 28, near), 31, out) : mix(mix(14.6, 13.6, near), 18.5, out);
  cam.position.set(mx * .5, mix(mix(1.1, .3, near), 2.2, out) + (narrow ? 1.8 : 0), dz);
  scene.fog.near = dz + 3; scene.fog.far = dz + 19;
  look.set(0, (narrow ? 2.1 : .05) + (narrow ? 0 : 1.4 * out), 0); cam.lookAt(look);

  // Running work: nothing moves past the first reply until the switch is on.
  const isOn = p > 3.15, run = p > 1.5 && p < 4;
  on = mix(on, isOn ? 1 : 0, .16);
  knob.position.x = mix(-.38, .38, on); groove.material.color.set(on > .5 ? 0x18b66a : 0x66737a); groove.material.emissive.copy(groove.material.color);
  cables.forEach(({ curve, dot }, k) => {
    const chain = k < 3 ? k : k - 3, ph = (time * .55 - chain * .62) % 2.4, q = ph < 0 ? ph + 2.4 : ph;
    dot.visible = run && on > .5 && q < .62; if (dot.visible) dot.position.copy(curve.getPoint(q / .62)).setZ(curve.getPoint(q / .62).z + .04);
  });
  lamps.forEach((l, k) => { const lit = k === 0 || k === 3 ? 0xffc857 : on > .5 ? 0x3df59a : 0x202636; l.material.emissive.set(lit); l.material.color.set(lit); });

  const mood = span(p, 1.3, 1.9) * (1 - span(p, 3.55, 4));
  scene.background.lerpColors(STUDIO, NIGHT, mood); scene.fog.color.copy(scene.background);
  floor.material.opacity = mix(.2, .5, mood); scene.environmentIntensity = mix(.55, .4, mood); key.intensity = mix(2.1, 1.7, mood);
  document.documentElement.classList.toggle('night', mood > .5);

  row.forEach((s) => {
    const i = s.userData.i, o = slot(i + 1), side = Math.sign(o.d) || 1;
    s.visible = out > .01;
    s.position.set(mix(side * 22, o.x, out) + (p - 4) * .35 * -side, .12 + Math.sin(time * .7 + i) * .05, mix(-12, o.z, out) - fuse * 9);
    s.rotation.y = mix(-side * 1.6, o.r, out);
    s.scale.setScalar(o.s * (fuse > .98 ? .001 : 1));
  });
  hero.visible = fuse < .98; if (fuse > 0) hero.position.z -= fuse * 14;
  strips.forEach(({ g, y, i }) => {
    const q = span(p, 4.42 + i * .1, 4.82 + i * .1); g.visible = q > 0;
    const sx = [-11, 11, -11][i];
    g.position.set(mix(sx, narrow ? 0 : 2.75, q), y + .12 + mix([3, 0, -1][i], 0, q), mix(4, 0, q)); g.rotation.y = mix([1.3, -1.3, 1.3][i], narrow ? 0 : -.34, q);
  });
  const reach = narrow ? 1.2 : 3.2; // play only the slabs near the middle
  want(heroClip, hero.visible && (out < .5 || h0.a < reach)); row.forEach((s) => want(s.userData.clip, s.visible && slot(s.userData.i + 1).a < reach)); strips.forEach(({ g, c }) => want(c, g.visible));
  if (fuse > 0 && !narrow) { cam.position.z = mix(18.5, 14.4, fuse); cam.position.y = mix(2.2, .9, fuse); look.y = mix(1.45, .05, fuse); cam.lookAt(look); }
};
const tick = (now) => {
  requestAnimationFrame(tick); if (document.hidden || film.getBoundingClientRect().bottom < 0) { clips.forEach((c) => want(c, false)); return; }
  const dt = Math.min(.05, (now - last) / 1000); last = now; if (!calm) time += dt; p += (target - p) * (calm ? 1 : Math.min(1, dt * 6)); if (!calm && !hover && gOut > .9 && gFuse < .05 && now > holdUntil) bring(sel + 1, 4500); // glide to the next page, rest, repeat
  gal += (sel - gal) * (calm ? 1 : Math.min(1, dt * 2.6));
  place(); renderer.render(scene, cam);
};
size(); place(); renderer.render(scene, cam);
document.documentElement.classList.add('gl'); read(); requestAnimationFrame(tick);
const st = document.createElement('style'); st.textContent = '.bar,.beats section:nth-child(-n+9){transition:color .4s}.night .bar,.night .beats .in{color:var(--white)}.night .brand i{color:var(--accent)}'; document.head.append(st);

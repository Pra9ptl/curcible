// The 3D opening film: a slab of Stillvik turns as you scroll, then ten pages glide through a gallery.
// Text and layout work without this file; the scene adds itself only once WebGL renders.
// Returns a function that stops it and releases everything it created.
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CONCEPTS } from '../../../content/concepts';
import { prefersReducedMotion } from '../../../hooks/useReducedMotion';
import { rootClass } from '../../../lib/rootClass';
import { conceptImage, conceptVideo } from '../../../assets';

const AV1 = 'video/webm; codecs="av01.0.05M.08"';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x);
const span = (p, a, b) => ease(clamp((p - a) / (b - a)));
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/**
 * @param {{canvas: HTMLCanvasElement, film: HTMLElement, onBeat: (i: number) => void}} opts
 *   onBeat reports which text beat is showing (-1 once the film has ended).
 */
export function startScene({ canvas, film, onBeat }) {
  let disposed = false;
  const undo = [];
  const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); undo.push(() => target.removeEventListener(type, fn, opts)); };
  init().catch(() => { /* no WebGL: the still image and the plain sections stay */ });
  return () => { disposed = true; undo.forEach((f) => f()); };

  async function init() {
    const calm = prefersReducedMotion();
    const renderer = new T.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.toneMapping = T.NoToneMapping;
    const scene = new T.Scene(), STUDIO = new T.Color(), NIGHT = new T.Color();
    scene.background = STUDIO.clone(); scene.fog = new T.Fog(STUDIO.clone(), 16, 34);
    scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
    scene.environmentIntensity = .55;
    const cam = new T.PerspectiveCamera(32, 1, .1, 90);
    const key = new T.DirectionalLight(0xffffff, 2.1); key.position.set(-5, 9, 8); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 9; key.shadow.bias = -.0004;
    Object.assign(key.shadow.camera, { left: -14, right: 14, top: 10, bottom: -8, far: 40 }); scene.add(key);
    const floor = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ opacity: .2 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -2.16; floor.receiveShadow = true; scene.add(floor);

    const names = CONCEPTS.map((c) => c.id);
    const loader = new T.TextureLoader();
    const tex = {};
    const loaded = names.map((n) => new Promise((done) => {
      const t = tex[n] = loader.load(conceptImage(n), done, undefined, done);
      t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    }));
    await Promise.all(loaded.slice(0, 2)); // only the hero's front and back; the other eight fill in while the visitor reads
    if (disposed) { renderer.dispose(); return; }

    const W = 6.4, H = 4;
    const shellMat = new T.MeshPhysicalMaterial({ color: 0x1b1e24, metalness: .75, roughness: .28, clearcoat: .6 });
    const backMat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .42, metalness: .1, clearcoat: .5, clearcoatRoughness: .25 });
    STUDIO.set(css('--studio')); NIGHT.set(css('--night')); backMat.color.set(css('--ink'));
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
    const clip = (mesh, id) => {
      const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none' });
      for (const [x, t] of [['webm', AV1], ['mp4', 'video/mp4']]) v.append(Object.assign(document.createElement('source'), { src: conceptVideo(id, x, { small: true }), type: t }));
      const c = { v, want: false };
      v.addEventListener('error', () => { if (v.currentSrc.endsWith('.webm')) { v.src = v.currentSrc.replace(/\.webm$/, '.mp4'); if (c.want) v.play().catch(() => {}); } }, true);
      v.addEventListener('playing', () => { const t = new T.VideoTexture(v); t.colorSpace = T.SRGBColorSpace; mesh.material.map = t; mesh.material.needsUpdate = true; }, { once: true });
      clips.push(c); return c;
    };
    const want = (c, yes) => { if (!c || calm || yes === c.want) return; c.want = yes; if (yes) c.v.play().catch(() => {}); else c.v.pause(); };

    // The hero slab. Its back carries a second page, so the turn shows a different front.
    const hero = slab('stillvik'); scene.add(hero); const heroClip = clip(hero.userData.face, 'stillvik');
    const back = new T.Group(); back.rotation.y = Math.PI; back.position.z = -.1; hero.add(back);
    const backFace = face(tex.ridgeway); backFace.position.z = .008; back.add(backFace); const backClip = clip(backFace, 'ridgeway');
    // The other nine.
    const row = names.slice(1, 10).map((n, i) => { const s = slab(n); s.visible = false; scene.add(s); s.userData.i = i; s.userData.clip = clip(s.userData.face, n); return s; });

    const beats = [...film.querySelectorAll('section')];

    // Gallery: the ten pages (the hero slab is the first) glide forward one at a time; click or tap one to bring it to the front.
    // The nearest few play their recordings. Hovering a page stops the gliding; reduced motion never glides.
    const slabs = [hero, ...row], N = slabs.length;
    let sel = 0, gal = 0, hover = false, holdUntil = performance.now() + 4500, gOut = 0;
    const bring = (k, rest = 8000) => { sel = Math.round(sel + ((k - sel) % N + N * 1.5) % N - N / 2); holdUntil = performance.now() + rest; };
    const ray = new T.Raycaster(), ndc = new T.Vector2();
    const hit = (e) => {
      if (gOut < .9) return -1;
      ndc.set(e.clientX / VW * 2 - 1, 1 - e.clientY / VH * 2); ray.setFromCamera(ndc, cam);
      let o = ray.intersectObjects(slabs, true)[0]?.object; while (o && !slabs.includes(o)) o = o.parent; return o ? slabs.indexOf(o) : -1;
    };
    on(canvas, 'click', (e) => { const k = hit(e); if (k >= 0) bring(k); });
    on(canvas, 'pointermove', (e) => { hover = e.pointerType === 'mouse' && hit(e) >= 0; canvas.style.cursor = hover ? 'pointer' : ''; });
    on(canvas, 'pointerleave', () => { hover = false; canvas.style.cursor = ''; });
    const slot = (k) => { const d = ((k - gal) % N + N * 1.5) % N - N / 2, a = Math.abs(d); return { d, a, x: d * (narrow ? 3.4 : 3.9), z: -2.2 - a * 1.35, r: -Math.sign(d) * Math.min(1, a) * .5, s: mix(1, .9, Math.min(1, a / 5)) }; };

    let VW = 1, VH = 1, narrow = false, target = 0, p = 0, mx = 0, my = 0, time = 0, last = 0, beat = 0;
    const size = () => { VW = innerWidth; VH = innerHeight; narrow = VW < 821; renderer.setSize(VW, VH, false); cam.aspect = VW / VH; cam.updateProjectionMatrix(); };
    const read = () => {
      const mid = scrollY + VH / 2; let i = 0;
      beats.forEach((s, k) => { if (s.offsetTop <= mid) i = k; });
      const s = beats[i], f = clamp((mid - s.offsetTop) / s.offsetHeight);
      target = Math.max(0, i + f - (i === beats.length - 1 ? .15 : .33));
      const end = film.getBoundingClientRect().bottom < VH * .25, next = end ? -1 : i;
      if (next !== beat) { beat = next; onBeat(next); }
    };
    on(window, 'resize', () => { size(); read(); }); on(window, 'scroll', read, { passive: true });
    if (matchMedia('(hover:hover)').matches) on(window, 'pointermove', (e) => { mx = e.clientX / VW - .5; my = e.clientY / VH - .5; }, { passive: true });

    const look = new T.Vector3();
    let t0 = 0; // when the scene first showed: the slab settles into place over the first moments
    const place = () => {
      const turn = span(p, .25, 1.15), near = span(p, 1, 1.5), out = span(p, 1.6, 2.15);
      gOut = out;
      // Outside the gallery, wind it back to the hero (nearest turn) and reset the pause, so every entry starts centred on it.
      if (out < .9) { sel = Math.round(gal / N) * N; holdUntil = performance.now() + 2500; }
      const side = narrow ? 0 : mix(2.85, -2.5, turn) * (1 - out);
      hero.position.set(side, narrow ? mix(-.1, .0, out) : 0, 0);
      hero.position.y += Math.sin(time * .8) * .04 + .12;
      hero.rotation.y = mix(-.52, Math.PI + .42, turn) + mx * .16 * (1 - out);
      hero.rotation.y = mix(hero.rotation.y, Math.PI * 2, out);
      const k = calm ? 1 : span((performance.now() - t0) / 1800, 0, 1);
      hero.position.y -= (1 - k) * .45; hero.rotation.y -= (1 - k) * .35;
      hero.rotation.x = my * .06;
      hero.position.z = mix(0, -2.2, out);
      const h0 = slot(0); hero.position.x += out * h0.x; hero.position.z = mix(0, h0.z, out); hero.rotation.y += out * h0.r; hero.scale.setScalar(mix(1, h0.s, out));
      const fit = narrow ? 1 : Math.max(1, 1.6 / cam.aspect); // pull back on squarer windows so the slab stays in frame
      const dz = (narrow ? mix(mix(27, 28, near), 31, out) : mix(mix(14.6, 13.6, near), 18.5, out)) * fit;
      cam.position.set(mx * .5, mix(mix(1.1, .3, near), 2.2, out) + (narrow ? 1.8 : 0), dz);
      scene.fog.near = dz + 3; scene.fog.far = dz + 19;
      look.set(0, (narrow ? 2.1 : .05) + (narrow ? 0 : 1.4 * out), 0); cam.lookAt(look);

      const mood = span(p, .8, 1.15) * (1 - span(p, 1.55, 2));
      scene.background.lerpColors(STUDIO, NIGHT, mood); scene.fog.color.copy(scene.background);
      floor.material.opacity = mix(.2, .5, mood); scene.environmentIntensity = mix(.55, .4, mood); key.intensity = mix(2.1, 1.7, mood);
      rootClass.toggle('night', mood > .5);

      row.forEach((s) => {
        const i = s.userData.i, o = slot(i + 1), side = Math.sign(o.d) || 1;
        s.visible = out > .01;
        s.position.set(mix(side * 22, o.x, out) + (p - 2) * .35 * -side, .12 + Math.sin(time * .7 + i) * .05, mix(-12, o.z, out));
        s.rotation.y = mix(-side * 1.6, o.r, out);
        s.scale.setScalar(o.s);
      });
      const reach = narrow ? 1.2 : 3.2; // play only the slabs near the middle
      want(heroClip, hero.visible && (out < .5 || h0.a < reach)); want(backClip, turn > .4 && out < .6);
      row.forEach((s) => want(s.userData.clip, s.visible && slot(s.userData.i + 1).a < reach));
    };
    let raf = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || film.getBoundingClientRect().bottom < 0) { clips.forEach((c) => want(c, false)); return; }
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!calm) time += dt;
      p += (target - p) * (calm ? 1 : Math.min(1, dt * 6));
      if (!calm && !hover && gOut > .9 && now > holdUntil) bring(sel + 1, 4500); // glide to the next page, rest, repeat
      gal += (sel - gal) * (calm ? 1 : Math.min(1, dt * 2.6));
      place(); renderer.render(scene, cam);
    };
    t0 = performance.now(); size(); place(); renderer.render(scene, cam);
    rootClass.add('gl'); rootClass.replace('boot', 'ready'); read(); raf = requestAnimationFrame(tick);
    undo.push(() => {
      cancelAnimationFrame(raf);
      clips.forEach((c) => c.v.pause());
      renderer.dispose();
      rootClass.toggle('gl', false); rootClass.toggle('night', false);
    });
  }
}

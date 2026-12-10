// ==========================================================================
// ANYWHERE — Scènes animées de l'accueil (GSAP + ScrollTrigger, gratuits)
// Hero (pose du traceur), Suivi en direct (épinglé), L'application (captures),
// Solutions (texte géant),
// Comment ça marche (itinéraire), Flotte de nuit (parallaxe).
// Avec « moins d'animations » : rien n'est initialisé, la page reste
// dans son état final statique (prévu dans le HTML/CSS).
// ==========================================================================
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll, getLenis, detachOwnLoop, ANCHOR_OFFSET } from './smooth';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export function initScenes() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  fleetPlayback(reduce);
  if (reduce) return;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const lenis = initSmoothScroll();
  if (lenis) {
    // Une seule boucle : Lenis avance au rythme du ticker GSAP (pas de décalage
    // d'une image entre le défilement et les éléments épinglés / animés).
    lenis.on('scroll', ScrollTrigger.update);
    detachOwnLoop();
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  heroScene();
  trackingScene();
  appScene();
  solutionsScene();
  howScene();
  fleetScene();
  headingReveals();
  scrambles();

  // Les polices et images modifient la mise en page : on recalcule,
  // puis on honore une ancre présente dans l'URL (ex. /#contact).
  const onLoad = () => {
    ScrollTrigger.refresh();
    jumpToHash();
  };
  if (document.readyState === 'complete') onLoad();
  else window.addEventListener('load', onLoad, { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function jumpToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: ANCHOR_OFFSET, immediate: true, force: true });
  else el.scrollIntoView();
}

/* ======================= 1. HERO ======================= */
function heroScene() {
  const hero = $('[data-scene="hero"]');
  if (!hero) return;
  const stage = $('[data-hero-stage]', hero)!;
  const svg = $<SVGSVGElement>('.hs-svg', hero)!;
  const device = $('.hs-device', hero);
  const cable = $('.hs-cable', hero);
  const pin = $('.hs-pin', hero);
  const label = $('.hs-label', hero);
  const car = $('.hs-car', hero);
  const wheels = $$('.hs-wheel', hero);
  const rings = $('.hs-rings', hero);

  // Intro au chargement : l'antenne descend, se pose sur le toit, le signal part.
  stage.classList.remove('is-online');
  gsap.set([device, pin, label], { visibility: 'visible' });
  gsap
    .timeline({ delay: 0.35, defaults: { ease: 'power3.out' } })
    .set(cable, { opacity: 1, attr: { y2: 0 } })
    .from(device, { y: -146, duration: 1.15, ease: 'power2.inOut' }, 0)
    .to(cable, { attr: { y2: 146 }, duration: 1.15, ease: 'power2.inOut' }, 0)
    .to(cable, { attr: { y2: 0 }, duration: 0.55, ease: 'power2.in' }, '+=0.15')
    .set(cable, { opacity: 0 })
    .add(() => stage.classList.add('is-online'), '-=0.2')
    .from(pin, { y: 26, scale: 0.5, opacity: 0, transformOrigin: '50% 100%', duration: 0.7, ease: 'back.out(2.2)' }, '-=0.1')
    .from(label, { y: 14, opacity: 0, duration: 0.5 }, '-=0.35');

  // Distance (unités du viewBox) pour que le véhicule sorte de l'écran à droite
  const exitX = () => {
    const r = svg.getBoundingClientRect();
    return ((window.innerWidth - r.left) / r.width) * 600 + 40;
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=70%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      .to(car, { x: exitX, ease: 'power2.in', duration: 1 }, 0)
      .to(wheels, { rotation: 900, transformOrigin: '50% 50%', ease: 'power2.in', duration: 1 }, 0)
      .to([pin, label, rings], { opacity: 0, y: -24, duration: 0.45 }, 0.05)
      .to('.hs-contours', { yPercent: -8, ease: 'none', duration: 1 }, 0)
      .to('.hs-scroll', { opacity: 0, duration: 0.2 }, 0);
  });
  mm.add('(max-width: 899px)', () => {
    gsap
      .timeline({
        scrollTrigger: { trigger: stage, start: 'top 40%', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
      })
      .to(car, { x: exitX, ease: 'power1.in' }, 0)
      .to(wheels, { rotation: 720, transformOrigin: '50% 50%', ease: 'power1.in' }, 0)
      .to([pin, label, rings], { opacity: 0, duration: 0.4 }, 0);
  });
}

/* ======================= 2. SUIVI EN DIRECT ======================= */
function trackingScene() {
  const sec = $('[data-scene="tracking"]');
  if (!sec) return;
  const route = $<SVGPathElement>('[data-ts-route]', sec)!;
  const car = $<SVGGElement>('[data-ts-car]', sec)!;
  const zoneEl = $('[data-ts-zone]', sec);
  const steps = $$('.ts-step', sec);
  const bar = $('[data-ts-progress]', sec);
  const statusEl = $('[data-ts-status]', sec)!;
  const speedEl = $('[data-ts-speed]', sec)!;
  const cut = $('[data-ts-cut]', sec);
  const bubble = {
    zone: $('[data-ts-bubble="zone"]', sec),
    speed: $('[data-ts-bubble="speed"]', sec),
    stop: $('[data-ts-bubble="stop"]', sec),
  };
  const labels: Record<string, string> = JSON.parse($('[data-ts-labels]', sec)?.textContent || '{}');

  const len = route.getTotalLength();
  route.style.strokeDasharray = `${len}`;
  sec.classList.add('is-live');

  // Vitesse constante puis freinage progressif après la coupure moteur
  const T1 = 0.76; // coupure moteur demandée
  const T2 = 0.88; // véhicule à l'arrêt
  const V = 2 / (T1 + T2);
  const progressAt = (t: number) => {
    if (t <= T1) return V * t;
    if (t >= T2) return 1;
    const d = t - T1;
    return V * T1 + V * d - (V * d * d) / (2 * (T2 - T1));
  };
  const ZONE = { x: 445, y: 110, r: 82 };
  let lastStep = -1;
  let lastState = '';

  const render = (t: number) => {
    const p = Math.min(1, progressAt(t));
    const L = p * len;
    const pt = route.getPointAtLength(L);
    const a = route.getPointAtLength(Math.min(len, L + 3));
    const b = route.getPointAtLength(Math.max(0, L - 3));
    const ang = (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI;
    car.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
    route.style.strokeDashoffset = `${(len - L).toFixed(1)}`;

    const inZone = Math.hypot(pt.x - ZONE.x, pt.y - ZONE.y) < ZONE.r;
    const speeding = Math.abs(pt.x - 560) < 1 && pt.y > 150 && pt.y < 272;
    const cutting = t >= T1 && t < T2;
    const stopped = t >= T2;

    let speed = 52 + Math.sin(p * 26) * 8;
    if (speeding) speed = 92;
    if (cutting) speed = 48 * (1 - (t - T1) / (T2 - T1));
    if (stopped) speed = 0;
    if (p < 0.03) speed *= p / 0.03;
    speedEl.textContent = String(Math.round(speed));

    const state = stopped ? 'stopped' : cutting ? 'cutting' : speeding ? 'alert' : 'moving';
    if (state !== lastState) {
      statusEl.textContent = labels[state] ?? '';
      statusEl.dataset.state = state;
      lastState = state;
    }
    bubble.zone?.classList.toggle('is-on', inZone);
    bubble.speed?.classList.toggle('is-on', speeding);
    bubble.stop?.classList.toggle('is-on', stopped);
    zoneEl?.classList.toggle('is-active', inZone);
    cut?.classList.toggle('is-pressed', t >= T1);

    const step = t >= 0.72 ? 3 : p >= 0.44 ? 2 : p >= 0.2 ? 1 : 0;
    if (step !== lastStep) {
      steps.forEach((s, i) => s.classList.toggle('is-active', i === step));
      lastStep = step;
    }
    if (bar) bar.style.transform = `scaleX(${t.toFixed(3)})`;
  };

  const proxy = { t: 0 };
  render(0);
  gsap.to(proxy, {
    t: 1,
    ease: 'none',
    onUpdate: () => render(proxy.t),
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 900 ? 1.9 : 2.4))}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
}

/* ======================= 2b. L'APPLICATION (captures) ======================= */
function appScene() {
  const sec = $('[data-scene="app"]');
  if (!sec) return;
  const phones = $$('[data-app-phone]', sec);
  const stage = $('.app-stage', sec);
  if (!phones.length || !stage) return;
  const mm = gsap.matchMedia();
  // Grand écran : légère parallaxe, le second téléphone va plus vite
  mm.add('(min-width: 969px)', () => {
    phones.forEach((p, i) => {
      gsap.fromTo(
        p,
        { y: 70 + i * 50 },
        { y: -30 - i * 30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }
      );
    });
  });
  // Mobile : simple entrée
  mm.add('(max-width: 968px)', () => {
    gsap.from(phones, {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: stage, start: 'top 85%', once: true },
    });
  });
  gsap.from($$('.app-chip', sec), {
    scale: 0.6,
    opacity: 0,
    duration: 0.7,
    stagger: 0.25,
    ease: 'back.out(1.8)',
    scrollTrigger: { trigger: stage, start: 'top 65%', once: true },
  });
}

/* ======================= 3. SOLUTIONS (texte géant) ======================= */
function solutionsScene() {
  const sec = $('[data-scene="solutions"]');
  if (!sec) return;
  $$('[data-marquee]', sec).forEach((row) => {
    const dir = Number(row.dataset.marquee || -1);
    gsap.fromTo(
      row,
      { xPercent: dir < 0 ? 0 : -22 },
      {
        xPercent: dir < 0 ? -22 : 0,
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
      }
    );
  });
  const pillars = $$('.sol-pillar', sec);
  if (pillars.length) {
    gsap.from(pillars, {
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: pillars[0], start: 'top 85%', once: true },
    });
  }
}

/* ======================= 4. COMMENT ÇA MARCHE (itinéraire) ======================= */
function howScene() {
  const track = $('[data-how]');
  if (!track) return;
  const steps = $$('[data-how-step]', track);
  track.classList.add('is-live');
  const n = steps.length;
  const set = (p: number) => {
    track.style.setProperty('--route', p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle('is-on', p >= i / (n - 1) - 0.02));
  };
  set(0);
  ScrollTrigger.create({
    trigger: track,
    start: 'top 78%',
    end: 'bottom 60%',
    onUpdate: (self) => set(self.progress),
  });
}

/* ======================= 5. FLOTTE DE NUIT ======================= */
function fleetScene() {
  const sec = $('[data-scene="fleet"]');
  if (!sec) return;
  const map = $('[data-fs-map]', sec);
  const title = $('[data-fs-title]', sec);
  const stage = $('.fs-stage', sec);
  gsap.fromTo(
    map,
    { yPercent: -7, scale: 1.1 },
    { yPercent: 7, scale: 1, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: true } }
  );
  if (title) {
    gsap.from(title.children, {
      yPercent: 35,
      opacity: 0,
      stagger: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top 75%', end: 'top 20%', scrub: 0.6 },
    });
  }
}

/* Les véhicules (animations SVG natives) ne tournent que lorsqu'ils sont visibles */
function fleetPlayback(reduce: boolean) {
  const svg = document.querySelector<SVGSVGElement>('[data-fs-map]');
  if (!svg || typeof svg.pauseAnimations !== 'function') return;
  if (reduce) {
    svg.pauseAnimations();
    return;
  }
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
  }).observe(svg);
}

/* ======================= Titres géants : montée ligne par ligne ======================= */
function headingReveals() {
  $$('h2.display').forEach((h) => {
    if (h.closest('[data-scene="tracking"], [data-scene="fleet"]')) return;
    gsap.from(h.children, {
      yPercent: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: h, start: 'top 88%', once: true },
    });
  });
}

/* ======================= Effet « décodage » sur les mots-clés ======================= */
function scrambles() {
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@';
  $$('[data-scramble]').forEach((el) => {
    const final = el.textContent ?? '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const t0 = performance.now();
        const dur = 950;
        const frame = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const shown = Math.floor(p * final.length);
          let out = '';
          for (let i = 0; i < final.length; i++) {
            const ch = final[i];
            out += i < shown || /[\s.,'’-]/.test(ch) ? ch : glyphs[(Math.random() * glyphs.length) | 0];
          }
          el.textContent = out;
          if (p < 1) requestAnimationFrame(frame);
          else el.textContent = final;
        };
        requestAnimationFrame(frame);
      },
    });
  });
}

// ==========================================================================
// ANYWHERE — Micro-interactions (toutes les pages)
// 1 boutons magnétiques · 2 projecteur suivant le curseur · 3 cartes 3D
// 5 en-tête qui se rétracte · 7 menu déroulant · 8 curseur personnalisé
// 9 défilement fluide · 10 retour en haut avec anneau de progression
// (4 apparition au défilement et 6 retours visuels au survol : CSS + scenes.ts)
// Tout est désactivé proprement avec « moins d'animations » ou au tactile.
// ==========================================================================
import { initSmoothScroll } from './smooth';

const mq = (q: string) => window.matchMedia(q).matches;
const reduce = mq('(prefers-reduced-motion: reduce)');
const finePointer = mq('(hover: hover) and (pointer: fine)');
const isDesktopNav = () => mq('(min-width: 969px)');

initSmoothScroll();
initHeader();
initDropdown();
if (finePointer) initSpotlight();
if (finePointer && !reduce) {
  initCursor();
  initMagnetic();
  initTilt();
}

/* ---------- En-tête : masqué en descendant, réaffiché en remontant ;
              progression de lecture sur le bouton « retour en haut » ---------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('mainNav');
  const btt = document.getElementById('backToTop');
  if (!header) return;
  let last = window.scrollY;
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const busy =
      nav?.classList.contains('open') ||
      header.querySelector('.nav-dd-toggle[aria-expanded="true"]') ||
      header.contains(document.activeElement);
    if (y > 160 && y > last + 4 && !busy) header.classList.add('nav-hidden');
    else if (y < last - 4 || y <= 160) header.classList.remove('nav-hidden');
    last = y;
    if (btt) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      btt.style.setProperty('--progress', String(max > 0 ? Math.min(1, y / max) : 0));
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  header.addEventListener('focusin', () => header.classList.remove('nav-hidden'));
  update();
}

/* ---------- Menu déroulant « Solutions » (survol + clic + clavier) ---------- */
function initDropdown() {
  document.querySelectorAll<HTMLElement>('[data-dropdown]').forEach((dd) => {
    const btn = dd.querySelector<HTMLButtonElement>('.nav-dd-toggle');
    if (!btn) return;
    let openedByHover = false;
    const set = (open: boolean) => {
      btn.setAttribute('aria-expanded', String(open));
      dd.classList.toggle('is-open', open);
    };
    btn.addEventListener('click', () => {
      if (openedByHover) {
        openedByHover = false;
        set(true);
        return;
      }
      set(btn.getAttribute('aria-expanded') !== 'true');
    });
    dd.addEventListener('mouseenter', () => {
      if (!isDesktopNav() || !finePointer) return;
      openedByHover = btn.getAttribute('aria-expanded') !== 'true';
      set(true);
    });
    dd.addEventListener('mouseleave', () => {
      if (!isDesktopNav() || !finePointer) return;
      openedByHover = false;
      set(false);
    });
    dd.addEventListener('focusout', (e) => {
      if (!dd.contains(e.relatedTarget as Node | null)) set(false);
    });
    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        set(false);
        btn.focus();
      }
    });
    dd.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  });
}

/* ---------- Curseur personnalisé (anneau qui suit la souris) ---------- */
function initCursor() {
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ring);
  let x = -100, y = -100, cx = -100, cy = -100, raf = 0, shown = false;

  const tick = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    ring.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(tick) : 0;
  };
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        cx = x;
        cy = y;
        ring.classList.add('is-visible');
      }
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true }
  );
  document.documentElement.addEventListener('mouseleave', () => {
    shown = false;
    ring.classList.remove('is-visible');
  });
  const interactive = 'a, button, summary, label, select, [data-cursor], [data-tilt]';
  document.addEventListener('pointerover', (e) => {
    const el = (e.target as Element | null)?.closest?.(interactive);
    ring.classList.toggle('is-hover', !!el);
  });
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
}

/* ---------- Boutons magnétiques (attirés par le curseur) ---------- */
function initMagnetic() {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.32).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.translate = '';
    });
  });
}

/* ---------- Cartes 3D (inclinaison + reflet) ---------- */
function initTilt() {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    let raf = 0;
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.classList.add('is-tilting');
        card.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- Projecteur : halo + liseré lumineux qui suivent le curseur ---------- */
function initSpotlight() {
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((grid) => {
    let raf = 0;
    grid.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cards = Array.from(grid.querySelectorAll<HTMLElement>('.spot-card'));
        const rects = cards.map((c) => c.getBoundingClientRect());
        cards.forEach((c, i) => {
          c.style.setProperty('--mx', `${(e.clientX - rects[i].left).toFixed(0)}px`);
          c.style.setProperty('--my', `${(e.clientY - rects[i].top).toFixed(0)}px`);
        });
      });
    });
  });
}

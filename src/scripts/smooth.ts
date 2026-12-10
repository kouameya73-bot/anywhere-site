// ==========================================================================
// Défilement fluide (Lenis) — instance unique partagée par toutes les pages.
// Désactivé si l'utilisateur demande « moins d'animations » ; le défilement
// tactile reste natif (Lenis ne lisse que la molette / le pavé tactile).
// ==========================================================================
import Lenis from 'lenis';

declare global {
  interface Window { __awLenis?: Lenis | null; __awLenisRaf?: number }
}

/** Décalage supplémentaire des ancres. Lenis applique déjà le
 *  `scroll-margin-top` CSS des sections (92 px, voir global.css). */
export const ANCHOR_OFFSET = 0;

export function getLenis(): Lenis | null {
  return window.__awLenis ?? null;
}

export function initSmoothScroll(): Lenis | null {
  if (window.__awLenis !== undefined) return window.__awLenis;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    window.__awLenis = null;
    return null;
  }
  const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  window.__awLenis = lenis;
  // Boucle d'animation propre à Lenis (pages sans GSAP)
  const loop = (time: number) => {
    lenis.raf(time);
    window.__awLenisRaf = requestAnimationFrame(loop);
  };
  window.__awLenisRaf = requestAnimationFrame(loop);
  document.addEventListener('click', onAnchorClick);
  return lenis;
}

/** Accueil : GSAP reprend la main sur Lenis (une seule boucle d'animation),
 *  pour que le défilement et les scènes soient calculés dans la même image. */
export function detachOwnLoop() {
  if (window.__awLenisRaf) cancelAnimationFrame(window.__awLenisRaf);
  window.__awLenisRaf = 0;
}

/** Ancres internes : défilement fluide + historique + focus (accessibilité). */
function onAnchorClick(e: MouseEvent) {
  const lenis = window.__awLenis;
  if (!lenis || e.defaultPrevented || e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.classList.contains('skip-link') || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
  const id = decodeURIComponent(url.hash.slice(1));
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const toTop = id === 'main-content' || id === 'hero';
  lenis.scrollTo(toTop ? 0 : target, { offset: toTop ? 0 : ANCHOR_OFFSET, duration: 1.2 });
  if (location.hash !== url.hash) history.pushState(null, '', url.hash);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

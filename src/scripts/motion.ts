// Sade hareket: Lenis yumuşak kaydırma + görünür olunca hafif yukarı kayarak belirme.
import Lenis from 'lenis';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis: Lenis | null = null;
let io: IntersectionObserver | null = null;

function fadeIn() {
  io?.disconnect();
  const els = document.querySelectorAll<HTMLElement>('[data-fade]');
  if (reduce()) return;
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.animate(
          [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
          { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards', delay: Number(el.dataset.delay || 0) },
        );
        io!.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((el) => io!.observe(el));
}

// Bulanık önizlemeli görseller: yüklenince görünür yap
function revealImages() {
  document.querySelectorAll<HTMLImageElement>('.lq img:not(.is-loaded)').forEach((img) => {
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });
}

document.documentElement.classList.add('js');
document.addEventListener('astro:page-load', () => {
  if (!lenis && !reduce()) {
    lenis = new Lenis({ duration: 1.05 });
    (window as any).__lenis = lenis;
    const raf = (t: number) => { lenis?.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  lenis?.scrollTo(0, { immediate: true });
  fadeIn();
  revealImages();
});

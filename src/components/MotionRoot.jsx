import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/format';

export default function MotionRoot() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    document.documentElement.classList.toggle('reduced-motion', reduced);

    const header = document.querySelector('.site-header');
    const onScrollHeader = () => {
      header?.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });

    const magneticCleanups = [];
    if (!reduced && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('[data-magnetic]').forEach((node) => {
        const el = /** @type {HTMLElement} */ (node);
        const onMove = (event) => {
          const rect = el.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          el.style.transform = `translate(${x * 0.22}px, ${y * 0.28}px)`;
        };
        const onLeave = () => {
          el.style.transform = '';
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        magneticCleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          el.style.transform = '';
        });
      });
    }

    let destroyed = false;
    let lenis;
    let ticker;
    let gsapRef;
    let ScrollTriggerRef;

    async function startSmooth() {
      if (reduced) return;
      const [{ default: Lenis }, gsapModule, scrollModule] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (destroyed) return;

      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      gsapRef = gsap;
      ScrollTriggerRef = ScrollTrigger;

      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
      });
      lenis.on('scroll', ScrollTrigger.update);
      ticker = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add('lenis');

      document.querySelectorAll('[data-parallax]').forEach((node) => {
        const el = /** @type {HTMLElement} */ (node);
        const amount = Number(el.dataset.parallax || 12);
        gsap.to(el, {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
      window.dispatchEvent(new Event('splitkare:motion'));
    }

    const kickoff = () => {
      startSmooth();
      window.removeEventListener('scroll', kickoff);
      window.removeEventListener('pointerdown', kickoff);
    };
    window.addEventListener('scroll', kickoff, { once: true, passive: true });
    window.addEventListener('pointerdown', kickoff, { once: true });

    return () => {
      window.removeEventListener('scroll', kickoff);
      window.removeEventListener('pointerdown', kickoff);
      destroyed = true;
      window.removeEventListener('scroll', onScrollHeader);
      magneticCleanups.forEach((fn) => fn());
      if (ticker && gsapRef) gsapRef.ticker.remove(ticker);
      if (lenis) lenis.destroy();
      if (ScrollTriggerRef) ScrollTriggerRef.getAll().forEach((trigger) => trigger.kill());
      document.documentElement.classList.remove('lenis');
    };
  }, []);

  return null;
}

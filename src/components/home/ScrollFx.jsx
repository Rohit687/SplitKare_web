import { useEffect } from 'react';
import { prefersReducedMotion } from '../../lib/format';

export default function ScrollFx() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const reveals = document.querySelectorAll('.reveal');
    if (reduced) {
      reveals.forEach((node) => node.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-in');
        });
      },
      { threshold: 0.18 },
    );
    reveals.forEach((node) => observer.observe(node));

    let killed = false;
    let ctx;

    async function animateStory() {
      const gsapModule = await import('gsap');
      const scrollModule = await import('gsap/ScrollTrigger');
      if (killed) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const compact = window.matchMedia('(max-width: 980px)').matches;

      ctx = gsap.context(() => {
        gsap.utils.toArray('[data-chaos]').forEach((node, index) => {
          gsap.fromTo(
            node,
            { y: compact ? 12 : 40 + (index % 3) * 18, rotate: compact ? 0 : (index % 2 === 0 ? -1 : 1) * (6 + index) },
            {
              y: 0,
              rotate: compact ? 0 : (index % 2 === 0 ? -1 : 1) * (2 + (index % 4)),
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-chaos-stage]',
                start: 'top 80%',
                end: 'bottom 40%',
                scrub: 0.8,
              },
            },
          );
        });

        gsap.utils.toArray('[data-organize]').forEach((node, index) => {
          gsap.fromTo(
            node,
            {
              x: compact ? 0 : (index % 2 === 0 ? -1 : 1) * (80 + index * 12),
              y: compact ? 18 : 50 + index * 8,
              rotate: compact ? 0 : (index - 2) * 8,
            },
            {
              x: 0,
              y: 0,
              rotate: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-solution-stage]',
                start: 'top 75%',
                end: 'center 45%',
                scrub: 0.7,
              },
            },
          );
        });

        document.querySelectorAll('[data-count]').forEach((node) => {
          const end = Number(node.dataset.count || 0);
          const prefix = node.dataset.prefix || '';
          const state = { value: 0 };
          gsap.to(state, {
            value: end,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: node, start: 'top 85%' },
            onUpdate: () => {
              node.textContent = `${prefix}${Math.round(state.value).toLocaleString('en-IN')}`;
            },
          });
        });
      });
    }

    animateStory();

    return () => {
      killed = true;
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  return null;
}

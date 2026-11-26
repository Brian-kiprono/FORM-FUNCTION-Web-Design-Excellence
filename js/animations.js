import gsap from 'gsap';

export function initAnimations() {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.02 }
  );

  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      observer.observe(el);
    }
  }
}

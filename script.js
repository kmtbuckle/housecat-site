(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Scroll reveal ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ── Sparkle entrance ──────────────────────────────────────── */
  const sparkles = document.querySelectorAll('.sparkle');

  function showSparkles() {
    sparkles.forEach((sparkle, i) => {
      setTimeout(() => {
        sparkle.classList.add('visible', 'twinkle');
      }, 900 + i * 500);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showSparkles);
  } else {
    showSparkles();
  }

  /* ── Subtle sparkle drift on scroll ────────────────────────── */
  if (!prefersReducedMotion && sparkles.length) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          sparkles.forEach((sparkle, i) => {
            sparkle.style.transform = `translateY(${y * (0.025 + i * 0.012)}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
})();

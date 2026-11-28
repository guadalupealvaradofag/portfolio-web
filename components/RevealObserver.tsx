'use client';

import { useEffect } from 'react';

/** Hace aparecer suavemente (fade + subida) todo lo que tenga la clase «rv». */
export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll<HTMLElement>('.rv').forEach((el, i) => {
      el.style.transitionDelay = (el.classList.contains('card') ? (i % 3) * 90 : 0) + 'ms';
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}

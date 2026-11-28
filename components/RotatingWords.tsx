'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { rotatingWords } from '@/data/site';

/** Franja negra: «Diseño» + una lista de palabras que rota. */
export default function RotatingWords() {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % rotatingWords.length), 1900);
    return () => window.clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const li = items.current[index];
      if (li) setOffset(-(li.offsetTop + li.offsetHeight / 2));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [index]);

  return (
    <section className="dark" aria-label="Qué diseño">
      <div className="wrap rot">
        <span className="big">Diseño</span>
        <div className="words" aria-live="off">
          <ul style={{ transform: `translateY(${offset}px)` }}>
            {rotatingWords.map((w, i) => (
              <li
                key={w}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className={i === index ? 'on' : undefined}
              >
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

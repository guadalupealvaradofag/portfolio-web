'use client';

import Image from 'next/image';
import { useEffect, useReducer, useRef } from 'react';
import { heroImages, site } from '@/data/site';

type Tile = { src: string | null; on: boolean; key: number };
const PER_ROW = 7;

/** Cuántos mosaicos por fila se ven según el ancho (igual que el CSS). */
function visiblePerRow() {
  const w = window.innerWidth;
  if (w <= 640) return 3;
  if (w <= 980) return 4;
  return PER_ROW;
}

export default function Hero() {
  const tiles = useRef<Tile[]>(Array.from({ length: PER_ROW * 2 }, (_, i) => ({ src: null, on: false, key: i })));
  const next = useRef(0);
  const timers = useRef<number[]>([]);
  const [, render] = useReducer((x: number) => x + 1, 0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      tiles.current.slice(0, 4).forEach((t, k) => {
        t.src = heroImages[k];
        t.on = true;
      });
      render();
      return;
    }
    const flip = () => {
      const n = visiblePerRow();
      const pool = [...Array(n).keys(), ...Array.from({ length: n }, (_, i) => i + PER_ROW)];
      const k = pool[Math.floor(Math.random() * pool.length)];
      const t = tiles.current[k];
      if (t.on) {
        t.on = false;
      } else {
        t.src = heroImages[next.current++ % heroImages.length];
        t.key += 100; // nueva imagen = nuevo elemento, así se dispara onLoad
      }
      render();
    };
    const interval = window.setInterval(flip, 420);
    for (let k = 0; k < 6; k++) timers.current.push(window.setTimeout(flip, k * 150));
    const pending = timers.current;
    return () => {
      window.clearInterval(interval);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const onLoaded = (t: Tile) => {
    t.on = true;
    render();
    const id = window.setTimeout(() => {
      t.on = false;
      render();
    }, 2600 + Math.random() * 2200);
    timers.current.push(id);
  };

  const row = (from: number) => (
    <div className="row">
      {tiles.current.slice(from, from + PER_ROW).map((t, i) => (
        <div className="tile" key={i}>
          {t.src && (
            <Image
              key={t.key}
              src={t.src}
              alt=""
              fill
              sizes="(max-width: 640px) 33vw, (max-width: 980px) 25vw, 15vw"
              className={t.on ? 'on' : undefined}
              onLoad={() => onLoaded(t)}
            />
          )}
        </div>
      ))}
    </div>
  );

  const strip = [...heroImages, ...heroImages];

  return (
    <section className="hero" id="inicio" aria-label="Portada">
      <div className="mq">
        <div className="mq-t">
          {strip.map((src, i) => (
            <Image key={i} src={src} alt="" width={400} height={500} priority={i < 6} />
          ))}
        </div>
      </div>
      {row(0)}
      {row(PER_ROW)}
      <nav className="nav hero-nav">
        <a href="#trabajos">Trabajos</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <div className="sig">
        <span className="yr">{site.role} · (2023 — 2026)</span>
        <Image className="mk" src="/portfolio/firma-portfolio.webp" alt="Portfolio" width={1220} height={559} priority />
        <span className="ln" />
        <span className="nm">{site.name}</span>
      </div>
    </section>
  );
}

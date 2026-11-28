'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

type Props = {
  /** Páginas en orden de lectura: tapa, interiores…, contratapa. */
  pages: string[];
  caption?: string;
  /** Proporción de cada página (ancho / alto). A3 vertical ≈ 0.707. */
  ratio?: number;
};

const FLIP_MS = 900;

/** Revista para hojear: en compu se ve en páginas dobles, en el celular de a una. */
export default function Book({ pages, caption, ratio = 842 / 1191 }: Props) {
  const [single, setSingle] = useState(false);
  const [flipped, setFlipped] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const startX = useRef<number | null>(null);

  // Modo celular (una página) o compu (doble página)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const apply = () => {
      setSingle(mq.matches);
      setFlipped(0);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Hojas: en compu cada hoja tiene frente y dorso; en el celular, una página por hoja
  const leaves: { front: string; back?: string }[] = single
    ? pages.map((p) => ({ front: p }))
    : Array.from({ length: Math.ceil(pages.length / 2) }, (_, k) => ({
        front: pages[2 * k],
        back: pages[2 * k + 1],
      }));
  const total = leaves.length;
  const last = single ? total - 1 : total;

  const go = (dir: 1 | -1) => {
    const target = dir === 1 ? flipped : flipped - 1;
    const next = flipped + dir;
    if (next < 0 || next > last) return;
    setTurning(target);
    setFlipped(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTurning(null), FLIP_MS);
  };

  // Etiqueta de la posición actual
  let label: string;
  if (single) {
    label = flipped === 0 ? 'Tapa' : flipped === total - 1 ? 'Contratapa' : `Página ${flipped + 1} de ${total}`;
  } else if (flipped === 0) {
    label = 'Tapa';
  } else if (flipped === total) {
    label = 'Contratapa';
  } else {
    label = `Páginas ${2 * flipped}–${2 * flipped + 1} de ${pages.length}`;
  }

  // Centrado: cerrado se ve solo la tapa (a la derecha) o la contratapa (a la izquierda)
  const shift = single ? 0 : flipped === 0 ? -25 : flipped === total ? 25 : 0;

  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 1 : -1);
      return;
    }
    // Toque: mitad derecha avanza, mitad izquierda retrocede
    const r = e.currentTarget.getBoundingClientRect();
    go(e.clientX - r.left > r.width / 2 ? 1 : -1);
  };

  return (
    <div className="bk-wrap">
      <div
        className={`bk${single ? ' one' : ''}`}
        style={{ aspectRatio: String(single ? ratio : ratio * 2) }}
        role="region"
        aria-roledescription="revista"
        aria-label={caption ?? 'Revista para hojear'}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div className="bk-stage" style={{ transform: `translateX(${shift}%)` }}>
          {leaves.map((leaf, i) => {
            const isFlipped = i < flipped;
            const z = turning === i ? total + 10 : isFlipped ? i + 1 : total - i;
            return (
              <div
                key={leaf.front}
                className={`bk-leaf${isFlipped ? ' flipped' : ''}`}
                style={{ zIndex: z }}
                aria-hidden={true}
              >
                <div className="bk-face front">
                  <Image src={leaf.front} alt="" width={900} height={1273} draggable={false} priority={i < 2} />
                </div>
                <div className="bk-face back">
                  {leaf.back && <Image src={leaf.back} alt="" width={900} height={1273} draggable={false} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="sl-n">
        <span className="cap">
          {caption ? `${caption} · ` : ''}
          {label}
        </span>
        <div>
          <button type="button" aria-label="Página anterior" onClick={() => go(-1)} disabled={flipped === 0}>
            ←
          </button>
          <button type="button" aria-label="Página siguiente" onClick={() => go(1)} disabled={flipped === last}>
            →
          </button>
        </div>
      </div>
    </div>
  );
}

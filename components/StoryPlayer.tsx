'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Account } from './InstagramPosts';

const DURATION = 4; // segundos por historia

/** Historias de Instagram dentro de un celular, con avance automático. */
export default function StoryPlayer({
  account,
  items,
  caption,
  text,
}: {
  account: Account;
  items: string[];
  caption?: string;
  text?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const downAt = useRef(0);
  const total = items.length;

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => setIndex(((i % total) + total) % total);
  const playing = visible && !paused && !reduced;

  return (
    <div className="stp" ref={box}>
      <div className="phone">
        <div
          className="phone-screen"
          onPointerDown={() => {
            downAt.current = Date.now();
            setPaused(true);
          }}
          onPointerUp={(e) => {
            setPaused(false);
            if (Date.now() - downAt.current > 300) return; // mantener apretado = pausa
            const r = e.currentTarget.getBoundingClientRect();
            go(e.clientX - r.left < r.width * 0.35 ? index - 1 : index + 1);
          }}
          onPointerLeave={() => setPaused(false)}
          onPointerCancel={() => setPaused(false)}
        >
          {items.map((src, k) => (
            <Image
              key={src}
              src={src}
              alt={`Historia ${k + 1} de ${total}`}
              width={720}
              height={1280}
              className={k === index ? 'on' : undefined}
              loading={k <= 1 ? 'eager' : 'lazy'}
              draggable={false}
            />
          ))}
          <div className="stp-bars" aria-hidden="true">
            {items.map((src, k) => (
              <span key={src}>
                <i
                  key={k === index ? `a${index}` : `s${k}`}
                  className={k < index ? 'done' : k === index ? 'run' : undefined}
                  style={
                    k === index
                      ? { animationDuration: `${DURATION}s`, animationPlayState: playing ? 'running' : 'paused' }
                      : undefined
                  }
                  onAnimationEnd={() => go(index + 1)}
                />
              </span>
            ))}
          </div>
          <div className="stp-head">
            <Image className="ig-av" src={account.avatar} alt="" width={64} height={64} />
            <b>{account.name}</b>
          </div>
        </div>
      </div>
      <div className="stp-side">
        {caption && <div className="lab">{caption}</div>}
        {text && <p>{text}</p>}
        <div className="stp-thumbs">
          {items.map((src, k) => (
            <button
              key={src}
              type="button"
              className={k === index ? 'on' : undefined}
              aria-label={`Ver historia ${k + 1}`}
              onClick={() => go(k)}
            >
              <Image src={src} alt="" width={180} height={320} loading="lazy" />
            </button>
          ))}
        </div>
        <div className="sl-n">
          <span className="cap">
            Historia {index + 1} de {total}
          </span>
          <div>
            <button type="button" aria-label="Historia anterior" onClick={() => go(index - 1)}>
              ←
            </button>
            <button type="button" aria-label="Historia siguiente" onClick={() => go(index + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

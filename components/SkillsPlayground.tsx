'use client';

import { useEffect, useRef } from 'react';
import { chips } from '@/data/site';

/** Caja con piezas que se pueden arrastrar (habilidades, herramientas y perfil). */
export default function SkillsPlayground() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const pieces = () => Array.from(box.children) as HTMLElement[];

    const scatter = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      const cols = W < 500 ? 2 : 4;
      const rows = Math.ceil(chips.length / cols);
      pieces().forEach((c, i) => {
        const w = c.offsetWidth;
        const h = c.offsetHeight;
        const cx = ((i % cols) + 0.5) / cols;
        const cy = (Math.floor(i / cols) + 0.5) / rows;
        c.style.left = Math.max(6, Math.min(W - w - 6, cx * W - w / 2 + (Math.random() - 0.5) * 40)) + 'px';
        c.style.top = Math.max(6, Math.min(H - h - 6, cy * H - h / 2 + (Math.random() - 0.5) * 16)) + 'px';
        c.style.transform = `rotate(${(Math.random() - 0.5) * 14}deg)`;
      });
    };
    scatter();
    const ro = new ResizeObserver(() => scatter());
    ro.observe(box);

    let drag: { c: HTMLElement; dx: number; dy: number } | null = null;
    const down = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest('.chip') as HTMLElement | null;
      if (!c) return;
      drag = { c, dx: e.clientX - c.offsetLeft, dy: e.clientY - c.offsetTop };
      c.classList.add('drag');
      c.style.transform = 'rotate(0)';
      box.appendChild(c);
      c.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const { c } = drag;
      c.style.left = Math.max(0, Math.min(box.clientWidth - c.offsetWidth, e.clientX - drag.dx)) + 'px';
      c.style.top = Math.max(0, Math.min(box.clientHeight - c.offsetHeight, e.clientY - drag.dy)) + 'px';
    };
    const drop = () => {
      if (!drag) return;
      drag.c.classList.remove('drag');
      drag.c.style.transform = `rotate(${(Math.random() - 0.5) * 10}deg)`;
      drag = null;
    };
    box.addEventListener('pointerdown', down);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerup', drop);
    box.addEventListener('pointercancel', drop);
    return () => {
      ro.disconnect();
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', drop);
      box.removeEventListener('pointercancel', drop);
    };
  }, []);

  return (
    <div className="box" ref={boxRef}>
      {chips.map(([label, kind]) => (
        <span key={label} className={`chip k${kind}`}>
          {label}
        </span>
      ))}
    </div>
  );
}

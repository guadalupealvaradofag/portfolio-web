'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';

/** Barra fija que aparece cuando la portada sale de pantalla. */
export default function Header() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('inicio');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), { threshold: 0.08 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`top${visible ? ' on' : ''}`} aria-label="Navegación">
      <Image className="mk" src="/portfolio/firma-portfolio.webp" alt="Portfolio" width={1220} height={559} priority />
      <span className="ln" />
      <span className="nm">{site.name}</span>
      <nav className="nav">
        <a href="#contenidos">Índice</a>
        <a href="#trabajos">Trabajos</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}

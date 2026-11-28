'use client';

import Image from 'next/image';
import { useState } from 'react';
import { site } from '@/data/site';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copyLabel, setCopyLabel] = useState('Copiar');

  const text = (name.trim() ? `Hola Guada, soy ${name.trim()}. ` : 'Hola Guada! ') + message.trim();
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent('Proyecto de diseño')}&body=${encodeURIComponent(text)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyLabel('¡Copiado!');
    } catch {
      setCopyLabel('Seleccioná y copiá');
    }
    window.setTimeout(() => setCopyLabel('Copiar'), 2200);
  };

  return (
    <section className="dark band" id="contacto" style={{ paddingBottom: 0 }}>
      <div className="wrap ct">
        <div className="rv">
          <div className="lab">(07) Contacto</div>
          <h2 className="h1">
            Trabajemos juntos
            <Image className="orn" src="/portfolio/ornamento-7.webp" alt="" width={60} height={110} />
          </h2>
          <p>
            Gracias por recorrer este portfolio. Estoy disponible para proyectos de diseño de identidad, diseño
            editorial, packaging y comunicación.
          </p>
        </div>
        <div className="rv">
          <div className="links">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <span className="pill">WhatsApp</span>
              <span>{site.whatsappLabel}</span>
              <em aria-hidden="true">↗</em>
            </a>
            <div>
              <span className="pill">Mail</span>
              <span style={{ overflowWrap: 'anywhere' }}>{site.email}</span>
              <button className="copy" type="button" onClick={copy}>
                {copyLabel}
              </button>
            </div>
            <div>
              <span className="pill">Ubicación</span>
              <span>{site.location}</span>
              <em aria-hidden="true">●</em>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="Tu nombre"
              autoComplete="name"
              aria-label="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <textarea
              placeholder="Contame tu proyecto…"
              aria-label="Tu mensaje"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="fbtn">
              <a className="btn" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                Enviar por WhatsApp ↗
              </a>
              <a className="pill" style={{ minHeight: 46, padding: '0 20px' }} href={mailHref}>
                Enviar por mail
              </a>
            </div>
            <p className="fnote">El mensaje se abre en WhatsApp o en tu correo, listo para enviar.</p>
          </form>
        </div>
      </div>
      <footer className="wrap foot">
        <div className="sig2">
          <Image src="/portfolio/firma-portfolio.webp" alt="Portfolio" width={1220} height={559} />
          <span className="ln" />
          <b>{site.name}</b>
        </div>
        <div className="legal">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name} · {site.role}
          </span>
          <span>Portfolio de diseño · Cátedra de Editorial</span>
          <a href="#inicio">↑ Arriba</a>
        </div>
      </footer>
    </section>
  );
}

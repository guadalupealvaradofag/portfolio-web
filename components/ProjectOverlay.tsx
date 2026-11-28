'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { categories, slugOf, sortedProjects, type GalleryBlock } from '@/data/projects';
import Gallery from './Gallery';
import { openProject } from './openProject';

/**
 * Ficha de proyecto a pantalla completa. Se abre con #slug en la URL
 * (por ejemplo guadalupealvarado.vercel.app/#hannibal), así cada trabajo
 * tiene su propio link para compartir o para un QR.
 */
export default function ProjectOverlay() {
  const [slug, setSlug] = useState<string | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const index = slug ? sortedProjects.findIndex((p) => slugOf(p) === slug) : -1;
  const project = index >= 0 ? sortedProjects[index] : null;

  const close = useCallback(() => {
    setSlug(null);
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      /* sin historial disponible */
    }
    lastFocus.current?.focus({ preventScroll: true });
  }, []);

  // Escucha el #hash de la URL
  useEffect(() => {
    const route = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (sortedProjects.some((p) => slugOf(p) === h)) {
        setSlug((prev) => {
          if (!prev) lastFocus.current = document.activeElement as HTMLElement | null;
          return h;
        });
      } else {
        setSlug(null);
      }
    };
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);

  // Al abrir o cambiar de proyecto: bloquea el scroll, vuelve arriba y enfoca «Cerrar»
  useEffect(() => {
    if (!project) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    if (panel.current) panel.current.scrollTop = 0;
    const id = window.setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(id);
  }, [project]);

  // Esc cierra la imagen ampliada o la ficha
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoom) setZoom(null);
      else if (slug) close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom, slug, close]);

  const prev = project ? sortedProjects[(index + sortedProjects.length - 1) % sortedProjects.length] : null;
  const next = project ? sortedProjects[(index + 1) % sortedProjects.length] : null;
  const cat = project ? categories[project.category] : null;
  const blocks: GalleryBlock[] = project
    ? project.gallery ?? [{ type: 'image', src: project.image, alt: project.alt ?? project.title }]
    : [];

  return (
    <>
      <div
        className={`pj${project ? ' on' : ''}`}
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pjt"
        aria-hidden={project ? undefined : true}
      >
        <div className="pj-bar">
          <b>{cat ? `(${cat.num}) ${cat.label}` : ''}</b>
          <button className="close" type="button" ref={closeBtn} onClick={close}>
            Cerrar ✕
          </button>
        </div>
        {project && cat && (
          <div className="wrap">
            <div className="pj-head">
              <div>
                <div className="lab">{project.subtitle ?? cat.label}</div>
                <h2 className="h1" id="pjt">
                  {project.title}
                </h2>
                <p className="lead">{project.description}</p>
                {project.detail && <p>{project.detail}</p>}
                {project.link && (
                  <p style={{ marginTop: 22 }}>
                    <a className="btn" href={project.link} target="_blank" rel="noopener noreferrer">
                      Ver proyecto ↗
                    </a>
                  </p>
                )}
              </div>
              <div className="ficha">
                <Image className="orn" src="/portfolio/ornamento-1.webp" alt="" width={60} height={110} />
                <dl>
                  {project.type && (
                    <>
                      <dt>Tipo de proyecto</dt>
                      <dd>{project.type}</dd>
                    </>
                  )}
                  {project.duration && (
                    <>
                      <dt>Duración</dt>
                      <dd>{project.duration}</dd>
                    </>
                  )}
                  <dt>Categoría</dt>
                  <dd>{project.subtitle ?? cat.label}</dd>
                  {project.client && (
                    <>
                      <dt>Para</dt>
                      <dd>{project.client}</dd>
                    </>
                  )}
                  {project.year && (
                    <>
                      <dt>Año</dt>
                      <dd>{project.year}</dd>
                    </>
                  )}
                  {project.difficulty && (
                    <>
                      <dt>Dificultad</dt>
                      <dd>
                        <span className="dots" aria-label={`${project.difficulty} de 5`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <i key={n} className={n <= (project.difficulty ?? 0) ? 'f' : undefined} />
                          ))}
                        </span>
                      </dd>
                    </>
                  )}
                  {project.tools && project.tools.length > 0 && (
                    <>
                      <dt>Programas</dt>
                      <dd className="progs">
                        {project.tools.map((t) => (
                          <span className="pill" key={t}>
                            {t}
                          </span>
                        ))}
                      </dd>
                    </>
                  )}
                </dl>
              </div>
            </div>
            <Gallery key={slugOf(project)} blocks={blocks} onZoom={setZoom} />
            {prev && next && sortedProjects.length > 1 && (
              <div className="pj-nav">
                <button type="button" onClick={() => openProject(slugOf(prev))}>
                  <small>← Anterior</small>
                  <b>{prev.title}</b>
                </button>
                <button type="button" onClick={() => openProject(slugOf(next))}>
                  <small>Siguiente →</small>
                  <b>{next.title}</b>
                </button>
              </div>
            )}
            <div style={{ height: 40 }} />
          </div>
        )}
      </div>
      <div className={`lb${zoom ? ' on' : ''}`} onClick={() => setZoom(null)}>
        {zoom && <Image src={zoom} alt="" width={2000} height={1400} />}
        <button type="button">Cerrar ✕</button>
      </div>
    </>
  );
}

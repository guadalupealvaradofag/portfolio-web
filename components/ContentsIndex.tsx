'use client';

import Image from 'next/image';
import { useState } from 'react';
import { categories, slugOf, sortedProjects, type Category } from '@/data/projects';
import { openProject } from './openProject';

type Row = { num: string; title: string; summary: string; category?: Category; href?: string };

const rows: Row[] = [
  { num: '01', title: 'Sobre mí', summary: 'Quién soy, experiencia y herramientas', href: '#sobre-mi' },
  ...(Object.keys(categories) as Category[]).map((key) => ({
    num: categories[key].num,
    title: categories[key].label,
    summary: sortedProjects
      .filter((p) => p.category === key)
      .map((p) => p.title)
      .join(' · '),
    category: key,
  })),
  { num: '06', title: 'Logofolio', summary: '6 marcas', href: '#logofolio' },
  { num: '07', title: 'Contacto', summary: 'WhatsApp, mail y formulario', href: '#contacto' },
];

/** El índice del portfolio, como lista desplegable. */
export default function ContentsIndex() {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <section className="band" id="contenidos">
      <div className="wrap">
        <div className="idx-h rv">
          <div>
            <div className="lab">Índice</div>
            <h2 className="h2">Contenidos</h2>
          </div>
          <Image className="orn" src="/portfolio/ornamento-8.webp" alt="" width={60} height={110} />
        </div>
        <div className="acc rv">
          {rows.map((row) => {
            const isOpen = !!open[row.num];
            const list = row.category ? sortedProjects.filter((p) => p.category === row.category) : [];
            return (
              <div className={`acc-i${isOpen ? ' op' : ''}`} key={row.num}>
                <button
                  className="acc-b"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen((o) => ({ ...o, [row.num]: !o[row.num] }))}
                >
                  <span className="n">({row.num})</span>
                  <span className="t">{row.title}</span>
                  <span className="s">{row.summary}</span>
                  <span className="x" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className="acc-p">
                  <div>
                    <div className="acc-in">
                      {list.length > 0 ? (
                        list.map((p) => (
                          <button className="mini" type="button" key={slugOf(p)} onClick={() => openProject(slugOf(p))}>
                            <Image src={p.image} alt="" width={440} height={330} loading="lazy" />
                            <span>{p.title}</span>
                          </button>
                        ))
                      ) : (
                        <p>
                          {row.summary}. <a href={row.href}>Ir a la sección →</a>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

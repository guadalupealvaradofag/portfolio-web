'use client';

import Image from 'next/image';
import { useState } from 'react';
import { categories, slugOf, sortedProjects, type Category } from '@/data/projects';
import { openProject } from './openProject';

type Filter = 'all' | Category;
const filters: [Filter, string][] = [
  ['all', 'Todos'],
  ...(Object.keys(categories) as Category[]).map((k): [Filter, string] => [k, categories[k].label]),
];

const years = sortedProjects.map((p) => p.year).filter((y): y is number => typeof y === 'number');
const range = years.length ? `${Math.min(...years)} — ${Math.max(...years)}` : '';

/** Grilla de trabajos con filtro por categoría. */
export default function WorksGrid() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = sortedProjects.filter((p) => filter === 'all' || p.category === filter).length;

  return (
    <section className="band" id="trabajos" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="w-h rv">
          <div>
            <div className="lab">Trabajos seleccionados</div>
            <h2 className="h1">
              Proyectos que <b style={{ fontWeight: 900 }}>diseñé.</b>
            </h2>
          </div>
          <div className="count">
            <b>{String(shown).padStart(2, '0')}</b>
            <span className="lab">proyectos{range && ` · ${range}`}</span>
          </div>
        </div>
        <div className="filt" role="group" aria-label="Filtrar por categoría">
          {filters.map(([key, label]) => (
            <button
              key={key}
              className="pill"
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid">
          {sortedProjects.map((p) => {
            const hidden = filter !== 'all' && p.category !== filter;
            return (
              <button
                key={slugOf(p)}
                className="card rv"
                type="button"
                style={hidden ? { display: 'none' } : undefined}
                onClick={() => openProject(slugOf(p))}
              >
                <div className="im">
                  <Image src={p.image} alt={p.alt ?? p.title} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" />
                  {p.hoverImage && (
                    <Image src={p.hoverImage} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" />
                  )}
                  <span className="go">Ver proyecto →</span>
                </div>
                <div className="ti">
                  <b>{p.title}</b>
                  <span>{categories[p.category].label}</span>
                </div>
                {(p.client || p.year) && (
                  <div className="sb">
                    <span>{p.client}</span>
                    <span>{p.year}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { education, experience } from '@/data/site';
import SkillsPlayground from './SkillsPlayground';

function Timeline({ items }: { items: [string, string, string][] }) {
  return (
    <ul className="tl">
      {items.map(([year, title, place], i) => (
        <li key={`${i}-${year}`}>
          <span>{year}</span>
          <div>
            <b>{title}</b>
            <small>{place}</small>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <section className="band" id="sobre-mi">
      <div className="wrap about">
        <div className="rv">
          <div className="strip">
            <Image
              src="/portfolio/foto-guadalupe.webp"
              alt="Retrato de Guadalupe Alvarado"
              width={941}
              height={1176}
              sizes="(max-width: 980px) 340px, 420px"
            />
            <i>Guadalupe Alvarado · 21 años · Tucumán</i>
          </div>
        </div>
        <div>
          <div className="rv">
            <div className="lab">(01) Sobre mí</div>
            <h2 className="h1">
              Hola, soy <b style={{ fontWeight: 900 }}>Guada.</b>
            </h2>
            <p className="lead">
              Estudio el último año de la Licenciatura en Diseño Gráfico en la UNSTA y ya trabajo como diseñadora en
              estudios y con clientes propios. Me interesa crear piezas que no solo sean estéticas, sino que tengan una
              función clara: comunicar mejor, ordenar una marca y conectar con su público.
            </p>
          </div>
          <div className="cols rv">
            <div>
              <h3>Experiencia</h3>
              <Timeline items={experience} />
            </div>
            <div>
              <h3>Educación</h3>
              <Timeline items={education} />
            </div>
          </div>
          <div className="play rv">
            <div className="play-h">
              <b>Lo que hago y con qué lo hago</b>
              <span className="lab">Arrastrá las piezas y armá tu composición.</span>
            </div>
            <SkillsPlayground />
            <div className="legend">
              <span>
                <i style={{ background: '#0e0e0e' }} />
                Habilidades
              </span>
              <span>
                <i />
                Herramientas
              </span>
              <span>
                <i style={{ borderStyle: 'dashed' }} />
                Perfil
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

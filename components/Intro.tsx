import Image from 'next/image';

export default function Intro() {
  return (
    <section className="band">
      <div className="wrap intro">
        <div className="rv">
          <div className="meta lab">
            <span>Portfolio de diseño</span>
            <span>Tucumán, Argentina</span>
            <span>Lic. en Diseño Gráfico · UNSTA</span>
          </div>
          <h1 className="h1">
            <span className="light">Piezas que no solo son estéticas:</span> <b>comunican.</b>
          </h1>
          <p>
            Me interesa crear piezas que tengan una función clara: comunicar mejor, ordenar una marca y conectar con su
            público. Acá reúno mis trabajos de diseño editorial, sistemas visuales, branding, packaging y redes.
          </p>
          <a className="btn" href="#trabajos">
            Ver trabajos <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Image className="orn rv" src="/portfolio/ornamento-4.webp" alt="" width={120} height={230} />
      </div>
    </section>
  );
}

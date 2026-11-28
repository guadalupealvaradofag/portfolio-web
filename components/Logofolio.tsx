import Image from 'next/image';
import { logos } from '@/data/site';

export default function Logofolio() {
  const strip = [...logos, ...logos];
  return (
    <section className="dark band" id="logofolio">
      <div className="wrap rv">
        <div className="lab">(06) Logofolio</div>
        <h2 className="h2">
          Marcas con nombre <span className="light">y apellido.</span>
        </h2>
      </div>
      <div className="logos">
        <div className="lg-t">
          {strip.map((l, i) => (
            <div className="lg" key={i} aria-hidden={i >= logos.length ? true : undefined}>
              <Image src={l.src} alt={l.name} width={480} height={180} />
              <span>{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

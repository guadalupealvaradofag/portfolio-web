'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { GalleryBlock } from '@/data/projects';
import Book from './Book';
import InstagramPosts from './InstagramPosts';
import StoryPlayer from './StoryPlayer';
import PostPlayer from './PostPlayer';

type Zoom = (src: string) => void;

function Figure({ src, caption, alt, onZoom }: { src: string; caption?: string; alt?: string; onZoom: Zoom }) {
  return (
    <figure className="fig">
      <Image
        src={src}
        alt={alt ?? caption ?? ''}
        width={1600}
        height={1100}
        sizes="(max-width: 980px) 100vw, 1240px"
        onClick={() => onZoom(src)}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Slider({
  block,
  onZoom,
}: {
  block: Extract<GalleryBlock, { type: 'slider' }>;
  onZoom: Zoom;
}) {
  const track = useRef<HTMLDivElement>(null);
  const step = (dir: number) => {
    const t = track.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (t && first) t.scrollBy({ left: dir * first.offsetWidth * 0.98, behavior: 'smooth' });
  };
  return (
    <div className={`sl ${block.variant === 'spread' ? 'sp' : 'ig'}`}>
      <div
        className="sl-t"
        tabIndex={0}
        ref={track}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            step(e.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        {block.items.map((it) => (
          <Figure key={it.src} src={it.src} caption={it.caption} alt={it.alt} onZoom={onZoom} />
        ))}
      </div>
      <div className="sl-n">
        <span className="cap">{block.caption}</span>
        <div>
          <button type="button" aria-label="Anterior" onClick={() => step(-1)}>
            ←
          </button>
          <button type="button" aria-label="Siguiente" onClick={() => step(1)}>
            →
          </button>
        </div>
      </div>
    </div>
  );
}

function Flavors({ block }: { block: Extract<GalleryBlock, { type: 'flavors' }> }) {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);

  const choose = (i: number) => {
    setCurrent(i);
    setSwapping(true);
    window.setTimeout(() => {
      setShown(i);
      window.setTimeout(() => setSwapping(false), 60);
    }, 260);
  };
  const f = block.flavors[shown];

  return (
    <div className="flav">
      <div className="flav-tabs">
        {block.flavors.map((fl, i) => (
          <button key={fl.label} className="pill" type="button" aria-pressed={i === current} onClick={() => choose(i)}>
            {fl.label}
          </button>
        ))}
      </div>
      <div className={`flav-im${swapping ? ' sw' : ''}`}>
        <Image src={f.front} alt={`${f.label} · frente del paquete`} width={526} height={775} />
        <Image src={f.back} alt={`${f.label} · dorso del paquete`} width={526} height={775} />
      </div>
      {block.caption && (
        <div className="cap" style={{ textAlign: 'center' }}>
          {block.caption}
        </div>
      )}
    </div>
  );
}

function Video({ block }: { block: Extract<GalleryBlock, { type: 'video' }> }) {
  if (block.src) {
    return (
      <video
        src={block.src}
        poster={block.poster}
        controls
        playsInline
        preload="metadata"
        style={{ width: '100%', borderRadius: 'var(--r)', background: '#000', display: 'block' }}
      />
    );
  }
  return (
    <a className="vid" href={block.href} target="_blank" rel="noopener noreferrer">
      <Image src={block.poster} alt="" width={1600} height={900} />
      <span className="pl">
        <i />
        <b>{block.title ?? 'Ver el video'}</b>
        <small>Se abre en una pestaña nueva</small>
      </span>
    </a>
  );
}

export default function Gallery({ blocks, onZoom }: { blocks: GalleryBlock[]; onZoom: Zoom }) {
  return (
    <div className="gal">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'image':
            return <Figure key={i} src={b.src} caption={b.caption} alt={b.alt} onZoom={onZoom} />;
          case 'pair':
            return (
              <div className="two" key={i}>
                {b.items.map((it) => (
                  <Figure key={it.src} src={it.src} caption={it.caption} alt={it.alt} onZoom={onZoom} />
                ))}
              </div>
            );
          case 'stories':
            return (
              <div key={i}>
                <div className="four">
                  {b.items.map((src, k) => (
                    <Image
                      key={src}
                      src={src}
                      alt={`${b.caption ?? 'Historia'} ${k + 1}`}
                      width={540}
                      height={960}
                      onClick={() => onZoom(src)}
                    />
                  ))}
                </div>
                {b.caption && <div className="cap">{b.caption}</div>}
              </div>
            );
          case 'slider':
            return <Slider key={i} block={b} onZoom={onZoom} />;
          case 'flavors':
            return <Flavors key={i} block={b} />;
          case 'video':
            return <Video key={i} block={b} />;
          case 'instagram':
            return <InstagramPosts key={i} account={b.account} posts={b.posts} caption={b.caption} onZoom={onZoom} />;
          case 'postPlayer':
            return <PostPlayer key={i} account={b.account} posts={b.posts} caption={b.caption} text={b.text} />;
          case 'storyPlayer':
            return <StoryPlayer key={i} account={b.account} items={b.items} caption={b.caption} text={b.text} />;
          case 'book':
            return <Book key={i} pages={b.pages} caption={b.caption} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

export type Account = { name: string; avatar: string };
export type Post = { slides: string[]; text?: string };

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const HEART = 'M12 20.5s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1z';
const COMMENT = 'M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3z';
const SEND = 'M21 3 10.2 13.8M21 3l-6.8 18-4-7.2L3 9.8 21 3z';
const SAVE = 'M18.5 21 12 16.4 5.5 21V4.5A1.5 1.5 0 0 1 7 3h10a1.5 1.5 0 0 1 1.5 1.5z';

/** Un posteo de Instagram con carrusel para deslizar. */
function InstagramPost({ account, post, onZoom }: { account: Account; post: Post; onZoom: (src: string) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = post.slides.length;

  const goTo = (i: number) => {
    const t = track.current;
    if (!t) return;
    const k = Math.max(0, Math.min(total - 1, i));
    t.scrollTo({ left: k * t.clientWidth, behavior: 'smooth' });
  };

  return (
    <article className="ig">
      <header className="ig-h">
        <Image className="ig-av" src={account.avatar} alt="" width={64} height={64} />
        <b>{account.name}</b>
        <span className="ig-more" aria-hidden="true">
          •••
        </span>
      </header>
      <div className="ig-media">
        <div
          className="ig-track"
          ref={track}
          tabIndex={0}
          onScroll={(e) => {
            const t = e.currentTarget;
            setIndex(Math.round(t.scrollLeft / Math.max(1, t.clientWidth)));
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') goTo(index + 1);
            if (e.key === 'ArrowLeft') goTo(index - 1);
          }}
        >
          {post.slides.map((src, k) => (
            <Image
              key={src}
              src={src}
              alt={`Slide ${k + 1} de ${total}`}
              width={900}
              height={1125}
              onClick={() => onZoom(src)}
            />
          ))}
        </div>
        {total > 1 && (
          <>
            <span className="ig-count">
              {index + 1}/{total}
            </span>
            {index > 0 && (
              <button className="ig-arrow l" type="button" aria-label="Slide anterior" onClick={() => goTo(index - 1)}>
                ‹
              </button>
            )}
            {index < total - 1 && (
              <button className="ig-arrow r" type="button" aria-label="Slide siguiente" onClick={() => goTo(index + 1)}>
                ›
              </button>
            )}
          </>
        )}
      </div>
      <div className="ig-actions">
        <span className="ig-ico">
          <Icon d={HEART} />
          <Icon d={COMMENT} />
          <Icon d={SEND} />
        </span>
        {total > 1 && (
          <span className="ig-dots" aria-hidden="true">
            {post.slides.map((s, k) => (
              <i key={s} className={k === index ? 'on' : undefined} />
            ))}
          </span>
        )}
        <span className="ig-ico r">
          <Icon d={SAVE} />
        </span>
      </div>
      {post.text && (
        <p className="ig-cap">
          <b>{account.name}</b> {post.text}
        </p>
      )}
    </article>
  );
}

/** Grilla de posteos de Instagram (máximo 3 por fila). */
export default function InstagramPosts({
  account,
  posts,
  caption,
  onZoom,
}: {
  account: Account;
  posts: Post[];
  caption?: string;
  onZoom: (src: string) => void;
}) {
  const cols = Math.min(posts.length, 3);
  return (
    <div>
      <div className={`ig-grid c${cols}`}>
        {posts.map((post) => (
          <InstagramPost key={post.slides[0]} account={account} post={post} onZoom={onZoom} />
        ))}
      </div>
      {caption && <div className="cap">{caption}</div>}
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Account, Post } from './InstagramPosts';

const HEART = 'M12 20.5s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1z';
const COMMENT = 'M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3z';
const SEND = 'M21 3 10.2 13.8M21 3l-6.8 18-4-7.2L3 9.8 21 3z';
const SAVE = 'M18.5 21 12 16.4 5.5 21V4.5A1.5 1.5 0 0 1 7 3h10a1.5 1.5 0 0 1 1.5 1.5z';

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Posteos de Instagram en un solo celular: se pasan de a uno, como en el feed. */
export default function PostPlayer({
  account,
  posts,
  caption,
  text,
}: {
  account: Account;
  posts: Post[];
  caption?: string;
  text?: string;
}) {
  // Todas las slides en fila, recordando a qué posteo pertenece cada una
  const flat = posts.flatMap((post, p) => post.slides.map((src, s) => ({ src, p, s })));
  const [index, setIndex] = useState(0);
  const total = flat.length;
  const current = flat[index];
  const post = posts[current.p];

  const go = (i: number) => setIndex(((i % total) + total) % total);

  return (
    <div className="stp rev">
      <div className="phone">
        <div
          className="phone-screen feed"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            go(e.clientX - r.left < r.width * 0.35 ? index - 1 : index + 1);
          }}
        >
          <div className="feed-top">
            <Image className="ig-av" src={account.avatar} alt="" width={64} height={64} />
            <b>{account.name}</b>
            <span className="ig-more" aria-hidden="true">
              •••
            </span>
          </div>
          <div className="feed-media">
            <div className="feed-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {flat.map((it, k) => (
                <Image
                  key={it.src}
                  src={it.src}
                  alt={`Posteo ${it.p + 1}, slide ${it.s + 1}`}
                  width={900}
                  height={1125}
                  loading={k <= 1 ? 'eager' : 'lazy'}
                  draggable={false}
                />
              ))}
            </div>
            {post.slides.length > 1 && (
              <span className="ig-count">
                {current.s + 1}/{post.slides.length}
              </span>
            )}
          </div>
          <div className="ig-actions">
            <span className="ig-ico">
              <Icon d={HEART} />
              <Icon d={COMMENT} />
              <Icon d={SEND} />
            </span>
            {post.slides.length > 1 ? (
              <span className="ig-dots" aria-hidden="true">
                {post.slides.map((s, k) => (
                  <i key={s} className={k === current.s ? 'on' : undefined} />
                ))}
              </span>
            ) : (
              <span />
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
        </div>
      </div>
      <div className="stp-side">
        {caption && <div className="lab">{caption}</div>}
        {text && <p>{text}</p>}
        <div className="stp-thumbs posts">
          {flat.map((it, k) => (
            <button
              key={it.src}
              type="button"
              className={k === index ? 'on' : undefined}
              aria-label={`Ver posteo ${it.p + 1}, slide ${it.s + 1}`}
              onClick={() => go(k)}
            >
              <Image src={it.src} alt="" width={240} height={300} loading="lazy" />
            </button>
          ))}
        </div>
        <div className="sl-n">
          <span className="cap">
            Posteo {current.p + 1} de {posts.length}
            {post.slides.length > 1 ? ` · slide ${current.s + 1} de ${post.slides.length}` : ''}
          </span>
          <div>
            <button type="button" aria-label="Anterior" onClick={() => go(index - 1)}>
              ←
            </button>
            <button type="button" aria-label="Siguiente" onClick={() => go(index + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

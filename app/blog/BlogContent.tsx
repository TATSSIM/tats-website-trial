'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import PostCard, { postDate } from '@/components/PostCard';
import type { PostMeta } from '@/lib/posts';

export default function BlogContent({ posts }: { posts: PostMeta[] }) {
  const [active, setActive] = useState('All');
  const categories = ['All', ...new Set(posts.map(p => p.category))];
  const [first, ...rest] = active === 'All' ? posts : posts.filter(p => p.category === active);

  return (
    <>
      <div className="page-hero">
        <div>
          <span className="section-label">Insights &amp; Guidance</span>
          <h1 className="section-title">The TATS Blog.</h1>
          <p className="section-body" style={{ maxWidth: 440 }}>
            Bulletins from our cadets, training guides and life on campus.
          </p>
        </div>
      </div>

      <section className="page-section" style={{ paddingTop: 32 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="post-filter">
            {categories.map(c => (
              <button key={c} type="button" aria-pressed={c === active} onClick={() => setActive(c)}>{c}</button>
            ))}
          </div>

          <article className="route prog post-lead">
            <div className="route-photo">
              <Image src={first.cover} alt={first.alt} fill priority sizes="(max-width: 760px) 100vw, 730px" />
            </div>
            <div className="route-text">
              <p className="post-meta">{first.category} · {postDate(first.date)}</p>
              <h2>{first.title}</h2>
              <p>{first.excerpt}</p>
              <Link href={`/blog/${first.slug}`} className="btn-ghost">Read it</Link>
            </div>
          </article>

          <div className="post-grid">
            {rest.map(p => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0, paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <div style={{ flex: 1 }}>
              <h3>Have a question we haven&apos;t covered?</h3>
              <p>Every Friday, 7 PM IST. Join our free webinar and ask anything, live.</p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Free Webinar
            </a>
            <ApplyScreeningButton />
          </div>
        </div>
      </section>
    </>
  );
}

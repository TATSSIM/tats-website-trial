import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import PostCard, { postDate } from '@/components/PostCard';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import { breadcrumbSchema, canonical, ORG_NAME, SITE_URL } from '@/lib/seo';
import { getPost, getPosts } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: 'article', title: p.title, description: p.excerpt, url: `/blog/${p.slug}`, publishedTime: p.date, images: [p.cover] },
  };
}

const bold = (t: string): ReactNode[] =>
  t.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s));

/* Handles what the posts use: ## heading, - list, > quote, **bold**, ![caption](path WIDTHxHEIGHT). */
function block(b: string, i: number) {
  const img = b.match(/^!\[(.*?)\]\((\S+) (\d+)x(\d+)\)$/);
  if (img) {
    const [, cap, src, w, h] = img;
    return (
      <figure key={i} className={+w < +h * 1.2 ? 'tall' : undefined}>
        <Image src={src} alt={cap} width={+w} height={+h} sizes="(max-width: 760px) 100vw, 760px" />
        <figcaption>{cap}</figcaption>
      </figure>
    );
  }
  if (b.startsWith('## ')) return <h2 key={i}>{b.slice(3)}</h2>;
  if (b.startsWith('> ')) return <blockquote key={i}>{b.slice(2)}</blockquote>;
  if (b.startsWith('- ')) return <ul key={i}>{b.split('\n').map(l => <li key={l}>{bold(l.slice(2))}</li>)}</ul>;
  return <p key={i}>{bold(b)}</p>;
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  const others = getPosts().filter(p => p.slug !== post.slug);
  const more = [...others.filter(p => p.category === post.category), ...others.filter(p => p.category !== post.category)].slice(0, 2);

  return (
    <InnerPageLayout>
      <JsonLd data={[
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
        {
          '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
          image: `${SITE_URL}${post.cover}`, datePublished: post.date, mainEntityOfPage: canonical(`/blog/${post.slug}`),
          publisher: { '@type': 'EducationalOrganization', name: ORG_NAME },
        },
      ]} />

      <article className="post">
        <header>
          <Link href="/blog" className="post-back">All posts</Link>
          <h1>{post.title}</h1>
          <p className="post-meta">{post.category} · {postDate(post.date)} · {post.minutes} min read</p>
        </header>
        <div className="post-cover">
          <Image src={post.cover} alt={post.alt} fill priority sizes="(max-width: 760px) 100vw, 760px" />
        </div>
        <div className="post-body">
          {post.body.split(/\n{2,}/).map(block)}
          {post.pdf && (
            <a href={post.pdf} target="_blank" rel="noopener noreferrer" className="btn-primary">Read the full bulletin (PDF)</a>
          )}
        </div>
      </article>

      <section className="page-section" style={{ paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <h2 className="section-title">Read next</h2>
          <div className="post-grid" style={{ marginTop: 0, marginBottom: 64 }}>
            {more.map(p => <PostCard key={p.slug} post={p} />)}
          </div>
          <div className="cta-banner rv">
            <div style={{ flex: 1 }}>
              <h3>Thinking about flying?</h3>
              <p>Every Friday, 7 PM IST. Join our free webinar and ask anything, live.</p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">Book Free Webinar</a>
            <ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

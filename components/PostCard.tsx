import Link from 'next/link';
import Image from 'next/image';
import type { PostMeta } from '@/lib/posts';

export function postDate(date: string) {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`}>
        <div className="post-photo">
          <Image src={post.cover} alt={post.alt} fill sizes="(max-width: 700px) 100vw, 500px" />
        </div>
        <p className="post-meta">{post.category} · {postDate(post.date)}</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </Link>
    </article>
  );
}

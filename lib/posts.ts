import fs from 'fs';
import path from 'path';

/* Blog posts live in content/blog, one .md file each. Runs at build time only. */
export type PostMeta = {
  slug: string; title: string; date: string; category: string;
  excerpt: string; cover: string; alt: string; pdf?: string; minutes: number;
};

const DIR = path.join(process.cwd(), 'content/blog');

export function getPost(slug: string): PostMeta & { body: string } {
  const raw = fs.readFileSync(path.join(DIR, `${slug}.md`), 'utf8').replace(/\r\n/g, '\n');
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
  const meta = Object.fromEntries(head.split('\n').map(l => {
    const i = l.indexOf(': ');
    return [l.slice(0, i), l.slice(i + 2)];
  })) as Omit<PostMeta, 'slug' | 'minutes'>;
  return { ...meta, slug, minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)), body: body.trim() };
}

export function getPosts(): PostMeta[] {
  return fs.readdirSync(DIR)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const { body: _body, ...meta } = getPost(f.replace(/\.md$/, ''));
      return meta;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

import type { Metadata } from 'next';
import InnerPageLayout from '@/components/InnerPageLayout';
import BlogContent from './BlogContent';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';
import { getPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'TATS Bulletins, pilot training guides, DGCA medical requirements and life at The Aviator Training School in Trivandrum.',
  alternates: { canonical: '/blog' },
};

export default function Blog() {
  return (
    <InnerPageLayout>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
      <BlogContent posts={getPosts()} />
    </InnerPageLayout>
  );
}

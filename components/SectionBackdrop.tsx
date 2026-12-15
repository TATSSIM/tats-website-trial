'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '@/lib/basePath';

/* Real footage behind a section. Loads only when near the viewport, plays only
   while visible (saves battery on phones), and falls back to the still poster
   when the visitor prefers reduced motion. */
export default function SectionBackdrop({ name, tone = 'dusk', position = 'center' }: {
  name: 'bg-dusk' | 'bg-climb' | 'bg-golden' | 'bg-horizon';
  tone?: 'dusk' | 'sky' | 'gold';
  position?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute('src')) v.src = withBasePath(`/videos/${name}.mp4`);
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, [name]);

  return (
    <div className={`sec-bg sec-bg-${tone}`} aria-hidden="true">
      <video
        ref={ref}
        muted loop playsInline preload="none"
        poster={withBasePath(`/images/${name}-poster.jpg`)}
        style={{ objectPosition: position }}
      />
      <div className="sec-bg-tint" />
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '@/lib/basePath';

export type Scene = 'bg-horizon' | 'bg-climb' | 'bg-golden' | 'bg-dusk' | 'hero-night';

/* Real footage behind a section. Loads only near the viewport, plays only while
   visible. Stays a still photo for reduced-motion and data-saver visitors. */
export default function SectionBackdrop({ name, className = '', position = 'center' }: {
  name: Scene; className?: string; position?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const phone = window.matchMedia('(max-width: 760px)').matches;
    const file = name === 'hero-night' ? (phone ? 'hero-night-phone' : name) : (phone ? name : `${name}-hd`);
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) v.src = withBasePath(`/videos/${file}.mp4`);
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    }, { rootMargin: '200px 0px' });
    obs.observe(v);
    return () => obs.disconnect();
  }, [name]);

  return (
    <div className={`scene ${className}`} aria-hidden="true">
      <video ref={ref} muted loop playsInline preload="none"
        poster={withBasePath(`/images/${name}-poster.jpg`)} style={{ objectPosition: position }} />
    </div>
  );
}

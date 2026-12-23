'use client';

import { usePathname } from 'next/navigation';
import Nav from './Nav';
import Footer from './Footer';
import SectionBackdrop, { type Scene } from './SectionBackdrop';
import { ScrollReveal, QuickContact, BackToTop } from './PageClient';

/* Each page flies in its own light. */
const SCENES: [string, Scene][] = [
  ['/programs', 'bg-climb'],
  ['/why-tats', 'bg-golden'],
  ['/flight-partners', 'bg-dusk'],
  ['/journey', 'bg-golden'],
  ['/gallery', 'bg-climb'],
  ['/contact', 'hero-night'],
];

export default function InnerPageLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const scene = SCENES.find(([p]) => path.startsWith(p))?.[1] ?? 'bg-horizon';

  return (
    <>
      <ScrollReveal />
      <QuickContact />
      <BackToTop />
      <SectionBackdrop key={scene} name={scene} className="inner-scene" />
      <Nav />
      <main className="inner-main">
        {children}
        <Footer />
      </main>
    </>
  );
}

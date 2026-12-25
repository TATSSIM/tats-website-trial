'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import { withBasePath } from '@/lib/basePath';

const WEBINAR = 'https://webinar.theaviatortraining.com/#webinar-registration';
const WHATSAPP = 'https://wa.me/916282585548?text=Hi%2C%20I%27m%20interested%20in%20TATS%20programmes';

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/why-tats', label: 'Why TATS' },
  { href: '/flight-partners', label: 'Flight partners' },
  { href: '/journey', label: 'Journey' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const PROGRAMS = [
  { href: '/programs/atpl-integrated', label: 'TATS 120 ATPL Integrated', note: 'From the start · 23 months' },
  { href: '/programs/fly-direct', label: 'Fly Direct', note: 'DGCA papers cleared · 15 months' },
  { href: '/programs/ac-48', label: 'AC 48', note: 'PPL in Serbia' },
];

export default function Nav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenu(false); setDrop(false); }, [pathname]);

  useEffect(() => {
    const away = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDrop(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrop(false); setMenu(false); } };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  const here = (href: string) => (pathname.startsWith(href) ? 'page' as const : undefined);

  return (
    <header className={`nav${solid || menu ? ' nav-solid' : ''}`}>
      <div className="nav-in">
        <Link href="/" className="nav-logo" aria-label="The Aviator Training School, home">
          <Image src={withBasePath('/images/logo-full.png')} alt="" width={100} height={44} priority />
        </Link>

        <nav className="nav-links" aria-label="Main">
          <ul>
            <li ref={dropRef} className="nav-drop" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <Link href="/programs" aria-current={here('/programs')}>Programs</Link>
              <button aria-label="Show programs" aria-expanded={drop} onClick={() => setDrop(d => !d)}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 3.5 5 6.5 8 3.5" /></svg>
              </button>
              <div className={`nav-panel${drop ? ' open' : ''}`}>
                {PROGRAMS.map(p => (
                  <Link key={p.href} href={p.href} aria-current={here(p.href)}>{p.label}<small>{p.note}</small></Link>
                ))}
              </div>
            </li>
            {LINKS.map(l => (
              <li key={l.href}><Link href={l.href} aria-current={here(l.href)}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="nav-cta">
          <a href={WEBINAR} target="_blank" rel="noopener noreferrer" className="btn-primary">Book webinar</a>
          <ApplyScreeningButton label="Apply" />
        </div>

        <button className="nav-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(m => !m)}>
          <span /><span />
        </button>
      </div>

      <div data-lenis-prevent className={`nav-sheet${menu ? ' open' : ''}`} aria-hidden={!menu} inert={!menu ? true : undefined}>
        <nav aria-label="Mobile">
          {PROGRAMS.map(p => (
            <Link key={p.href} href={p.href} className="nav-sheet-prog" aria-current={here(p.href)}>{p.label}<small>{p.note}</small></Link>
          ))}
          <div className="nav-sheet-rest">
            <Link href="/">Home</Link>
            {LINKS.map(l => <Link key={l.href} href={l.href} aria-current={here(l.href)}>{l.label}</Link>)}
          </div>
        </nav>
        <div className="nav-sheet-cta">
          <a href={WEBINAR} target="_blank" rel="noopener noreferrer" className="btn-primary">Book free webinar</a>
          <ApplyScreeningButton />
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp us</a>
          <a href="tel:+916282585548" className="nav-sheet-tel">+91 62825 85548</a>
        </div>
      </div>
    </header>
  );
}

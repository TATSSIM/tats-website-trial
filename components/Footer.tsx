'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import SectionBackdrop from '@/components/SectionBackdrop';
import { ApplyScreeningButton } from '@/components/ScreeningModal';

const SOCIAL = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/theaviatortrainingschool/',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@theaviatortrainingschool',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/916282585548?text=Hi%2C%20I%27m%20interested%20in%20TATS%20programmes',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 foot-band" style={{ background: '#05080f' }}>
      <SectionBackdrop name="bg-horizon" tone="dusk" position="center top" />
      <div className="px-[5%]">
        <div className="foot-cta">
          <h2>Ready for <b>takeoff</b>?</h2>
          <p>Join a free Friday webinar or apply for screening. Our team replies on WhatsApp the same day.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">Book Free Webinar</a>
            <ApplyScreeningButton />
          </div>
        </div>
      </div>
      <div className="foot-main py-12 px-[5%]">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-10">

        {/* Brand */}
        <div>
          <span
            className="text-[1.10rem] font-semibold tracking-[3px] block mb-3"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', color: 'var(--gold)' }}
          >
            THE AVIATOR TRAINING SCHOOL
          </span>
          <p className="text-[.92rem] leading-7 mt-1 mb-4 max-w-[230px]" style={{ color: 'rgba(255,255,255,.80)' }}>
            Excellence through evidence. India&apos;s most transparent aviation training institute.
          </p>

          {/* Tags */}
          <div className="flex gap-1.5 flex-wrap mb-5">
            {['EASA Pathway', 'Evidence Based Training'].map(tag => (
              <span key={tag}
                className="text-[.74rem] font-bold tracking-[1px] px-2 py-0.5 rounded"
                style={{ background: 'rgba(212,175,55,0.07)', color: 'var(--gold)', border: '1px solid rgba(212,175,55,0.15)' }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-2.5">
            {SOCIAL.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex items-center justify-center transition-all duration-300"
                style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'rgba(255,255,255,.04)',
                  border: '1px solid rgba(255,255,255,.08)',
                  color: 'rgba(255,255,255,.70)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--gold)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(212,175,55,.35)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(212,175,55,.07)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.4)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,.08)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.04)';
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-[.74rem] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: 'var(--gold)' }}>
            Programs
          </h4>
          <ul className="list-none flex flex-col gap-2">
            {[
              { href: '/programs/atpl-integrated',  label: 'TATS 120 ATPL Integrated' },
              { href: '/programs/fly-direct',       label: 'Fly Direct' },
              { href: '/programs/ac-48',            label: 'AC 48 (PPL Serbia)' },
            ].map(l => (
              <li key={l.href}>
                <Link href={l.href}
                  className="text-[.92rem] no-underline transition-colors"
                  style={{ color: 'rgba(255,255,255,.80)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.48)'; }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-[.74rem] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: 'var(--gold)' }}>
            Company
          </h4>
          <ul className="list-none flex flex-col gap-2">
            {[
              { href: '/about',    label: 'About Us'  },
              { href: '/why-tats', label: 'Why TATS'  },
              { href: '/journey',  label: 'Journey'   },
              { href: '/gallery',  label: 'Gallery'   },
              { href: '/blog',     label: 'Blog'      },
              { href: '/careers',  label: 'Careers'   },
              { href: '/contact',  label: 'Contact'   },
            ].map(l => (
              <li key={l.href}>
                <Link href={l.href}
                  className="text-[.92rem] no-underline transition-colors"
                  style={{ color: 'rgba(255,255,255,.80)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.48)'; }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[.74rem] font-bold tracking-[2.5px] uppercase mb-3" style={{ color: 'var(--gold)' }}>
            Contact
          </h4>
          <div className="flex flex-col gap-2.5">
            {[
              { icon: <MapPin size={13} strokeWidth={1.75} />, label: '3rd Floor, Mall of Travancore, Opposite TRV Int\'l Airport, Kerala 695024' },
              { icon: <MapPin size={13} strokeWidth={1.75} />, label: 'TATS Command Center — 1st Floor, Terminal Plaza, Bypass Road, Opposite Airport Bridge Road, Chacka, Kerala 695024', href: 'https://share.google/T135ouocIg1VerjCN' },
              { icon: <Phone size={13} strokeWidth={1.75} />,  label: '+91 62829 95979', href: 'tel:+916282995979' },
              { icon: <Phone size={13} strokeWidth={1.75} />,  label: '+91 62825 85548', href: 'tel:+916282585548' },
              { icon: <Mail size={13} strokeWidth={1.75} />,   label: 'info@theaviatortraining.com', href: 'mailto:info@theaviatortraining.com' },
            ].map((c, i) => (
              <div key={i} className="flex gap-2 text-[.92rem] items-start leading-relaxed" style={{ color: 'rgba(255,255,255,.80)' }}>
                <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 1 }}>{c.icon}</span>
                {c.href ? (
                  <a href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{ color: 'rgba(255,255,255,.80)', textDecoration: 'none' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.55)'; }}
                  >{c.label}</a>
                ) : (
                  <span>{c.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 pt-5 border-t" style={{ borderColor: 'rgba(255,255,255,.03)' }}>
        <p className="text-[.78rem]" style={{ color: 'rgba(255,255,255,.80)' }}>
          © 2024–{new Date().getFullYear()} The Aviator Training School. All rights reserved.
        </p>
        <p className="text-[.78rem]" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontStyle: 'italic', color: 'rgba(212,175,55,.24)' }}>
          Every Friday 7 PM IST — Free Webinar
        </p>
      </div>
      </div>
    </footer>
  );
}

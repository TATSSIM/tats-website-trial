import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import Link from 'next/link';
import InnerPageLayout from '@/components/InnerPageLayout';
import { withBasePath } from '@/lib/basePath';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Programmes | The Aviator Training School',
  description: 'Three pathways: TATS 120 ATPL Integrated, Fly Direct and AC 48, a PPL pathway in Serbia.',
  alternates: { canonical: '/programs' },
};

const programs = [
  {
    id: 'atpl-integrated',
    icon: '⭐',
    name: 'TATS 120 ATPL Integrated',
    subtitle: '23 months · ATPL theory in India',
    duration: '23 months',
    target: 'Beginners who prefer completing ATPL theory in India',
    outcomes: ['Full EASA ATPL theory (960 hrs) completed in India', '14 ATPL subjects completed before Poland', 'Depart and fly immediately upon arrival', 'DGCA Conversion Support', 'MCC Certificate'],
    img: withBasePath('/images/classroom-session.jpg'),
    desc: 'CPL Program – EASA. All 960 theory hours in India, then fly in Poland.',
    brochure: '/brochures/TATS-120-ATPL-Integrated-Brochure.pdf',
  },
  {
    id: 'fly-direct',
    icon: '⚡',
    badge: 'DGCA-Cleared',
    badgeStyle: { background: 'rgba(212,175,55,.08)', color: 'var(--gold)' },
    name: 'Fly Direct',
    subtitle: '15 months · Integrated ATPL',
    duration: '15 months',
    target: 'Candidates who have cleared Meteorology, Navigation and Regulation',
    outcomes: ['204 flight hrs + 41 simulator hrs', 'EASA CPL(A) + Multi-Engine IR', '100% EASA ATPL theory in India', '20 hrs simulator pre-training', 'EASA to DGCA licence conversion support'],
    img: withBasePath('/images/batch2-dispatch.jpg'),
    desc: 'CPL Program – EASA. Already cleared Met, Nav and Regulations? Theory in India, then fly in Poland.',
    brochure: '/brochures/Fly-Direct-Brochure.pdf',
  },
  {
    id: 'ac-48',
    icon: '🛩',
    badge: 'PPL · Serbia',
    badgeStyle: { background: 'rgba(212,175,55,.08)', color: 'var(--gold)' },
    name: 'AC 48',
    subtitle: 'PPL pathway · Serbia',
    duration: '3-month flying window',
    target: 'Working professionals, including those based in the Middle East',
    outcomes: ['Private Pilot Licence (PPL)', '9 subjects via Evionica online training', '10 hrs simulator training included', 'Flight training in Serbia (April–September)', 'First step towards a CPL'],
    img: withBasePath('/images/serbia.jpg'),
    desc: 'A PPL for working professionals. Study online, fly in Serbia.',
  },
];

export default function ProgramsIndex() {
  return (
    <InnerPageLayout>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Programmes', path: '/programs' },
        ])}
      />
      <div className="page-hero">
        <div>
          <span className="section-label">Our Programmes</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', fontWeight: 300 }}>
            Three Pathways.<br />
            <strong>One Standard.</strong>
          </h1>
        </div>
      </div>

      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 56, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <p className="section-body rv" style={{ maxWidth: 600, marginBottom: 40 }}>
            Starting from zero or with DGCA papers cleared, there is a route for you. Poland training is with our partner school, <strong>Goldwings Flight Academy</strong>.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {programs.map((prog, i) => (
              <div key={prog.id} className={`rv d${(i % 3) + 1} md-grid-1`} style={{
                display: 'grid', gridTemplateColumns: '7fr 3fr',
                background: 'rgba(10,14,20,.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,.045)',
                borderRadius: 3, overflow: 'hidden',
                transition: 'border-color .3s, transform .3s',
              }}>
                {/* Image */}
                <div style={{
                  backgroundImage: `url(${prog.img})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  minHeight: 260,
                  boxShadow: 'inset -40px 0 36px -26px rgba(10,14,20,.95)',
                }} />
                {/* Content */}
                <div style={{ padding: '28px 28px' }}>
                  {prog.badge && (
                  <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '.66rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', padding: '2px 8px', borderRadius: 3, ...prog.badgeStyle }}>
                      {prog.badge}
                    </span>
                  </div>
                  )}
                  <h2 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.40rem', fontWeight: 600, marginBottom: 4 }}>
                    {prog.name}
                  </h2>
                  <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.80)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 12 }}>
                    {prog.subtitle}
                  </p>
                  <p style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.7, marginBottom: 14 }}>
                    {prog.desc}
                  </p>
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ fontSize: '.66rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>
                      Outcomes
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '4px 12px' }}>
                      {prog.outcomes.map(o => (
                        <li key={o} style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.80)', display: 'flex', gap: 5 }}>
                          <span style={{ color: 'var(--gold)' }}>—</span> {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Link href={`/programs/${prog.id}`} className="btn-primary" style={{ fontSize: '.78rem', padding: '10px 20px' }}>
                      Full Programme Details →
                    </Link>
                    {'brochure' in prog && prog.brochure && (
                      <a href={withBasePath(prog.brochure)} download className="btn-ghost btn-brochure" style={{ fontSize: '.78rem', padding: '10px 20px' }}>
                        Download Brochure (PDF) ↓
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at TATS strip */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0, paddingBottom: 40, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="eyebrow-pill rv">Beyond The Syllabus</span>
          <h2 className="section-title rv" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 300, margin: '10px 0 28px' }}>
            Every pathway ends the same way — <strong>in the air.</strong>
          </h2>
          <div className="md-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { img: '/images/staff-team.jpg', caption: 'Ground school, taught by airline-experienced faculty' },
              { img: '/images/batch3-dispatch.jpg', caption: 'Every batch sent off as a cohort, not a headcount' },
              { img: '/images/serbia-grp.jpg', caption: 'Flying across Poland and Serbia, hours logged from day one' },
            ].map((item, i) => (
              <div key={item.img} className={`rv d${i + 1}`} style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,.045)' }}>
                <div style={{ backgroundImage: `url(${withBasePath(item.img)})`, backgroundSize: 'cover', backgroundPosition: 'center', height: 220 }} />
                <div style={{ padding: '12px 16px 16px', background: 'rgba(10,14,20,.9)' }}>
                  <p style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.6 }}>{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <span style={{ fontSize: '2.40rem' }}>❓</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.50rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Not sure which programme is right for you?
              </h3>
              <p style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7, maxWidth: 480 }}>
                Join our free webinar, Fridays 7 PM IST. We’ll help you decide.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Webinar ↗
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

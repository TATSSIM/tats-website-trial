import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import Link from 'next/link';
import Image from 'next/image';
import InnerPageLayout from '@/components/InnerPageLayout';
import { withBasePath } from '@/lib/basePath';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Programmes',
  description: 'Three pathways: TATS 120 ATPL Integrated, Fly Direct and AC 48, a PPL pathway in Serbia.',
  alternates: { canonical: '/programs' },
};

const programs = [
  {
    id: 'atpl-integrated',
    name: 'TATS 120 ATPL Integrated',
    subtitle: '23 months · ATPL theory in India',
    outcomes: ['Full EASA ATPL theory (960 hrs) completed in India', '14 ATPL subjects completed before Poland', 'Depart and fly immediately upon arrival', 'DGCA Conversion Support', 'MCC Certificate'],
    img: withBasePath('/images/classroom-session.jpg'),
    desc: 'CPL Program – EASA. All 960 theory hours in India, then fly in Poland.',
    brochure: '/brochures/TATS-120-ATPL-Integrated-Brochure.pdf',
  },
  {
    id: 'fly-direct',
    name: 'Fly Direct',
    subtitle: '15 months · Integrated ATPL',
    outcomes: ['204 flight hrs + 41 simulator hrs', 'EASA CPL(A) + Multi-Engine IR', '100% EASA ATPL theory in India', '20 hrs simulator pre-training', 'EASA to DGCA licence conversion support'],
    img: withBasePath('/images/batch2-dispatch.jpg'),
    desc: 'CPL Program – EASA. Already cleared Met, Nav and Regulations? Theory in India, then fly in Poland.',
    brochure: '/brochures/Fly-Direct-Brochure.pdf',
  },
  {
    id: 'ac-48',
    name: 'AC 48',
    subtitle: 'PPL pathway · Serbia',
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
          <h1 className="section-title">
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {programs.map(prog => (
              <article key={prog.id} className="route prog rv">
                <div className="route-photo">
                  <Image src={prog.img} alt="" fill sizes="(max-width: 960px) 100vw, 760px" />
                </div>
                <div className="route-text">
                  <h2>{prog.name}</h2>
                  <p className="prog-time">{prog.subtitle}</p>
                  <p>{prog.desc}</p>
                  <ul>{prog.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
                  <div className="prog-actions">
                    <Link href={`/programs/${prog.id}`} className="btn-primary">See the programme</Link>
                    {prog.brochure && <a href={withBasePath(prog.brochure)} download className="btn-ghost btn-brochure">Brochure (PDF)</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Life at TATS strip */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0, paddingBottom: 40, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="eyebrow-pill rv">Beyond The Syllabus</span>
          <h2 className="section-title rv" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '10px 0 28px' }}>
            Every pathway ends the same way — <strong>in the air.</strong>
          </h2>
          <div className="md-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { img: '/images/staff-team.jpg', caption: 'Ground school, taught by airline-experienced faculty' },
              { img: '/images/batch3-dispatch.jpg', caption: 'Every batch sent off as a cohort, not a headcount' },
              { img: '/images/serbia-grp.jpg', caption: 'Flying across Poland and Serbia, hours logged from day one' },
            ].map((item, i) => (
              <div key={item.img} className={`rv d${i + 1}`} style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)', background: '#17191d' }}>
                <div className="tile-photo"><Image src={item.img} alt="" fill sizes="(max-width: 960px) 100vw, 340px" /></div>
                <div style={{ padding: '12px 16px 16px', background: '#17191d' }}>
                  <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.6 }}>{item.caption}</p>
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
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '1.23rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Not sure which programme is right for you?
              </h3>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7, maxWidth: 480 }}>
                Join our free webinar, Fridays 7 PM IST. We’ll help you decide.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Webinar
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

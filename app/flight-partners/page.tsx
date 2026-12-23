import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import Link from 'next/link';
import Image from 'next/image';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import YouTubeFacade from '@/components/YouTubeFacade';
import { withBasePath } from '@/lib/basePath';
import { breadcrumbSchema, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Goldwings Flight Academy & National Aviation Academy Vršac | TATS Flight Partners',
  description: 'TATS flight training partners: Goldwings Flight Academy, Poland, and the National Aviation Academy, Vršac, Serbia, with weekly oversight.',
  alternates: { canonical: '/flight-partners' },
};

const VIDEOS = {
  poland: { ytId: 'Ry0SDEny5lY', title: 'The ATPL Integrated Program — Why TATS120 Trains in Poland' },
  vrsac:  { ytId: 'Oj56YDQKrUs', title: 'How TATS Choose the Best Global Pathways for Our Pilot Cadets | Serbia Visit' },
};

function videoSchema(v: { ytId: string; title: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.title,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.ytId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${v.ytId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.ytId}`,
    publisher: { '@type': 'EducationalOrganization', name: 'The Aviator Training School', url: SITE_URL },
  };
}

export default function FlightPartners() {
  return (
    <InnerPageLayout>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Flight Partners', path: '/flight-partners' }]),
          videoSchema(VIDEOS.poland),
          videoSchema(VIDEOS.vrsac),
        ]}
      />

      <div className="page-hero">
        <div>
          <span className="section-label">Where Our Cadets Fly</span>
          <h1 className="section-title">
            Flight Training<br />
            <strong>Partners.</strong>
          </h1>
          <p
            style={{ fontSize: '1.04rem', color: 'rgba(255,255,255,.80)', marginTop: 8, maxWidth: 560, lineHeight: 1.8 }}>We work with both academies ourselves and follow every cadet weekly on Flight Logger.</p>
        </div>
      </div>

      {/* ── Goldwings — Primary ── */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 40 }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.94rem', fontWeight: 700, padding: '3px 10px', borderRadius: 0, background: 'rgba(212,175,55,.1)', color: 'var(--gold)', display: 'inline-block', marginBottom: 14 }}>
              Primary Partner
            </span>
            <h2 className="section-title rv d1">Goldwings Flight Academy.<br /><strong>Poland.</strong></h2>
            <p className="section-body rv d2">
              An <strong>EASA Approved Training Organisation</strong> in Warsaw and Kraków, where our ATPL Integrated and Fly Direct cadets fly.
            </p>
            <p className="section-body rv d3">
              Flight training designed together with Goldwings: a championship record in aerobatic and precision flying, and 17+ years of training airline-ready pilots. Capt. Dragan Ivanovich, our Board Advisor, oversees quality.
            </p>
            <div className="rv d4" style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/programs/atpl-integrated" className="btn-ghost">TATS 120 ATPL Integrated</Link>
              <Link href="/programs/fly-direct" className="btn-ghost">Fly Direct</Link>
            </div>
          </div>
          <div className="rv d2">
            <div style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)', marginBottom: 14 }}>
              <div style={{ background: '#0a1a3c', height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Image
                  src={withBasePath('/images/goldwings-logo.jpg')}
                  alt="Goldwings Flight Academy official logo"
                  width={180}
                  height={180}
                  style={{ borderRadius: 0, width: 180, height: 180 }}
                />
              </div>
              <div style={{ padding: '10px 16px 14px', background: '#17191d' }}>
                <p style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: 3 }}>Goldwings Flight Academy</p>
                <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.80)' }}>EASA ATO · Warsaw &amp; Kraków, Poland</p>
              </div>
            </div>
            <div style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)' }}>
              <YouTubeFacade ytId={VIDEOS.poland.ytId} title={VIDEOS.poland.title} />
              <div style={{ padding: '10px 16px 14px', background: '#17191d' }}>
                <p style={{ fontSize: '0.94rem', fontWeight: 600 }}>{VIDEOS.poland.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stat strip */}
      <div style={{ padding: '0 5.5% 56px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div className="stat-strip rv">
            {[
              { label: 'EASA Approved Training Organisation' },
              { label: 'Warsaw & Kraków Bases' },
              { label: 'Weekly Flight Logger Oversight' },
            ].map(s => (
              <div key={s.label} className="stat-item" style={{ textAlign: 'center' }}>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fleet & Facilities */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="eyebrow-pill rv">Fleet &amp; Facilities</span>
          <h2 className="section-title rv d1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '10px 0 28px' }}>
            A 17-aircraft fleet. <strong>Real airline outcomes.</strong>
          </h2>
          <div className="facts">
            {[
              {
                title: '17 Training Aircraft',
                desc: 'Cessna 152 (×3) and Cessna 172 (×4) for single-engine VFR/IFR, AT-3 (×4) and Diamond DA-20, Diamond DA-42, Piper Seneca III, Piper Arrow V for multi-engine and advanced training, plus a Pilatus PC-12 NG for turboprop type rating.',
              },
              {
                title: 'Three Simulators',
                desc: 'A Diamond DA-42 FNPT II, a full-motion Cessna 182 FNPT II, and an Airbus A320 FNPT II for Multi-Crew Cooperation — the same JOC simulator training built into the TATS 120 ATPL Integrated syllabus.',
              },
              {
                title: 'Cold-Weather Flying',
                desc: 'Real winter flying on aircraft certified for known icing (FIKI).',
              },
              {
                title: 'In-House Maintenance',
                desc: 'In-house EASA Part-145 maintenance and CAMO approvals.',
              },
              {
                title: 'AOC Holder',
                desc: 'Holds an Air Operator Certificate as well.',
              },
              {
                title: '1,000+ Graduates',
                desc: 'Alumni fly for Ryanair, LOT, Wizz Air, Enter Air and Turkish Airlines.',
              },
            ].map(item => (
              <article key={item.title} className="rv">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.70)', marginTop: 16 }}>
            Fleet, simulator, and certification details sourced from Goldwings Flight Academy&apos;s official site, <a href="https://www.goldwings.pl/en/home" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,.80)' }}>goldwings.pl</a>.
          </p>
        </div>
      </section>

      <div className="gold-divider" />

      {/* ── Vršac — Secondary ── */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div className="rv d1" style={{ order: 2 }}>
            <div style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)', marginBottom: 14 }}>
              <Image
                src={withBasePath('/images/serbia-grp.jpg')}
                alt="TATS Batch 1 cadets at the National Aviation Academy, Vršac, Serbia"
                width={700}
                height={360}
                style={{ width: '100%', height: 300, objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '10px 16px 14px', background: '#17191d' }}>
                <p style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: 3 }}>National Aviation Academy</p>
                <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.80)' }}>Vršac, Serbia</p>
              </div>
            </div>
            <div style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)' }}>
              <YouTubeFacade ytId={VIDEOS.vrsac.ytId} title={VIDEOS.vrsac.title} />
              <div style={{ padding: '10px 16px 14px', background: '#17191d' }}>
                <p style={{ fontSize: '0.94rem', fontWeight: 600 }}>{VIDEOS.vrsac.title}</p>
              </div>
            </div>
          </div>
          <div style={{ order: 1 }}>
            <span style={{ fontSize: '0.94rem', fontWeight: 700, padding: '3px 10px', borderRadius: 0, background: 'rgba(212,175,55,.1)', color: 'var(--sky)', display: 'inline-block', marginBottom: 14 }}>
              Secondary Partner · Batch 1
            </span>
            <h2 className="section-title rv d2">National Aviation Academy.<br /><strong>Vršac, Serbia.</strong></h2>
            <p className="section-body rv d3">
              <strong>Batch 1 flies at the National Aviation Academy, Vršac, Serbia</strong>. Every cadet soloed in under 15 hours.
            </p>
            <p className="section-body rv d4">
              Followed weekly on Flight Logger, like every TATS partner.
            </p>
            <div className="rv d5" style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/journey" className="btn-ghost">Batch 1 Status</Link>
              <Link href="/gallery" className="btn-ghost">See The Gallery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet & Facilities — Vršac */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="eyebrow-pill rv">Fleet &amp; Facilities</span>
          <h2 className="section-title rv d1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', margin: '10px 0 28px' }}>
            A government-run academy. <strong>Decades of history.</strong>
          </h2>
          <div className="facts">
            {[
              {
                title: 'Cessna 172 Fleet + Piper Seneca',
                desc: 'A fleet of classic and G1000 glass-cockpit Cessna 172s for single-engine VFR/IFR training, plus the Piper PA-34 Seneca for multi-engine class training.',
              },
              {
                title: 'ALSIM FNPT II Simulator',
                desc: 'An ALSIM FNPT II flight training device for instrument and procedural training before cadets log real hours in the air.',
              },
              {
                title: 'Government-Owned Academy',
                desc: 'Operated by the SMATSA Aviation Academy (formerly Jat Airways Flight Academy) and owned by the Government of Serbia — a national training institution, not a private operator.',
              },
              {
                title: 'Five Hangars, Own Airfield',
                desc: 'Vršac Airfield (ICAO: LYVR) has five hangars, a dedicated classroom building, and a control tower — with three runways, including a 1,000m asphalt strip.',
              },
              {
                title: 'EASA Part-145 Certified',
                desc: 'The Academy’s Maintenance Department has held EASA Part-145 light-aircraft maintenance certification since 2005.',
              },
              {
                title: 'Batch 1’s Proving Ground',
                desc: 'Where TATS sent its very first cadets — every Batch 1 pilot soloed in under 15 hours, the result TATS now measures every batch against.',
              },
            ].map(item => (
              <article key={item.title} className="rv">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.70)', marginTop: 16 }}>
            Fleet and facility details sourced from the Academy&apos;s official site, <a href="https://www.vakademija.edu.rs" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,.80)' }}>vakademija.edu.rs</a>, and public airfield records.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '1.23rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Direct Partnerships. No Intermediary.
              </h3>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7, maxWidth: 480 }}>
                See how we oversee training at our Friday webinar.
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

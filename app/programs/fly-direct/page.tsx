import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import { JourneyTimeline, FLY_DIRECT_PHASES } from '@/components/ScrollStory';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import { withBasePath } from '@/lib/basePath';
import { breadcrumbSchema, courseSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Fly Direct | For DGCA-Cleared Candidates | The Aviator Training School',
  description: 'An Integrated ATPL pathway for candidates who have already cleared Meteorology, Navigation and Regulation. 100% of EASA ATPL theory in India, then flight training in Poland — 15 months to EASA CPL and Multi-Engine IR.',
  alternates: { canonical: '/programs/fly-direct' },
};

export default function FlyDirect() {
  return (
    <InnerPageLayout>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Programmes', path: '/programs' },
            { name: 'Fly Direct', path: '/programs/fly-direct' },
          ]),
          courseSchema({
            name: 'Fly Direct',
            description: 'An Integrated ATPL pathway for candidates who have already cleared Meteorology, Navigation and Regulation. 100% of EASA ATPL theory in India, then flight training in Poland.',
            path: '/programs/fly-direct',
            timeToComplete: 'P15M',
          }),
        ]}
      />
      <div className="page-hero">
        <div>
          <span className="section-label">Integrated ATPL Pathway</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', fontWeight: 300 }}>
            Fly Direct<br />
            <strong>CPL Program – EASA</strong>
          </h1>
          <div style={{ marginTop: 20 }}>
            <a href={withBasePath('/brochures/Fly-Direct-Brochure.pdf')} download className="btn-ghost btn-brochure">
              Download Brochure (PDF) ↓
            </a>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 5.5% 56px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div className="stat-strip rv">
            {[
              { n: '15', suf: ' months', label: 'Duration' },
              { n: '204', suf: '', label: 'Flight Hours' },
              { n: '41', suf: '', label: 'Simulator Hours' },
              { n: '21', suf: '', label: 'Jet Orientation (A320)' },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <span className="stat-number"><span data-count={s.n}>0</span>{s.suf}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo banner */}
      <div className="rv" style={{ padding: '0 5.5% 56px', position: 'relative', zIndex: 10 }}>
        <div style={{
          maxWidth: 1040, margin: '0 auto', borderRadius: 11, overflow: 'hidden',
          backgroundImage: `url(${withBasePath('/images/batch2-dispatch.jpg')})`,
          backgroundSize: 'cover', backgroundPosition: 'center', height: 340,
          display: 'flex', alignItems: 'flex-end', border: '1px solid rgba(255,255,255,.045)',
        }}>
          <div style={{ padding: '18px 24px', background: 'linear-gradient(to top, rgba(0,0,0,.75), transparent)', width: '100%' }}>
            <p style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.75)' }}>A Fly Direct cohort, ready to depart for Poland</p>
          </div>
        </div>
      </div>

      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0 }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }}>
          <div>
            <span className="section-label rv">Who This Is For</span>
            <h2 className="section-title rv d1">Already Cleared<br /><strong>DGCA Ground?</strong></h2>
            <p className="section-body rv d2">
              Cleared Meteorology, Navigation and Regulation (one RTR paper strongly recommended)? Join directly. <strong>100% of the 960-hour EASA ATPL theory is done in India</strong> while your visa is processed.
            </p>
            <p className="section-body rv d3">
              After screening: 2–3 weeks of pre-training (Principles of Flight, 20 hrs Cessna 172 simulator), then Poland.
            </p>
            <p className="section-body rv d4" style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.80)' }}>
              Not cleared Navigation? A good screening may earn you Navigation and RTR training as an add-on.
            </p>
          </div>
          <div className="rv d2">
            <div className="glass-panel" style={{ padding: '28px 24px' }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.20rem', fontWeight: 600, marginBottom: 16, color: 'var(--gold)' }}>
                Programme Pathway
              </h3>
              {[
                { step: '01', title: 'Academic Eligibility', desc: 'Met, Nav and Regulations cleared. One RTR paper strongly recommended.' },
                { step: '02', title: 'Screening Interview', desc: 'Your cleared subjects, plus a psychological assessment.' },
                { step: '03', title: 'Seat Reservation & LMS Access', desc: 'Confirm your seat and get learning system access.' },
                { step: '04', title: 'Mandatory Pre-Training', desc: '2–3 weeks: Principles of Flight and 20 hrs Cessna 172 simulator.' },
                { step: '05', title: 'EASA ATPL Theory in India', desc: 'All 960 hours in India while your visa is processed.' },
                { step: '06', title: 'Flight Training in Poland', desc: 'Goldwings, Warsaw & Kraków. 204 flight hrs + 41 simulator hrs.' },
              ].map(s => (
                <div key={s.step} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,.04)' }}>
                  <span style={{ fontFamily: 'var(--font-share-mono), monospace', fontSize: '.72rem', color: 'var(--gold)', opacity: .5, flexShrink: 0, marginTop: 2 }}>{s.step}</span>
                  <div>
                    <div style={{ fontSize: '.92rem', fontWeight: 600, marginBottom: 2 }}>{s.title}</div>
                    <div style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.80)' }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Polish CAA approval + Goldwings */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">EASA Training From India</span>
          <h2 className="section-title rv d1" style={{ marginBottom: 24 }}>Approved by the<br /><strong>Polish Civil Aviation Authority.</strong></h2>
          <div className="diff-grid">
            {[
              { title: 'Special Approval', desc: 'For EASA classes in India, taken by Polish instructors.' },
              { title: 'TATS Oversight', desc: 'TATS instructors oversee the whole training.' },
              { title: '100% From India', desc: 'Finish all the theory here, then go to Poland to fly.' },
              { title: 'Flying With Goldwings', desc: 'Designed with our partner school: a championship record in aerobatic and precision flying, and 17+ years of training airline-ready pilots.' },
            ].map((item, i) => (
              <div key={item.title} className={`diff-card rv d${i + 1}`}>
                <div className="diff-card-inner">
                <h3 style={{ fontSize: '.95rem', fontWeight: 600, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: '.96rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">On Completion</span>
          <h2 className="section-title rv d1" style={{ marginBottom: 24 }}>What You Leave<br /><strong>Poland With.</strong></h2>
          <div className="diff-grid">
            {[
              { title: 'EASA CPL + Multi-Engine IR', desc: 'Commercial Pilot Licence with Multi-Engine Instrument Rating.' },
              { title: 'A-UPRT', desc: 'Airplane Upset Prevention & Recovery Training.' },
              { title: 'MCC + JOC (A320)', desc: 'Multi-Crew Cooperation and 21 hours of Jet Orientation on a fixed-base Airbus A320 simulator.' },
              { title: 'International Cross-Country', desc: '5 hours of international cross-country flying as part of Instrument Rating training.' },
              { title: 'Cold Weather Operations', desc: 'Real winter flying exposure on FIKI-certified aircraft (Flight Into Known Icing).' },
              { title: 'LOFT', desc: 'Line Oriented Flight Training. Terms and conditions may apply at the signing of the Flight Training Agreement.' },
              { title: 'ELP & CAA Exams', desc: 'English Language Proficiency and CAA examinations cleared as part of the programme.' },
              { title: 'DGCA India Support', desc: 'Logbook alignment and documentation support for your DGCA India licence application on return.' },
            ].map((item, i) => (
              <div key={item.title} className={`diff-card rv d${(i % 4) + 1}`}>
                <h3 style={{ fontSize: '.96rem', fontWeight: 600, marginBottom: 5 }}>{item.title}</h3>
                <p style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      <section className="page-section" style={{ minHeight: 'auto', flexDirection: 'column' }}>
        <JourneyTimeline phases={FLY_DIRECT_PHASES} cta={null} />
      </section>

      <div className="gold-divider" />

      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <span style={{ fontSize: '2.40rem' }}>⚡</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.50rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Ready to Fly Direct?
              </h3>
              <p style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7 }}>
                Join the Friday webinar with your DGCA clearance details.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Webinar ↗
            </a>
<ApplyScreeningButton course="flydirect" />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

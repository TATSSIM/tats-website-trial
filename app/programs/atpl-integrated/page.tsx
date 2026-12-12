import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import { JourneyTimeline } from '@/components/ScrollStory';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import { withBasePath } from '@/lib/basePath';
import { breadcrumbSchema, courseSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'TATS 120 ATPL Integrated | New 2026 Programme | The Aviator Training School',
  description: 'New for 2026. Complete 100% of your 960-hour EASA ATPL theory in India, then depart for Poland ready to fly from day one.',
  alternates: { canonical: '/programs/atpl-integrated' },
};

export default function ATPLIntegrated() {
  return (
    <InnerPageLayout>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Programmes', path: '/programs' },
            { name: 'TATS 120 ATPL Integrated', path: '/programs/atpl-integrated' },
          ]),
          courseSchema({
            name: 'TATS 120 ATPL Integrated',
            description: 'New for 2026. Complete 100% of your 960-hour EASA ATPL theory in India, then depart for Poland ready to fly from day one.',
            path: '/programs/atpl-integrated',
            timeToComplete: 'P23M',
          }),
        ]}
      />
      <div className="page-hero">
        <div>
          <div style={{ display: 'inline-flex', gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: '.66rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', padding: '3px 10px', borderRadius: 4, background: 'var(--sky)', color: '#0a0e14' }}>
              ⭐ NEW FOR 2026
            </span>
          </div>
          <span className="section-label">Integrated Pathway</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.6rem)', fontWeight: 300 }}>
            TATS 120 ATPL Integrated<br />
            <strong>CPL Program – EASA</strong>
          </h1>
          <div style={{ marginTop: 20 }}>
            <a href={withBasePath('/brochures/TATS-120-ATPL-Integrated-Brochure.pdf')} download className="btn-ghost btn-brochure">
              Download Brochure (PDF) ↓
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: '0 5.5% 56px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div className="stat-strip rv">
            {[
              { n: '23', suf: ' months', label: 'Duration' },
              { n: '960', suf: '', label: 'ATPL Theory Hours' },
              { n: '14', suf: '', label: 'ATPL Subjects' },
              { n: '204', suf: '', label: 'Flight Hours (Poland)' },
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
          backgroundImage: `url(${withBasePath('/images/classroom-session.jpg')})`,
          backgroundSize: 'cover', backgroundPosition: 'center', height: 340,
          display: 'flex', alignItems: 'flex-end', border: '1px solid rgba(255,255,255,.045)',
        }}>
          <div style={{ padding: '18px 24px', background: 'linear-gradient(to top, rgba(0,0,0,.75), transparent)', width: '100%' }}>
            <p style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.75)' }}>ATPL ground school in session — India campus, Trivandrum</p>
          </div>
        </div>
      </div>

      {/* DGCA training comes first */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">First · In India</span>
          <h2 className="section-title rv d1" style={{ marginBottom: 24 }}>Specialised DGCA Training<br /><strong>in 6 Months.</strong></h2>
          <div className="diff-grid">
            {[
              { title: '20 hrs Simulator', desc: 'Sim training for hands-on experience.' },
              { title: 'Psychological Training', desc: 'Mindfulness Based Cognitive Training (MBCT).' },
              { title: 'English Proficiency', desc: 'English Language Proficiency training.' },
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

      {/* Overview */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 0 }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          <div>
            <span className="section-label rv">What's Different</span>
            <h2 className="section-title rv d1">All 14 Subjects.<br /><strong>Completed in India.</strong></h2>
            <p className="section-body rv d2">
              <strong>The full 960-hour EASA ATPL theory can be completed in India</strong> while your visa is processed.
            </p>
            <p className="section-body rv d3">
              Then fly to Poland with all 14 subjects done.
            </p>
            <p className="section-body rv d4">
              Two ways to start, same licence: <strong>Option A</strong>, 100% of the theory in India. <strong>Option B</strong>, 30% in India and 70% alongside early flying in Poland.
            </p>
          </div>
          <div className="rv d2">
            <div className="glass-panel" style={{ padding: '28px 24px' }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.20rem', fontWeight: 600, marginBottom: 16, color: 'var(--gold)' }}>
                Integrated Outcomes
              </h3>
              {[
                'All 14 EASA ATPL subjects completed in India',
                '960 hours of EASA ATPL theory',
                'Evidence-Based Learning Management System (LMS)',
                'Arrive in Poland — fly from day one',
                'EASA CPL(A) + Multi-Engine IR',
                'MCC Certificate',
                'DGCA Conversion Support',
              ].map(item => (
                <div key={item} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,.04)', fontSize: '.92rem', color: 'rgba(255,255,255,.80)' }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }}>✓</span>
                  {item}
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
              { title: '30% or 100% From India', desc: 'Finish EASA subjects here, so you lose less time to them in Poland.' },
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

      {/* Eligibility + how to apply */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          <div>
            <span className="section-label rv">Do You Qualify?</span>
            <h2 className="section-title rv d1">No aviation experience needed.<br /><strong>Just the basics.</strong></h2>
            <div className="glass-panel rv d2" style={{ padding: '24px 22px', marginTop: 24 }}>
              {[
                'Plus Two (12th) with Physics and Maths',
                'Age between 18 and 60',
                'Ready to train in Poland for around 15 months',
              ].map(item => (
                <div key={item} style={{ display: 'flex', gap: 10, padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,.04)', fontSize: '.92rem', color: 'rgba(255,255,255,.65)' }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }}>✓</span>{item}
                </div>
              ))}
              <p style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.70)', marginTop: 14, lineHeight: 1.7 }}>
                In Poland: EASA Class 1 medical, English test, and a maths and physics skill test. We prepare you for the skill test.
              </p>
            </div>
          </div>
          <div>
            <span className="section-label rv">How To Apply</span>
            <h2 className="section-title rv d1">Four steps from<br /><strong>here to the cockpit.</strong></h2>
            <div className="rv d2" style={{ marginTop: 24 }}>
              {[
                { t: 'Check eligibility', d: 'Plus Two with Physics and Maths, and ready to train in Poland.' },
                { t: 'Apply and get screened', d: 'Our Student Coordinator calls within 2–3 working days.' },
                { t: 'Ground training in India', d: 'DGCA training, then EASA ATPL theory, while your visa is processed.' },
                { t: 'Fly in Poland', d: 'Medical and tests on arrival, then flight training at Goldwings.' },
              ].map((st, i) => (
                <div key={st.t} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                  <span style={{ fontFamily: 'var(--font-share-mono), monospace', fontSize: '.78rem', color: 'var(--gold)', opacity: .7, marginTop: 3 }}>0{i + 1}</span>
                  <div>
                    <div style={{ fontSize: '.96rem', fontWeight: 600, color: 'rgba(255,255,255,.88)' }}>{st.t}</div>
                    <div style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.7, marginTop: 2 }}>{st.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Training pathway timeline */}
      <section className="page-section" style={{ minHeight: 'auto', flexDirection: 'column' }}>
        <JourneyTimeline cta={null} />
      </section>

      <div className="gold-divider" />

      {/* Phases */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">Three Phases</span>
          <h2 className="section-title rv d1" style={{ marginBottom: 32 }}>Structured.<br /><strong>Sequential.</strong></h2>
          <div className="md-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              {
                phase: 'Phase 1',
                title: 'DGCA Ground Classes',
                duration: '6 months in India',
                items: ['Meteorology', 'Air Navigation', 'Air Regulations', 'RTR (A) preparation', '20 hrs simulator training', 'Psychological training (MBCT)', 'English Language Proficiency'],
              },
              {
                phase: 'Phase 2',
                title: 'EASA ATPL Theory',
                duration: '960 hrs EASA ATPL theory — India',
                items: ['All 14 ATPL subjects', 'Evidence-Based LMS', 'Progress tracking', '100% completed in India (Option A)', 'Tailored assessment + simulator prep alongside'],
              },
              {
                phase: 'Phase 3',
                title: 'Flight Training',
                duration: 'Goldwings Flight Academy, Poland',
                items: ['Arrive. Fly immediately.', '204 flight hrs', '41 simulator hrs', 'No theory burden during training', 'Weekly Flight Logger updates'],
              },
            ].map((p, i) => (
              <div key={p.phase} className={`diff-card rv d${i + 1}`}>
                <div style={{ fontSize: '.66rem', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--sky)', marginBottom: 6 }}>
                  {p.phase}
                </div>
                <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.10rem', fontWeight: 600, marginBottom: 4 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.80)', letterSpacing: '1px', marginBottom: 12, textTransform: 'uppercase' }}>
                  {p.duration}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {p.items.map(item => (
                    <li key={item} style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.80)', display: 'flex', gap: 6 }}>
                      <span style={{ color: 'var(--gold)' }}>—</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* CTA */}
      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <span style={{ fontSize: '2.40rem' }}>⭐</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.50rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Ready to start your pilot journey?
              </h3>
              <p style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7 }}>
                Join the free Friday webinar, or go straight to screening. About 32% of applicants get in.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Webinar ↗
            </a>
<ApplyScreeningButton course="tats120" />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

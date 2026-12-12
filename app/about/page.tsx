import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import Image from 'next/image';
import InnerPageLayout from '@/components/InnerPageLayout';
import { withBasePath } from '@/lib/basePath';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About | The Aviator Training School',
  description: 'Founded November 2023. Evidence-driven aviation training opposite Trivandrum International Airport, Kerala.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <InnerPageLayout>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      {/* Hero */}
      <div className="page-hero">
        <div>
          <span className="section-label">Our Story</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', fontWeight: 300 }}>
            Founded on Evidence.<br />
            <strong>Built on Results.</strong>
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 56 }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          <div>
            <span className="section-label rv">The Beginning</span>
            <h2 className="section-title rv d1">November 2023.<br /><strong>Trivandrum.</strong></h2>
            <p className="section-body rv d2">
              Founded in November 2023, opposite Trivandrum International Airport. Our rule: <strong>every claim we make must be backed by evidence.</strong>
            </p>
            <p className="section-body rv d3">
              Founded by <strong>Chintu Karthikeyan</strong>. Our cadets see aircraft movements every day.
            </p>
            <p className="section-body rv d4">
              <strong>Strong results in every DGCA attempt.</strong> Every Batch 1 cadet soloed in Vršac, Serbia in under 15 hours. Batch 2’s flight training is at Goldwings, Poland.
            </p>
          </div>
          <div className="rv d2">
            <div className="glass-panel" style={{ padding: '28px 24px' }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.30rem', fontWeight: 600, marginBottom: 20, color: 'var(--gold)' }}>
                Our Ideology
              </h3>
              {[
                { icon: '🔬', title: 'Evidence Over Reputation', desc: 'Every result verifiable. No manufactured rankings.' },
                { icon: '📐', title: 'Depth Over Shortcuts', desc: '3–4 hours daily offline classes. In-person, every day.' },
                { icon: '🪟', title: 'Transparency Over Marketing', desc: 'Fees, timeline, flying school, results — all disclosed upfront.' },
                { icon: '🎯', title: 'Mentorship Over Instruction', desc: 'MD involvement through the full journey. Not just enrollment.' },
              ].map(item => (
                <div key={item.title} className="rv" style={{
                  display: 'flex', gap: 14, padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,.04)',
                }}>
                  <span style={{ fontSize: '1.20rem', flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '.96rem', fontWeight: 600, marginBottom: 3 }}>{item.title}</div>
                    <div style={{ fontSize: '.86rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Leadership */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">Leadership</span>
          <h2 className="section-title rv d1">The People<br /><strong>Behind TATS.</strong></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 32 }}>
            {[
              {
                name: 'Chintu Karthikeyan',
                role: 'Managing Director',
                bio: 'Founded TATS to make aviation training open and evidence-first. Stays with every cadet, from selection to departure.',
                img: '/images/team/chintu-karthikeyan.jpg',
              },
              {
                name: 'Capt. Dragan Ivanovich',
                role: 'Board Advisor',
                bio: 'EASA Flight Instructor and Class Rating Examiner. Oversees training quality at Goldwings.',
                img: '/images/team/dragan-ivanovich.jpg',
              },
              {
                name: 'Capt. Sujith Subhash',
                role: 'Head of Theoretical Training',
                bio: 'Leads ground school and ATPL theory: Meteorology, Navigation, Regulations and EASA ATPL.',
                img: '/images/team/sujith-subhash.jpg',
              },
              {
                name: 'Wing Commander Dhanasree P V (Retd)',
                role: 'High Performance Psychologist',
                bio: 'Retired IAF officer and psychologist. Runs monthly MBCT sessions and helps shape our screening.',
                img: '/images/team/dhanasree.jpg',
              },
            ].map((person, i) => (
              <div key={person.name} className={`diff-card tilt-card rv d${i + 1}`} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}>
                <div style={{ width: 240, flexShrink: 0, height: 320, position: 'relative', background: 'linear-gradient(135deg, rgba(212,175,55,.1), rgba(56,189,248,.07))' }}>
                  {person.img ? (
                    <Image
                      src={withBasePath(person.img)}
                      alt={person.name}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center 18%' }}
                      sizes="240px"
                    />
                  ) : (
                    <div style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '3.50rem', fontWeight: 700, color: 'rgba(212,175,55,.4)',
                      fontFamily: 'var(--font-cormorant), Georgia, serif',
                    }}>
                      {person.name[0]}
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 260, padding: '26px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.35rem', fontWeight: 600, marginBottom: 4 }}>
                    {person.name}
                  </h3>
                  <p style={{ fontSize: '.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 14 }}>
                    {person.role}
                  </p>
                  <p style={{ fontSize: '.96rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.8 }}>{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Facility */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <span className="section-label rv">Our Facility</span>
            <h2 className="section-title rv d1">Opposite the<br /><strong>Airport. By Design.</strong></h2>
            <p className="section-body rv d2">
              Our campus is on the <strong>3rd Floor, Mall of Travancore</strong>, opposite Trivandrum airport.
            </p>
            <p className="section-body rv d3">
              Daily in-person classes, Cessna 172 simulator, MBCT and Aviation English, all on site.
            </p>
            <address className="rv d4" style={{
              fontStyle: 'normal', fontSize: '.92rem',
              color: 'rgba(255,255,255,.80)',
              borderLeft: '2px solid rgba(212,175,55,.3)',
              paddingLeft: 16, marginTop: 20, lineHeight: 2,
            }}>
              3rd Floor, Mall of Travancore<br />
              Opposite Trivandrum International Airport<br />
              Kerala 695024<br />
              <strong style={{ color: 'var(--gold)' }}>+91 62829 95979</strong>
            </address>
          </div>
          <div className="rv d2" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Classroom photo */}
            <div style={{ borderRadius: 11, overflow: 'hidden', border: '1px solid rgba(255,255,255,.045)' }}>
              <Image
                src={withBasePath("/images/classroom-session.jpg")}
                alt="TATS classroom — Monthly MBCT session"
                width={500}
                height={280}
                style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
              />
            </div>
            {/* Map */}
            <div style={{ borderRadius: 11, overflow: 'hidden', border: '1px solid rgba(255,255,255,.045)', height: 180 }}>
              <iframe
                src="https://maps.google.com/maps?q=Mall+of+Travancore+Thiruvananthapuram+Kerala&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%" height="100%"
                style={{ border: 'none', filter: 'invert(.9) hue-rotate(185deg) saturate(.65)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TATS Campus Map"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* CTA */}
      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <span style={{ fontSize: '2.40rem' }}>✈️</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.50rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                Attend Our Friday Webinar
              </h3>
              <p style={{ fontSize: '.92rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7, maxWidth: 480 }}>
                Fridays 7 PM IST. No pressure.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Register Free ↗
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

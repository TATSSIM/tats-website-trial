import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact TATS. Register for our free Friday 7 PM webinar. Mall of Travancore, opposite Trivandrum International Airport.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <InnerPageLayout>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <div className="page-hero">
        <div>
          <span className="section-label">Every Friday · 7 PM IST</span>
          <h1 className="section-title">
            One Webinar.<br />
            <strong>Complete Clarity.</strong>
          </h1>
        </div>
      </div>

      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 40 }}>
        <div className="md-grid-1" style={{ width: '100%', maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          {/* Left: Webinar register */}
          <div>
            <span className="section-label rv">Free Weekly Webinar</span>
            <h2 className="section-title rv d1">No Pressure.<br /><strong>No Follow-Up Calls.</strong></h2>
            <p className="section-body rv d2">
              Fees, timeline, flying school, selection and results. Every Friday, 7 PM IST.
            </p>
            <div className="rv d3" style={{
              background: 'rgba(212,175,55,.055)',
              border: '1px solid rgba(212,175,55,.15)',
              borderRadius: 0, padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: 10,
              fontSize: '1rem', color: 'var(--sky)',
              marginBottom: 24,
            }}>
              Fridays, 7 PM IST · Online · Free
            </div>
            <div className="rv d4">
              <a
                href="https://webinar.theaviatortraining.com/#webinar-registration"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', marginBottom: 16, fontSize: '1.04rem', padding: '14px 32px' }}
              >
                Register Free
              </a>
<ApplyScreeningButton />
              <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,.80)', marginTop: 18 }}>
                No follow-up calls. No pressure. One click to register.
              </p>
            </div>
          </div>

          {/* Right: Contact details */}
          <div className="rv d2">
            <div className="glass-panel" style={{ padding: '28px 24px' }}>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '1.04rem', fontWeight: 600, marginBottom: 20, color: 'var(--gold)' }}>
                Direct Contact
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { label: 'Primary', value: '+91 62829 95979', href: 'tel:+916282995979' },
                  { label: 'Secondary', value: '+91 62825 85548', href: 'tel:+916282585548' },
                  { label: 'General', value: 'info@theaviatortraining.com', href: 'mailto:info@theaviatortraining.com' },
                  { label: 'Admissions', value: 'lekshmi@theaviatortraining.com', href: 'mailto:lekshmi@theaviatortraining.com' },
                  { label: 'Admissions', value: 'susan.a@theaviatortraining.com', href: 'mailto:susan.a@theaviatortraining.com' },
                  { label: 'Aerokrat Group', value: 'naveen.n@aerokrat.com', href: 'mailto:naveen.n@aerokrat.com' },
                ].map(c => (
                  <a
                    key={c.value}
                    href={c.href}
                    style={{
                      display: 'flex', gap: 12, alignItems: 'flex-start',
                      padding: '12px 0',
                      borderTop: '1px solid rgba(255,255,255,.14)',
                      borderRadius: 0, textDecoration: 'none',
                      transition: 'border-color .3s',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'rgba(255,255,255,.80)', marginBottom: 2 }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,.70)' }}>{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,.14)' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 10 }}>
                  Office Hours
                </div>
                <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.9 }}>
                  Monday – Saturday, 9:30 AM to 5:30 PM (IST)
                </p>
              </div>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,.14)' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 10 }}>
                  Main Campus
                </div>
                <address style={{ fontStyle: 'normal', fontSize: '1rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.9 }}>
                  3rd Floor, Mall of Travancore<br />
                  Opposite Trivandrum International Airport<br />
                  Thiruvananthapuram, Kerala 695024
                </address>
              </div>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,.14)' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 10 }}>
                  TATS Command Center
                </div>
                <address style={{ fontStyle: 'normal', fontSize: '1rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.9 }}>
                  1st Floor, Terminal Plaza, Bypass Road<br />
                  Opposite Airport Bridge Road, Chacka<br />
                  Thiruvananthapuram, Kerala 695024
                </address>
                <a href="https://share.google/T135ouocIg1VerjCN" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '10px 0', fontSize: '0.94rem', color: 'var(--gold)', fontWeight: 600, textDecoration: 'none', marginTop: 8 }}>
                  View on Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" />

      {/* Map */}
      <section className="page-section" style={{ minHeight: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <span className="section-label rv">Location</span>
          <h2 className="section-title rv d1">Opposite the Airport.<br /><strong>By Design.</strong></h2>
          <div className="rv d2" style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,.14)', height: 420, marginTop: 28 }}>
            <iframe
              src="https://maps.google.com/maps?q=Mall+of+Travancore+Thiruvananthapuram+Kerala&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%" height="100%"
              style={{ border: 'none', filter: 'invert(.9) hue-rotate(185deg) saturate(.65)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TATS Campus Location"
            />
          </div>
        </div>
      </section>

      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '1.23rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                This Friday · 7 PM IST
              </h3>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.70)', lineHeight: 1.7 }}>
                Join us online. Bring your questions. We'll answer all of them — with evidence.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Register Free
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

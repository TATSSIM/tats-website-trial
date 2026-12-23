import type { Metadata } from 'next';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Why TATS | Eight Pillars of Excellence',
  description: 'Eight pillars that set TATS apart: tailored assessment, daily offline classes, direct Poland partnership, MBCT, Aviation English, and more.',
  alternates: { canonical: '/why-tats' },
};

const differentiators = [
  {
    title: 'Tailored Assessment — ~32% Acceptance',
    summary: 'We select carefully. So every cadet who enters is genuinely ready.',
    body: `Three steps before you are accepted: a psychological evaluation, an academic assessment, and an interview with the MD.

About 32% get in. The right selection protects both you and your results.`,
  },
  {
    title: '3–4 Hours Daily Offline Classes at Campus',
    summary: 'In-person, every day. Not recorded videos. Not occasional sessions.',
    body: `In-person classes on our Trivandrum campus, 3–4 hours every day.

DGCA and EASA theory needs that depth.`,
  },
  {
    title: 'Cessna 172 FBS — 20 Hours Procedure Training',
    summary: 'Cadets fly a simulator before they fly a real aircraft. By design.',
    body: `20 hours of Cessna 172 simulator procedure training before Poland.

Cockpit flows, radio calls, circuits and emergencies, so you progress faster.`,
  },
  {
    title: 'Direct Poland Partnership — Goldwings Flight Academy',
    summary: 'No intermediary. No sub-agent. Full oversight, every week.',
    body: `Flight training designed together with our partner school, Goldwings.

A championship record in aerobatic and precision flying, 17+ years of training airline-ready pilots, and weekly progress oversight by TATS.`,
  },
  {
    title: 'Monthly MBCT — Wing Cdr Dhanasree P V',
    summary: 'Mental resilience training. Unique in Kerala aviation.',
    body: `Monthly Mindfulness Based Cognitive Training (MBCT) with Wing Commander Dhanasree P V (Retired IAF).

It builds the resilience flight training abroad demands.`,
  },
  {
    title: 'Flight Logger — Family Updates from Poland',
    summary: "Families receive updates on their child's training progress.",
    body: `Flight Logger shows training milestones and flight hours, so families stay informed.`,
  },
  {
    title: 'DGCA Conversion + Airline Crew Orientation',
    summary: "The training doesn't end when you land back from Poland.",
    body: `We help convert your EASA CPL to a DGCA licence.

Airline Crew Orientation prepares you for interviews and type rating selection.`,
  },
  {
    title: 'Aviation English — Twice Monthly',
    summary: 'ICAO Level 4 is not optional. We prepare for it.',
    body: `ICAO Level 4 sessions twice a month: ATC phraseology, crew communication and interviews.`,
  },
];

export default function WhyTATS() {
  return (
    <InnerPageLayout>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Why TATS', path: '/why-tats' }])} />
      <div className="page-hero">
        <div>
          <span className="section-label">Our Differentiators</span>
          <h1 className="section-title">
            Eight Pillars.<br />
            <strong className="gold-shimmer">All Verifiable.</strong>
          </h1>
        </div>
      </div>

      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 40, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <p
            className="section-body"
            style={{ marginBottom: 48 }}>What each difference means and why it matters.</p>

          <div className="facts">
            {differentiators.map(d => (
              <article key={d.title} className="rv">
                <h2>{d.title}</h2>
                <div>
                  <p className="fact-sum">{d.summary}</p>
                  <p className="fact-body">{d.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '1.23rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                See the Evidence Yourself
              </h3>
              <p style={{ fontSize: '1.04rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.7, maxWidth: 480 }}>
                Bring your questions to our Friday webinar.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Free Webinar
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

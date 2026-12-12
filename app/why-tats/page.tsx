import type { Metadata } from 'next';
import { WordReveal } from '@/components/ScrollStory';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import InnerPageLayout from '@/components/InnerPageLayout';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/seo';
import { TestTube, BookOpen, PlaneTakeoff, Handshake, Brain, Smartphone, GraduationCap, MessagesSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Why TATS | Eight Pillars of Excellence | The Aviator Training School',
  description: 'Eight pillars that set TATS apart: tailored assessment, daily offline classes, direct Poland partnership, MBCT, Aviation English, and more.',
  alternates: { canonical: '/why-tats' },
};

const differentiators = [
  {
    n: '01', Icon: TestTube,
    title: 'Tailored Assessment — ~32% Acceptance',
    summary: 'We select carefully. So every cadet who enters is genuinely ready.',
    body: `Three steps before you are accepted: a psychological evaluation, an academic assessment, and an interview with the MD.

About 32% get in. The right selection protects both you and your results.`,
  },
  {
    n: '02', Icon: BookOpen,
    title: '3–4 Hours Daily Offline Classes at Campus',
    summary: 'In-person, every day. Not recorded videos. Not occasional sessions.',
    body: `In-person classes on our Trivandrum campus, 3–4 hours every day.

DGCA and EASA theory needs that depth.`,
  },
  {
    n: '03', Icon: PlaneTakeoff,
    title: 'Cessna 172 FBS — 20 Hours Procedure Training',
    summary: 'Cadets fly a simulator before they fly a real aircraft. By design.',
    body: `20 hours of Cessna 172 simulator procedure training before Poland.

Cockpit flows, radio calls, circuits and emergencies, so you progress faster.`,
  },
  {
    n: '04', Icon: Handshake,
    title: 'Direct Poland Partnership — Goldwings Flight Academy',
    summary: 'No intermediary. No sub-agent. Full oversight, every week.',
    body: `Flight training designed together with our partner school, Goldwings.

A championship record in aerobatic and precision flying, 17+ years of training airline-ready pilots, and weekly progress oversight by TATS.`,
  },
  {
    n: '05', Icon: Brain,
    title: 'Monthly MBCT — Wing Cdr Dhanasree P V',
    summary: 'Mental resilience training. Unique in Kerala aviation.',
    body: `Monthly Mindfulness Based Cognitive Training (MBCT) with Wing Commander Dhanasree P V (Retired IAF).

It builds the resilience flight training abroad demands.`,
  },
  {
    n: '06', Icon: Smartphone,
    title: 'Flight Logger — Family Updates from Poland',
    summary: "Families receive updates on their child's training progress.",
    body: `Flight Logger shows training milestones and flight hours, so families stay informed.`,
  },
  {
    n: '07', Icon: GraduationCap,
    title: 'DGCA Conversion + Airline Crew Orientation',
    summary: "The training doesn't end when you land back from Poland.",
    body: `We help convert your EASA CPL to a DGCA licence.

Airline Crew Orientation prepares you for interviews and type rating selection.`,
  },
  {
    n: '08', Icon: MessagesSquare,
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
          <h1 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', fontWeight: 300 }}>
            Eight Pillars.<br />
            <strong className="gold-shimmer">All Verifiable.</strong>
          </h1>
        </div>
      </div>

      <section className="page-section" style={{ minHeight: 'auto', paddingTop: 40, flexDirection: 'column' }}>
        <div style={{ width: '100%', maxWidth: 800, margin: '0 auto' }}>
          <WordReveal
            className="section-body"
            style={{ marginBottom: 48 }}
            text="What each difference means and why it matters. Tap an item to read more."
          />

          <div className="diff-grid">
            {differentiators.map((d, i) => (
              <details key={d.n} className={`diff-card tilt-card rv d${(i % 4) + 1}`}>
                <summary className="diff-card-inner" style={{ display: 'block' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 9, background: 'rgba(212,175,55,.055)', border: '1px solid rgba(212,175,55,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', flexShrink: 0 }}>
                      <d.Icon size={18} strokeWidth={1.5} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '.66rem', fontFamily: 'var(--font-share-mono), monospace', color: 'rgba(212,175,55,.35)', letterSpacing: '2px', marginBottom: 5 }}>
                        {d.n}
                      </div>
                      <h2 style={{ fontSize: '.92rem', fontWeight: 700, marginBottom: 7, color: 'rgba(255,255,255,.90)', lineHeight: 1.3 }}>
                        {d.title}
                      </h2>
                      <p style={{ fontSize: '.92rem', fontWeight: 600, color: 'var(--gold)', lineHeight: 1.5 }}>
                        {d.summary}
                      </p>
                    </div>
                    <span className="diff-expand-icon" style={{ flexShrink: 0, fontSize: '1.30rem', fontWeight: 300, lineHeight: 1, color: 'rgba(212,175,55,.4)' }}>+</span>
                  </div>
                </summary>
                <div className="diff-card-body" style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,.06)', fontSize: '.96rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.9, whiteSpace: 'pre-line' }}>
                  {d.body}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ minHeight: 'auto', paddingBottom: 80 }}>
        <div style={{ width: '100%', maxWidth: 1040, margin: '0 auto' }}>
          <div className="cta-banner rv">
            <span style={{ fontSize: '2.40rem' }}>🎯</span>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '1.50rem', fontWeight: 600, color: 'var(--gold)', marginBottom: 5 }}>
                See the Evidence Yourself
              </h3>
              <p style={{ fontSize: '.96rem', color: 'rgba(255,255,255,.80)', lineHeight: 1.7, maxWidth: 480 }}>
                Bring your questions to our Friday webinar.
              </p>
            </div>
            <a href="https://webinar.theaviatortraining.com/#webinar-registration" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Free Webinar ↗
            </a>
<ApplyScreeningButton />
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}

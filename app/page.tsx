import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import YouTubeFacade from '@/components/YouTubeFacade';
import SectionBackdrop from '@/components/SectionBackdrop';
import { ApplyScreeningButton } from '@/components/ScreeningModal';
import { ScrollReveal, QuickContact, BackToTop } from '@/components/PageClient';
import { StatStack, JourneyTimeline } from '@/components/ScrollStory';
import { withBasePath } from '@/lib/basePath';

export const metadata: Metadata = {
  title: { absolute: 'The Aviator Training School | Beyond Pilots. Shaping Aviators. | Trivandrum' },
  description: 'Evidence-first aviation training. EASA CPL pathway. Trivandrum, Kerala. Founded Nov 2023.',
  alternates: { canonical: '/' },
};

/* The page follows a flying day: night runway, first light, full daylight,
   golden hour, dusk, and back to the night runway. */

const WEBINAR = 'https://webinar.theaviatortraining.com/#webinar-registration';
const WHATSAPP = 'https://wa.me/916282585548?text=Hi%2C%20I%27m%20interested%20in%20TATS%20programmes';

const PRINCIPLES = [
  { title: 'Evidence over reputation', desc: 'Aerocredit tracks attendance, exams and discipline.' },
  { title: 'Depth over shortcuts', desc: 'Every class has revision, exams and doubt clearing.' },
  { title: 'Transparency over marketing', desc: 'Fees, timeline and flying school, all disclosed upfront.' },
  { title: 'Mentorship, not instruction', desc: 'Our MD stays with you all the way.' },
];

const PROGRAMS = [
  {
    id: 'atpl-integrated',
    name: 'TATS 120 ATPL Integrated',
    who: 'Starting from the beginning',
    months: '23',
    points: ['Complete EASA ATPL theory in India', '960 hrs of ATPL theory', 'Arrive in Poland in January, fly immediately', 'EASA CPL(A) + Multi-Engine IR'],
    img: '/images/batch1-dispatch.jpg',
    alt: 'A TATS batch in uniform with their instructors',
    pos: 'center 60%',
  },
  {
    id: 'fly-direct',
    name: 'Fly Direct',
    who: 'Met, Nav and Regs already cleared',
    months: '15',
    points: ['20 hrs simulator pre-training', '204 flight hrs + 41 simulator hrs', 'EASA CPL + Multi-Engine IR', 'EASA to DGCA licence conversion support'],
    img: '/images/batch2-dispatch.jpg',
    alt: 'TATS Batch 2 cadets in uniform',
    pos: 'center 45%',
  },
];

const WHY = [
  { title: 'Tailored assessment', desc: 'About 32% get in, after a 3-layer screening.', img: '/images/serbia-grp.jpg', pos: 'center 38%' },
  { title: '3–4 hours a day, in person', desc: 'Every day, on our campus.', img: '/images/staff-team.jpg', pos: 'center 40%' },
  { title: 'Cessna 172 FBS + visual training', desc: '20 hrs of procedure training before Poland.', img: '/images/ft-grp.jpg', pos: 'center 62%' },
  { title: 'Direct Poland partnership', desc: 'Goldwings: championship aerobatic flyers, 17+ years of training airline-ready pilots.', img: '/images/goldwings-logo.jpg', logo: true },
  { title: 'Monthly MBCT', desc: 'Mindfulness training with Wing Cdr Dhanasree P V (Retd IAF).', img: '/images/classroom-session.jpg', pos: 'center 55%' },
  { title: 'Flight Logger access', desc: 'Families get regular progress updates.', img: '/images/vrsac-cessna.jpg', pos: 'center 60%' },
  { title: 'CPL conversion support', desc: 'Airline crew orientation and guidance included.', img: '/images/batch3-dispatch.jpg', pos: 'center 55%' },
  { title: 'Aviation English', desc: 'ICAO Level 4 sessions, twice a month.', img: '/images/batch-rooftop.jpg', pos: 'center 65%' },
];

const VOICES = [
  {
    name: 'Jebin Georgy Koshy',
    batch: 'Batch 1',
    where: 'Currently flying · Vršac, Serbia',
    quote: 'I am 35 years old, and the selection process was still tough — three rounds, a psychologist interview, an MD conversation. That rigour is exactly why I chose TATS. You trust people who scrutinised you that carefully.',
  },
  {
    name: 'Delbin Mathew',
    batch: 'Batch 1',
    where: 'Currently flying · Vršac, Serbia',
    quote: 'TATS does not let you settle for approximations. Every question is answered with evidence. I have cleared all subjects before leaving India, and felt the difference from day one in the cockpit.',
  },
  {
    name: 'Shahana',
    batch: 'Batch 2',
    where: 'Flight sim training complete',
    quote: 'I have completed my Flight Sim Training and I am fully confident as well as excited for my first flight in Poland.',
  },
];

const VIDEOS = [
  {
    title: 'How to Become a Pilot',
    desc: 'From zero to airline pilot.',
    platform: 'youtube' as const,
    ytId: 'oYdIgpba-44',
    thumb: 'https://img.youtube.com/vi/oYdIgpba-44/maxresdefault.jpg',
  },
  {
    title: 'TATS 120 ATPL Integrated Programme',
    desc: 'The EASA CPL pathway, Poland and the timeline.',
    platform: 'instagram' as const,
    igUrl: 'https://www.instagram.com/reel/DSUE8OPATzD/',
    thumb: '/images/tats120-reel-thumb.jpg',
  },
  {
    title: 'How TATS Chooses the Best Global Pathways',
    desc: 'How we judge flying schools.',
    platform: 'youtube' as const,
    ytId: 'Oj56YDQKrUs',
    thumb: 'https://img.youtube.com/vi/Oj56YDQKrUs/maxresdefault.jpg',
  },
];

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <QuickContact />
      <BackToTop />
      <Nav />

      <main className="home">
        {/* ── NIGHT: hero ── */}
        <section id="hero" className="hero">
          <div className="hero-scene" aria-hidden="true">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video autoPlay muted loop playsInline preload="auto">
              <source media="(max-width: 760px)" src={withBasePath('/videos/hero-night-phone.mp4')} type="video/mp4" />
              <source src={withBasePath('/videos/hero-night.mp4')} type="video/mp4" />
            </video>
          </div>
          <h1 className="hero-title">
            <span>Beyond Pilots</span>
            <span className="hero-gold">Shaping Aviators</span>
          </h1>
          <div className="hero-foot">
            <p>Verified DGCA results, a direct EASA pathway and a 32% selection rate. In Trivandrum, opposite the airport.</p>
            <div className="hero-actions">
              <Link href="/programs" className="btn-ghost btn-bleed">Explore CPL Programs</Link>
              <a href={WEBINAR} target="_blank" rel="noopener noreferrer" className="btn-primary">Book free webinar</a>
              <ApplyScreeningButton />
            </div>
          </div>
        </section>

        {/* ── FIRST LIGHT: who we are ── */}
        <section id="about" className="band dawn">
          <SectionBackdrop name="bg-horizon" position="center 20%" />
          <div className="wrap dawn-grid">
            <div className="rv">
              <h2>Most academies ask you to take their word for it.</h2>
              <p className="lead">We started in November 2023, opposite Trivandrum airport, on one belief: aviation training should be open and backed by evidence.</p>
              <p>Our cadets clear DGCA theory with strong results, then fly in Europe: Serbia for Batch 1, Goldwings in Poland for the batches after. We follow every cadet weekly on Flight Logger.</p>
              <Link href="/about" className="btn-ghost">Our full story</Link>
            </div>
            <dl className="principles rv">
              {PRINCIPLES.map(p => (
                <div key={p.title}><dt>{p.title}</dt><dd>{p.desc}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── DAYLIGHT: programmes, reasons, cadets ── */}
        <div className="day">
          <section id="programs">
            <div className="day-sky">
              <SectionBackdrop name="bg-climb" position="center 40%" />
              <div className="wrap">
                <h2>Two ways to an EASA CPL. Pick the one that fits where you’re starting from.</h2>
              </div>
            </div>
            <div className="wrap routes">
              {PROGRAMS.map(p => (
                <article key={p.id} className="route rv">
                  <div className="route-photo">
                    <Image src={p.img} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 800px" style={{ objectFit: 'cover', objectPosition: p.pos }} />
                  </div>
                  <div className="route-text">
                    <p className="route-who">{p.who}</p>
                    <h3>{p.name}</h3>
                    <p className="route-months"><b>{p.months}</b> months</p>
                    <ul>{p.points.map(b => <li key={b}>{b}</li>)}</ul>
                    <Link href={`/programs/${p.id}`} className="btn-ghost">See {p.name === 'Fly Direct' ? 'Fly Direct' : 'the programme'}</Link>
                  </div>
                </article>
              ))}
              <p className="routes-more rv">Only want a Private Pilot Licence? <Link href="/programs/ac-48">AC 48 is a PPL in Serbia</Link>.</p>
            </div>
          </section>

          <section id="why" className="wrap why">
            <h2 className="rv">What actually happens differently, batch after batch.</h2>
            <div className="tiles">
              {WHY.map(w => (
                <article key={w.title} className="tile rv">
                  <div className={`tile-photo${w.logo ? ' tile-logo' : ''}`}>
                    <Image src={w.img} alt="" fill sizes="(max-width: 760px) 80vw, 560px" style={{ objectFit: w.logo ? 'contain' : 'cover', objectPosition: w.pos ?? 'center' }} />
                  </div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="voices" className="wrap voices">
            <h2 className="rv">What our cadets say.</h2>
            <div className="voices-grid">
              {VOICES.map(v => (
                <figure key={v.name} className="voice rv">
                  <blockquote>{v.quote}</blockquote>
                  {/* a pilot's name badge */}
                  <figcaption className="badge">
                    <Image src={withBasePath('/images/icon-192.png')} alt="" width={40} height={40} />
                    <span><b>{v.name}</b>{v.batch}</span>
                  </figcaption>
                  <p className="voice-where">{v.where}</p>
                </figure>
              ))}
            </div>
            <Link href="/journey" className="btn-ghost rv">Every milestone since Nov 2023</Link>
          </section>
        </div>

        {/* ── GOLDEN HOUR: the training in numbers ── */}
        <section id="numbers" className="band golden">
          <SectionBackdrop name="bg-golden" position="center 60%" />
          <div className="wrap">
            <h2 className="rv">The training behind every cadet.</h2>
            <StatStack />
          </div>
        </section>

        {/* ── DUSK: the pathway ── */}
        <section id="pathway" className="band dusk">
          <SectionBackdrop name="bg-dusk" position="center 40%" />
          <JourneyTimeline />
        </section>

        {/* ── NIGHT: watch, then join ── */}
        <section id="watch" className="wrap watch">
          <div className="watch-head rv">
            <h2>Before the webinar, see it for yourself.</h2>
            <Link href="/gallery" className="btn-ghost">Gallery and media</Link>
          </div>
          <div className="watch-grid">
            {VIDEOS.map(v => (
              <article key={v.title} className="watch-card rv">
                {v.platform === 'youtube' ? (
                  <YouTubeFacade ytId={v.ytId} title={v.title} thumb={v.thumb} />
                ) : (
                  <a href={v.igUrl} target="_blank" rel="noopener noreferrer" className="watch-ig" aria-label={`Watch ${v.title} on Instagram`}>
                    <Image src={v.thumb} alt="" fill sizes="(max-width: 760px) 100vw, 400px" style={{ objectFit: 'cover', objectPosition: 'center 28%' }} />
                    <span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
                  </a>
                )}
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="band closing">
          <SectionBackdrop name="hero-night" position="center 70%" />
          <div className="wrap">
            <p className="closing-when">Every Friday, 7 PM IST</p>
            <h2>Bring every question. Leave with answers.</h2>
            <p className="lead">A free live webinar on fees and timeline, the flying school, DGCA results, selection and your career path. No pressure.</p>
            <div className="hero-actions">
              <a href={WEBINAR} target="_blank" rel="noopener noreferrer" className="btn-primary btn-big">Register free</a>
              <ApplyScreeningButton />
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp us</a>
              <a href="tel:+916282995979" className="btn-ghost">+91 62829 95979</a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}

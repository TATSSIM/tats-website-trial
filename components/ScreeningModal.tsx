'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const SCREENING_URL = 'https://webinar.theaviatortraining.com/screening';

const LAYERS = [
  { t: 'Psychological evaluation', d: 'Curated by our Instructors and a retired IAF Wing Commander.' },
  { t: 'Academic assessment', d: 'Foundation physics, maths and reasoning.' },
  { t: 'Interview with the MD', d: 'Your attitude, intent and suitability.' },
];

const NEXT = [
  'Choose your course and submit the screening application.',
  'Our Student Coordinator calls you to schedule it.',
  'You complete the screening. Fly Direct: a parent or guardian signs the brochure first.',
  'Clear it, and you are offered a seat.',
];

export function ApplyScreeningButton({
  course,
  label = 'Apply for Screening',
  className = 'btn-ghost',
}: {
  course?: 'tats120' | 'flydirect' | 'ac48';
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const href = course ? `${SCREENING_URL}?course=${course}` : SCREENING_URL;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={opener} type="button" className={className} onClick={() => setOpen(true)}>
        {label}
      </button>
      {mounted && open && createPortal(
        <div className="sm-backdrop" data-lenis-prevent onClick={() => setOpen(false)}>
          <div className="sm-dialog" role="dialog" aria-modal="true" aria-labelledby="sm-title" onClick={e => e.stopPropagation()}>
            <button ref={closeRef} type="button" className="sm-close" aria-label="Close" onClick={() => setOpen(false)}>×</button>

            <span className="section-label">Before you apply</span>
            <h2 id="sm-title" className="sm-title">Screening is how we choose <strong>who joins TATS.</strong></h2>

            <p className="sm-p">
              About <b>32%</b> of applicants get in. <b>You can join only if you clear the screening.</b>
            </p>

            <div className="sm-block">
              <h3>What the screening is for</h3>
              <p className="sm-p">Three checks that you are ready for pilot training:</p>
              <ul className="sm-layers">
                {LAYERS.map((l, i) => (
                  <li key={l.t}><span>{i + 1}</span><div><b>{l.t}</b><br />{l.d}</div></li>
                ))}
              </ul>
            </div>

            <div className="sm-block">
              <h3>Why we have it, and why it matters</h3>
              <p className="sm-p">
                Training abroad is demanding. Careful selection protects your time and money, and keeps every batch strong.
              </p>
            </div>

            <div className="sm-block">
              <h3>What happens next</h3>
              <ol className="sm-next">
                {NEXT.map(n => <li key={n}>{n}</li>)}
              </ol>
              <p className="sm-note">Not selected? You can reapply only after 120 days.</p>
            </div>

            <div className="sm-actions">
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Continue to Application <span className="btn-icon">↗</span>
              </a>
              <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Not yet</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

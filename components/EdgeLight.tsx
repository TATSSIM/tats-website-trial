'use client';

import { useEffect } from 'react';

/* Lights the edge of the nearest buttons as the cursor gets close (desktop),
   and gives a short flash where a finger taps (phones). The look itself is in
   globals.css under "EDGE-LIT BUTTONS". */
const RANGE = 170;

export default function EdgeLight() {
  useEffect(() => {
    let raf = 0;
    let x = -9999;
    let y = -9999;
    let active = false;

    const update = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>('.btn-ghost:not(.btn-bleed), .btn-primary').forEach(el => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const glow = active ? Math.max(0, 1 - Math.hypot(dx, dy) / RANGE) : 0;
        el.style.setProperty('--mx', `${x - r.left}px`);
        el.style.setProperty('--my', `${y - r.top}px`);
        el.style.setProperty('--glow', glow.toFixed(3));
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX; y = e.clientY; active = true; schedule();
    };
    const away = () => { active = false; schedule(); };
    const tap = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      x = e.clientX; y = e.clientY; active = true; update();
      window.setTimeout(() => { active = false; update(); }, 450);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', tap, { passive: true });
    document.addEventListener('pointerleave', away);
    window.addEventListener('blur', away);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', tap);
      document.removeEventListener('pointerleave', away);
      window.removeEventListener('blur', away);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

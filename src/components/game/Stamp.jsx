// ============================================================
//  SIDEQUEST - Sello + estallido de monedas (game feel)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Stamp.jsx
// ------------------------------------------------------------
//  - useStampThen: muestra un sello sobre el cartel y, cuando
//    terminó la animación, recién ahí ejecuta la acción real.
//  - useTearThen: el cartel se arranca del tablón y después
//    ejecuta la acción (cambiar / descartar / rechazar).
//  Si el sistema pide "reducir movimiento", la acción va directo.
// ============================================================
import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function useStampThen(duration = 760) {
  const [stamp, setStamp] = useState(null);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  async function run(text, action) {
    if (stamp) return;
    if (prefersReducedMotion()) return action();
    setStamp(text);
    await wait(duration);
    try {
      await action();
    } finally {
      if (alive.current) setStamp(null);
    }
  }
  return [stamp, run];
}

export function useTearThen(duration = 320) {
  const [tearing, setTearing] = useState(false);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  async function run(action) {
    if (tearing) return;
    if (prefersReducedMotion()) return action();
    setTearing(true);
    await wait(duration);
    try {
      await action();
    } finally {
      // Si la acción no se concretó (ej: no alcanzó el prestigio),
      // el cartel vuelve a clavarse en su lugar.
      if (alive.current) setTearing(false);
    }
  }
  return [tearing, run];
}

const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2) * 0.22;
  const dist = 54 + (i % 3) * 18;
  return { dx: Math.round(Math.cos(angle) * dist), dy: Math.round(Math.sin(angle) * dist - 12), c: i % 3 };
});

export function Stamp({ text, gold = false }) {
  if (!text) return null;
  return (
    <>
      <div className={`stamp ${gold ? 'stamp-gold' : ''}`} aria-hidden="true">
        <span>{text}</span>
      </div>
      <span className="burst" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <i key={i} className={`bp-${p.c}`} style={{ '--dx': `${p.dx}px`, '--dy': `${p.dy}px` }} />
        ))}
      </span>
    </>
  );
}

// ============================================================
//  SIDEQUEST - Hooks de game-feel
//  UBICACIÓN EN EL PROYECTO:  src/hooks/useGameFeel.js
// ------------------------------------------------------------
//  - useCountUp:    anima un número desde su valor anterior al nuevo.
//  - useOnIncrease: dispara un callback cuando un valor SUBE
//                   (reemplaza el patrón repetido de useRef).
//  - vibrate:       helper seguro para haptics en móvil.
// ============================================================
import { useEffect, useRef, useState } from 'react';

// Devuelve un número que "cuenta" suavemente hacia `value`.
export function useCountUp(value, durationMs = 550) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = value;
    if (from === to) return;

    const start = performance.now();
    cancelAnimationFrame(rafRef.current);

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      // easing suave (easeOutCubic)
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (to - from) * eased);
      setDisplay(current);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, durationMs]);

  return display;
}

// Llama a onIncrease(delta) cada vez que `value` sube (no en el primer render).
export function useOnIncrease(value, onIncrease) {
  const prev = useRef(null);
  useEffect(() => {
    if (prev.current !== null && value > prev.current) {
      onIncrease(value - prev.current);
    }
    prev.current = value;
  }, [value]);
}

// Vibración segura (no rompe en desktop / navegadores sin soporte).
export function vibrate(pattern = 15) {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  } catch {
    /* silencioso: los haptics son un extra */
  }
}

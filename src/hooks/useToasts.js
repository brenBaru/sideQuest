// ============================================================
//  SIDEQUEST - useToasts (avisos + números flotantes)
//  UBICACIÓN EN EL PROYECTO:  src/hooks/useToasts.js
// ------------------------------------------------------------
//  Concentra el feedback visual efímero: el toast de abajo y
//  los "+X ✨" que suben sobre el prestigio.
// ============================================================
import { useRef, useState } from 'react';

export function useToasts() {
  const [toast, setToast] = useState(null);   // { text }
  const [floats, setFloats] = useState([]);   // [{ id, text, kind }]
  const timer = useRef(null);

  function showToast(text, ms = 5000) {
    setToast({ text });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), ms);
  }

  function dismissToast() {
    setToast(null);
  }

  // Genera un número flotante que sube y desaparece (~1.1s).
  function spawnFloat(text, kind = 'gain') {
    const id = Math.random().toString(36).slice(2);
    setFloats((f) => [...f, { id, text, kind }]);
    setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1100);
  }

  return { toast, floats, showToast, dismissToast, spawnFloat };
}

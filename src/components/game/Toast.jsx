// ============================================================
//  SIDEQUEST - Toast (aviso efímero de abajo)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Toast.jsx
// ------------------------------------------------------------
//  Se puede descartar de 3 formas:
//   - deslizándolo (swipe) hacia los costados o hacia abajo,
//   - tocando el botón ✕,
//   - o esperando a que se cierre solo (lo maneja el padre).
//  Así nunca bloquea el uso de la app.
// ============================================================
import { useEffect, useRef, useState } from 'react';

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Efecto máquina de escribir de los RPG: devuelve cuántos caracteres mostrar.
function useTypewriter(chars, speedMs = 22) {
  const [shown, setShown] = useState(() => (reduceMotion() ? chars.length : 0));
  useEffect(() => {
    if (reduceMotion()) { setShown(chars.length); return; }
    setShown(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= chars.length) clearInterval(t);
    }, speedMs);
    return () => clearInterval(t);
  }, [chars.length, chars.join('')]);
  return shown;
}

export default function Toast({ text, onClick }) {
  const chars = Array.from(text || ''); // Array.from respeta los emojis
  const shown = useTypewriter(chars);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [leaving, setLeaving] = useState(false);
  const start = useRef(null);
  const DISMISS = 90; // px de arrastre para descartar

  function onPointerDown(e) {
    start.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: Math.max(0, e.clientY - start.current.y) });
  }

  function onPointerUp() {
    if (!start.current) return;
    const { x, y } = drag;
    const past = Math.abs(x) > DISMISS || y > DISMISS;
    start.current = null;
    if (past) {
      // Sale volando en la dirección del gesto y se cierra.
      setLeaving(true);
      setTimeout(() => onClick?.(), 180);
    } else {
      setDrag({ x: 0, y: 0 }); // vuelve a su lugar
    }
  }

  const dragging = start.current !== null;
  const style = leaving
    ? undefined // la animación de salida la maneja el CSS
    : {
        transform: `translate(calc(-50% + ${drag.x}px), ${drag.y}px)`,
        opacity: 1 - Math.min(1, (Math.abs(drag.x) + drag.y) / 220),
        transition: dragging ? 'none' : 'transform .2s var(--ease), opacity .2s var(--ease)',
      };

  return (
    <div
      className={`dialog toast ${leaving ? 'toast-leaving' : ''}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="status"
    >
      <span className="sr-only">{text}</span>
      <span className="toast-text" aria-hidden="true">
        {chars.slice(0, shown).join('')}
        <span className="toast-rest">{chars.slice(shown).join('')}</span>
      </span>
      <button
        className="toast-close"
        aria-label="Cerrar aviso"
        onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      >
        ✕
      </button>
      <span className="toast-hint">Deslizá para cerrar</span>
      {shown >= chars.length && <span className="dialog-caret" aria-hidden="true">▼</span>}
    </div>
  );
}

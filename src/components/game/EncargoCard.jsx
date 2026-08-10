// ============================================================
//  SIDEQUEST - EncargoCard (un encargo recibido)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/EncargoCard.jsx
// ============================================================
import { ENCARGO_DECLINE_COMP } from '../../lib/constants.js';

export default function EncargoCard({ encargo, onComplete, onDecline }) {
  return (
    <div className="card encargo-card">
      <div className="encargo-head">
        <span className="encargo-from">
          📜 {encargo.emisorAvatar || ''} {encargo.emisorName} te encarga:
        </span>
        <span className="reward">+{encargo.reward} ✨</span>
      </div>
      <p className="quest-text">{encargo.text}</p>
      <div className="row gap">
        <button className="btn primary" onClick={() => onComplete(encargo)}>✅ Lo cumplí</button>
        <button className="btn ghost small" onClick={() => onDecline(encargo)}>🙅 Rechazar</button>
      </div>
      <p className="muted small">
        Si lo rechazás, {encargo.emisorName} recupera {ENCARGO_DECLINE_COMP} ✨.
      </p>
    </div>
  );
}

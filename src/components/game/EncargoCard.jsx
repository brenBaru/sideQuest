// ============================================================
//  SIDEQUEST - EncargoCard (una carta sellada de otro jugador)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/EncargoCard.jsx
// ============================================================
import { ENCARGO_DECLINE_COMP } from '../../lib/constants.js';
import { Stamp, useStampThen, useTearThen } from './Stamp.jsx';

export default function EncargoCard({ encargo, onComplete, onDecline }) {
  const [stamp, runStamp] = useStampThen();
  const [tearing, runTear] = useTearThen();
  const busy = !!stamp || tearing;

  return (
    <div className={`card encargo-card notice ${stamp ? 'is-stamped' : ''} ${tearing ? 'is-torn' : ''}`}>
      <span className="wax-seal" aria-hidden="true">{encargo.emisorAvatar || '📜'}</span>
      <div className="encargo-head">
        <span className="encargo-from">📜 Carta de {encargo.emisorName}</span>
        <span className="reward">+{encargo.reward} ✨</span>
      </div>
      <p className="quest-text">“{encargo.text}”</p>
      <div className="row gap">
        <button className="btn primary" onClick={() => runStamp('¡CUMPLIDO!', () => onComplete(encargo))} disabled={busy}>
          ✅ Lo cumplí
        </button>
        <button className="btn ghost small" onClick={() => runTear(() => onDecline(encargo))} disabled={busy}>
          🙅 Rechazar
        </button>
      </div>
      <p className="muted small">
        Si lo rechazás, {encargo.emisorName} recupera {ENCARGO_DECLINE_COMP} ✨.
      </p>
      <Stamp text={stamp} />
    </div>
  );
}

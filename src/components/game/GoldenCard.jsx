// ============================================================
//  SIDEQUEST - GoldenCard (la Dorada: un decreto con lacre)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/GoldenCard.jsx
// ============================================================
import { Stamp, useStampThen, useTearThen } from './Stamp.jsx';

export default function GoldenCard({ golden, onComplete, onDiscard }) {
  const [stamp, runStamp] = useStampThen(900);
  const [tearing, runTear] = useTearThen();
  const busy = !!stamp || tearing;

  return (
    <div className={`card golden-card notice ${stamp ? 'is-stamped' : ''} ${tearing ? 'is-torn' : ''}`}>
      <span className="decree-title">✦ DECRETO DORADO ✦</span>
      <div className="quest-head">
        <span className="tag tag-golden">✨ Dorada</span>
        <span className="reward gold-reward">+{golden.reward} ✨</span>
      </div>
      <p className="quest-text">{golden.text}</p>
      <div className="row gap">
        <button className="btn golden-btn" onClick={() => runStamp('¡LEGENDARIA!', onComplete)} disabled={busy}>
          ✨ ¡Lo logré!
        </button>
        <button className="btn ghost small" onClick={() => runTear(onDiscard)} disabled={busy}>
          Descartar
        </button>
      </div>
      <span className="wax-seal" aria-hidden="true">✦</span>
      <Stamp text={stamp} gold />
    </div>
  );
}

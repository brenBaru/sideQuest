// ============================================================
//  SIDEQUEST - WitnessAlert (me pidieron ser testigo)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/WitnessAlert.jsx
// ============================================================
export default function WitnessAlert({ pending, onConfirm, onReject }) {
  return (
    <div className="card witness-alert">
      <p><strong>{pending.requesterName}</strong> dice que cumplió:</p>
      <p className="quest-text">“{pending.questText}”</p>
      <p className="muted small">¿Lo confirmás como testigo?</p>
      <div className="row gap">
        <button className="btn primary" onClick={() => onConfirm(pending)}>✅ Confirmar</button>
        <button className="btn ghost" onClick={() => onReject(pending.id)}>❌ No lo vi</button>
      </div>
    </div>
  );
}

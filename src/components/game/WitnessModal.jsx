// ============================================================
//  SIDEQUEST - WitnessModal (elegir quién te vio cumplir)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/WitnessModal.jsx
// ============================================================
export default function WitnessModal({ quest, others, onPick, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal" onClick={(e) => e.stopPropagation()}>
        <h3>¿Quién te vio cumplirla?</h3>
        <p className="quest-text small">“{quest.text}”</p>
        <div className="witness-grid">
          {others.map((p) => (
            <button key={p.id} className="witness-btn" onClick={() => onPick(p)}>
              <span className="avatar">{p.avatar}</span>
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        <button className="btn link" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

// ============================================================
//  SIDEQUEST - GoldenCard (la sidequest dorada / épica)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/GoldenCard.jsx
// ============================================================
export default function GoldenCard({ golden, onComplete, onDiscard }) {
  return (
    <div className="card golden-card">
      <div className="quest-head">
        <span className="tag tag-golden">✨ DORADA</span>
        <span className="reward gold-reward">+{golden.reward} ✨</span>
      </div>
      <p className="quest-text">{golden.text}</p>
      <div className="row gap">
        <button className="btn golden-btn" onClick={onComplete}>✨ ¡Lo logré!</button>
        <button className="btn ghost small" onClick={onDiscard}>Descartar</button>
      </div>
    </div>
  );
}

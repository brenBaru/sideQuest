// ============================================================
//  SIDEQUEST - Ranking (tabla de posiciones)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Ranking.jsx
// ------------------------------------------------------------
//  Si isHost, aparece un ✕ para sacar a un jugador (reasigna
//  aliado/rival de los afectados automáticamente).
// ============================================================
export default function Ranking({ players, meId, isHost = false, onKick }) {
  return (
    <div className="ranking">
      {players.map((p, i) => (
        <div className={`rank-row ${p.id === meId ? 'is-me' : ''}`} key={p.id}>
          <span className="rank-pos">{i + 1}</span>
          <span className="avatar">{p.avatar}</span>
          <span className="pname">{p.name}{p.isHost ? ' 👑' : ''}</span>
          <span className="rank-prestige">{p.prestige} ✨</span>
          {isHost && p.id !== meId && onKick && (
            <button
              className="btn link small kick-btn"
              title={`Sacar a ${p.name}`}
              onClick={() => onKick(p)}
            >
              ✕
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

// ============================================================
//  SIDEQUEST - Ranking (tabla de récords del gremio)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Ranking.jsx
// ------------------------------------------------------------
//  Si isHost, aparece un ✕ para sacar a un jugador (reasigna
//  aliado/rival de los afectados automáticamente).
// ============================================================
export default function Ranking({ players, meId, isHost = false, onKick }) {
  return (
    <div className="card ranking scoreboard">
      <div className="score-head" aria-hidden="true">
        <span>Pos · Jugador</span>
        <span>Prestigio</span>
      </div>
      {players.map((p, i) => (
        <div
          className={`rank-row ${i < 3 ? `top-${i + 1}` : ''} ${p.id === meId ? 'is-me' : ''}`}
          key={p.id}
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <span className="rank-pos">{i + 1}º</span>
          <span className="avatar">{p.avatar}</span>
          <span className="pname">{p.name}{p.isHost ? ' 👑' : ''}{p.id === meId ? ' (vos)' : ''}</span>
          <span className="rank-prestige">{p.prestige} ✨</span>
          {isHost && p.id !== meId && onKick && (
            <button
              className="btn link small kick-btn"
              title={`Sacar a ${p.name}`}
              aria-label={`Sacar a ${p.name}`}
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

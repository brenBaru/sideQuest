// ============================================================
//  SIDEQUEST - Ranking (tabla de posiciones)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Ranking.jsx
// ============================================================
export default function Ranking({ players, meId }) {
  return (
    <div className="ranking">
      {players.map((p, i) => (
        <div className={`rank-row ${p.id === meId ? 'is-me' : ''}`} key={p.id}>
          <span className="rank-pos">{i + 1}</span>
          <span className="avatar">{p.avatar}</span>
          <span className="pname">{p.name}{p.isHost ? ' 👑' : ''}</span>
          <span className="rank-prestige">{p.prestige} ✨</span>
        </div>
      ))}
    </div>
  );
}

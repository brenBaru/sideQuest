import { useEffect, useState } from 'react';
import { subscribePlayers } from '../lib/roomService.js';

export default function Results({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);

  const winner = players[0];

  // Premios secretos: para que nadie sienta que perdió.
  const mostCompleted = [...players].sort((a, b) => (b.completed || 0) - (a.completed || 0))[0];

  return (
    <div className="screen center">
      <div className="results">
        <h1>🏁 ¡Fin de la noche!</h1>

        {winner && (
          <div className="card winner-card">
            <span className="crown">👑</span>
            <span className="avatar big">{winner.avatar}</span>
            <h2>{winner.name}</h2>
            <p className="muted">Gran Maestre de la Cofradía</p>
            <strong className="big-score">{winner.prestige} ✨</strong>
          </div>
        )}

        <h3 className="section-title">Ranking final</h3>
        <div className="ranking">
          {players.map((p, i) => (
            <div className={`rank-row ${p.id === session.playerId ? 'is-me' : ''}`} key={p.id}>
              <span className="rank-pos">{i + 1}</span>
              <span className="avatar">{p.avatar}</span>
              <span className="pname">{p.name}</span>
              <span className="rank-prestige">{p.prestige} ✨</span>
            </div>
          ))}
        </div>

        {mostCompleted && (
          <div className="card award">
            🎯 <strong>Máquina de misiones:</strong> {mostCompleted.name} ({mostCompleted.completed} completadas)
          </div>
        )}

        <p className="muted small next-hint">
          Próxima iteración: acá se revela <strong>La Trama</strong> (aliados y rivales ocultos). 👀
        </p>

        <button className="btn primary big" onClick={onLeave}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

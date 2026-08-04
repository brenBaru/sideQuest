import { useEffect, useState } from 'react';
import { subscribePlayers, startGame } from '../lib/roomService.js';

export default function Lobby({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);

  const me = players.find((p) => p.id === session.playerId);
  const isHost = me?.isHost;
  const canStart = players.length >= 3; // mínimo razonable para probar

  async function handleStart() {
    setBusy(true);
    await startGame(session.code);
    // La transición de pantalla la maneja App al ver status = 'playing'.
  }

  return (
    <div className="screen">
      <header className="topbar">
        <button className="btn link" onClick={onLeave}>
          ← Salir
        </button>
        <div className="room-code">
          <span className="muted small">Código</span>
          <strong>{session.code}</strong>
        </div>
      </header>

      <div className="lobby-hero">
        <h2>Sala de espera</h2>
        <p className="muted">
          Compartí el código <strong>{session.code}</strong> para que se sumen desde el celu.
        </p>
        <span className="pill">
          {room?.validationMode === 'witness' ? '👀 Validación por testigo' : '🤝 Validación por confianza'}
        </span>
      </div>

      <div className="player-grid">
        {players.map((p) => (
          <div className="player-chip" key={p.id} style={{ borderColor: p.color }}>
            <span className="avatar">{p.avatar}</span>
            <span className="pname">
              {p.name}
              {p.isHost ? ' 👑' : ''}
              {p.id === session.playerId ? ' (vos)' : ''}
            </span>
          </div>
        ))}
      </div>

      <div className="lobby-footer">
        {isHost ? (
          <>
            <button className="btn primary big" onClick={handleStart} disabled={!canStart || busy}>
              {busy ? 'Repartiendo…' : `Empezar (${players.length} jugadores)`}
            </button>
            {!canStart && <p className="muted small">Necesitás al menos 3 jugadores para arrancar.</p>}
          </>
        ) : (
          <p className="muted center-text">Esperando a que el anfitrión inicie la partida… ⏳</p>
        )}
      </div>
    </div>
  );
}

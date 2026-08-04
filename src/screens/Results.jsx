// ============================================================
//  SIDEQUEST - Results (pantalla final + reveal de La Trama)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Results.jsx
// ============================================================
import { useEffect, useMemo, useState } from 'react';
import { subscribePlayers } from '../lib/roomService.js';

export default function Results({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [showTrama, setShowTrama] = useState(false);

  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);

  // Mapa id -> jugador, para resolver aliados/rivales por su id.
  const byId = useMemo(() => {
    const m = {};
    players.forEach((p) => (m[p.id] = p));
    return m;
  }, [players]);

  const winner = players[0];
  const me = byId[session.playerId];
  const tramaOn = room?.tramaEnabled && players.some((p) => p.allyId);

  // --- Mi historia personal en La Trama ---
  const myAlly = me?.allyId ? byId[me.allyId] : null; // quien me ayudó sin saberlo
  const myRival = me?.rivalId ? byId[me.rivalId] : null; // a quien quería superar
  const iHelped = players.find((p) => p.allyId === session.playerId); // a quién ayudé yo
  const beatRival = me && myRival ? (me.prestige || 0) > (myRival.prestige || 0) : null;

  // --- Premios secretos ---
  const mostCompleted = [...players].sort((a, b) => (b.completed || 0) - (a.completed || 0))[0];
  // Mejor aliado: quien generó más bonus (= su "ayudado" acumuló más allyBonus).
  let bestAlly = null;
  if (tramaOn) {
    let best = -1;
    players.forEach((p) => {
      const helpee = players.find((q) => q.allyId === p.id);
      const generated = helpee?.allyBonus || 0;
      if (generated > best) {
        best = generated;
        bestAlly = { player: p, generated };
      }
    });
    if (best <= 0) bestAlly = null;
  }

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

        {/* ---------------- LA TRAMA ---------------- */}
        {tramaOn && (
          <>
            <h3 className="section-title trama-title">🕵️ La Trama — tu historia secreta</h3>

            {myAlly && (
              <div className="card trama-card ally">
                <p className="trama-line">
                  <span className="trama-emoji">🤝</span> Tu <strong>aliado secreto</strong> era:
                </p>
                <div className="trama-person">
                  <span className="avatar big">{myAlly.avatar}</span>
                  <strong>{myAlly.name}</strong>
                </div>
                <p className="muted small">
                  Te dio <strong className="ember">+{me?.allyBonus || 0} ✨</strong> sin que lo supieras,
                  cada vez que cumplía una misión. 💜
                </p>
              </div>
            )}

            {iHelped && (
              <div className="card trama-card helped">
                <p className="trama-line">
                  <span className="trama-emoji">😇</span> Y vos, sin saberlo, ayudaste a:
                </p>
                <div className="trama-person">
                  <span className="avatar big">{iHelped.avatar}</span>
                  <strong>{iHelped.name}</strong>
                </div>
                <p className="muted small">
                  Le regalaste <strong className="ember">+{iHelped.allyBonus || 0} ✨</strong> a lo largo de la noche.
                </p>
              </div>
            )}

            {myRival && (
              <div className={`card trama-card rival ${beatRival ? 'win' : 'lose'}`}>
                <p className="trama-line">
                  <span className="trama-emoji">⚔️</span> Tu <strong>rival oculto</strong> era:
                </p>
                <div className="trama-person">
                  <span className="avatar big">{myRival.avatar}</span>
                  <strong>{myRival.name}</strong>
                </div>
                <p className="verdict">
                  {beatRival
                    ? `🔥 ¡Lo superaste! ${me.prestige} vs ${myRival.prestige} ✨`
                    : (me?.prestige || 0) === (myRival?.prestige || 0)
                    ? `🤝 Empate técnico: ${me.prestige} vs ${myRival.prestige} ✨`
                    : `😅 Te ganó por ${(myRival.prestige || 0) - (me.prestige || 0)} ✨. ¡Revancha!`}
                </p>
              </div>
            )}

            {/* La Trama completa: el momentazo grupal (pasar el celu) */}
            <button className="btn ghost" onClick={() => setShowTrama((v) => !v)}>
              {showTrama ? 'Ocultar la Trama completa' : '👁️ Revelar la Trama completa'}
            </button>

            {showTrama && (
              <div className="card trama-full">
                <h4 className="section-title">Quién apuntaba a quién</h4>
                {players.map((p) => (
                  <div className="trama-row" key={p.id}>
                    <span className="avatar">{p.avatar}</span>
                    <span className="pname">{p.name}</span>
                    <span className="trama-links">
                      🤝 {byId[p.allyId]?.name || '—'} · ⚔️ {byId[p.rivalId]?.name || '—'}
                    </span>
                  </div>
                ))}
                <p className="muted small legend">🤝 aliado (quien lo ayudaba) · ⚔️ rival (a quien quería superar)</p>
              </div>
            )}
          </>
        )}

        {/* ---------------- Premios secretos ---------------- */}
        <h3 className="section-title">🏆 Premios de la noche</h3>
        {mostCompleted && (
          <div className="card award">
            🎯 <strong>Máquina de misiones:</strong> {mostCompleted.name} ({mostCompleted.completed} completadas)
          </div>
        )}
        {bestAlly && (
          <div className="card award">
            😇 <strong>Mejor aliado:</strong> {bestAlly.player.name} (regaló {bestAlly.generated} ✨ a su protegido)
          </div>
        )}

        <button className="btn primary big" onClick={onLeave}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

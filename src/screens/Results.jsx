// ============================================================
//  SIDEQUEST - Results (pantalla final + reveal teatral de La Trama)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Results.jsx
// ------------------------------------------------------------
//  Reveal por ACTOS (individual, con cartas que se dan vuelta):
//   0) Intro dramática
//   1) Tu aliado secreto (flip)
//   2) A quién ayudaste (flip)
//   3) Tu rival + veredicto (flip)
//   4) Ranking + ganador + premios (+ Trama completa opcional)
//  Si no hubo Trama (menos de 3 jugadores) va directo al Acto 4.
// ============================================================
import { useEffect, useMemo, useState } from 'react';
import { subscribePlayers } from '../lib/roomService.js';

export default function Results({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [step, setStep] = useState(0);      // acto actual
  const [flipped, setFlipped] = useState(false); // carta del acto ya revelada
  const [showTrama, setShowTrama] = useState(false);

  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);

  const byId = useMemo(() => {
    const m = {};
    players.forEach((p) => (m[p.id] = p));
    return m;
  }, [players]);

  const winner = players[0];
  const me = byId[session.playerId];
  const tramaOn = room?.tramaEnabled && players.some((p) => p.allyId);

  // Mi historia en La Trama
  const myAlly = me?.allyId ? byId[me.allyId] : null;
  const myRival = me?.rivalId ? byId[me.rivalId] : null;
  const iHelped = players.find((p) => p.allyId === session.playerId);
  const beatRival = me && myRival ? (me.prestige || 0) > (myRival.prestige || 0) : null;

  // Premios
  const mostCompleted = [...players].sort((a, b) => (b.completed || 0) - (a.completed || 0))[0];
  const mostGolden = [...players].sort((a, b) => (b.goldensDone || 0) - (a.goldensDone || 0))[0];
  let bestAlly = null;
  if (tramaOn) {
    let best = -1;
    players.forEach((p) => {
      const helpee = players.find((q) => q.allyId === p.id);
      const generated = helpee?.allyBonus || 0;
      if (generated > best) { best = generated; bestAlly = { player: p, generated }; }
    });
    if (best <= 0) bestAlly = null;
  }

  // Si no hay Trama, saltamos directo al acto final.
  const FINAL = 4;
  const startStep = tramaOn ? 0 : FINAL;
  useEffect(() => { setStep(startStep); }, [startStep]);

  function next() { setFlipped(false); setStep((s) => s + 1); }

  // -------- Carta reversible reutilizable --------
  function FlipCard({ kind, teaser, person, children }) {
    return (
      <div className={`flip ${flipped ? 'is-flipped' : ''}`} onClick={() => setFlipped(true)}>
        <div className="flip-inner">
          <div className={`flip-face flip-back ${kind}`}>
            <span className="flip-q">?</span>
            <p className="flip-teaser">{teaser}</p>
            <span className="flip-hint">Tocá para revelar</span>
          </div>
          <div className={`flip-face flip-front ${kind}`}>
            {person && (
              <div className="trama-person">
                <span className="avatar big">{person.avatar}</span>
                <strong>{person.name}</strong>
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    );
  }

  // ============ ACTOS DE LA TRAMA ============
  if (tramaOn && step < FINAL) {
    return (
      <div className="screen center">
        <div className="results reveal">
          <div className="reveal-progress">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`reveal-dot ${i <= step ? 'on' : ''}`} />
            ))}
          </div>

          {/* Acto 0 — Intro */}
          {step === 0 && (
            <div className="reveal-act">
              <span className="reveal-emoji">🎭</span>
              <h1>La noche terminó</h1>
              <p className="muted">Las máscaras están por caer… Es hora de revelar La Trama.</p>
              <button className="btn primary big" onClick={next}>Revelar mi Trama →</button>
            </div>
          )}

          {/* Acto 1 — Aliado */}
          {step === 1 && (
            <div className="reveal-act">
              <h2 className="reveal-title">🤝 Tu aliado secreto</h2>
              <p className="muted small">Alguien te estuvo ayudando toda la noche sin que lo supieras…</p>
              <FlipCard kind="ally" teaser="¿Quién te sumaba puntos en secreto?" person={myAlly}>
                <p className="muted small">
                  Te dio <strong className="ember">+{me?.allyBonus || 0} ✨</strong> a lo largo de la noche. 💜
                </p>
              </FlipCard>
              {flipped && <button className="btn primary big" onClick={next}>Siguiente →</button>}
            </div>
          )}

          {/* Acto 2 — A quién ayudaste */}
          {step === 2 && (
            <div className="reveal-act">
              <h2 className="reveal-title">😇 Tu protegido</h2>
              <p className="muted small">Y vos, sin saberlo, fuiste el aliado secreto de…</p>
              {iHelped ? (
                <FlipCard kind="helped" teaser="¿A quién ayudabas sin saberlo?" person={iHelped}>
                  <p className="muted small">
                    Le regalaste <strong className="ember">+{iHelped.allyBonus || 0} ✨</strong> durante la noche.
                  </p>
                </FlipCard>
              ) : (
                <p className="muted">No tenías un protegido asignado esta noche.</p>
              )}
              {(flipped || !iHelped) && <button className="btn primary big" onClick={next}>Siguiente →</button>}
            </div>
          )}

          {/* Acto 3 — Rival */}
          {step === 3 && (
            <div className="reveal-act">
              <h2 className="reveal-title">⚔️ Tu rival oculto</h2>
              <p className="muted small">Pero alguien quería superarte en las sombras…</p>
              <FlipCard kind={`rival ${beatRival ? 'win' : 'lose'}`} teaser="¿Quién era tu rival secreto?" person={myRival}>
                <p className="verdict">
                  {beatRival
                    ? `🔥 ¡Lo superaste! ${me.prestige} vs ${myRival.prestige} ✨`
                    : (me?.prestige || 0) === (myRival?.prestige || 0)
                    ? `🤝 Empate: ${me.prestige} vs ${myRival.prestige} ✨`
                    : `😅 Te ganó por ${(myRival.prestige || 0) - (me.prestige || 0)} ✨. ¡Revancha!`}
                </p>
              </FlipCard>
              {flipped && <button className="btn primary big" onClick={next}>Ver resultados 🏁</button>}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============ ACTO FINAL — Resultados ============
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
            <div
              className={`rank-row ${p.id === session.playerId ? 'is-me' : ''}`}
              key={p.id}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="rank-pos">{i + 1}</span>
              <span className="avatar">{p.avatar}</span>
              <span className="pname">{p.name}</span>
              <span className="rank-prestige">{p.prestige} ✨</span>
            </div>
          ))}
        </div>

        {/* Trama completa (opcional) */}
        {tramaOn && (
          <>
            <button className="btn ghost" onClick={() => setShowTrama((v) => !v)}>
              {showTrama ? 'Ocultar la Trama completa' : '🗺️ Ver la Trama completa'}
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
                <p className="muted small legend">🤝 aliado · ⚔️ rival</p>
              </div>
            )}
          </>
        )}

        {/* Premios */}
        <h3 className="section-title">🏆 Premios de la noche</h3>
        {mostCompleted && (mostCompleted.completed || 0) > 0 && (
          <div className="card award">
            🎯 <strong>Máquina de misiones:</strong> {mostCompleted.name} ({mostCompleted.completed} completadas)
          </div>
        )}
        {mostGolden && (mostGolden.goldensDone || 0) > 0 && (
          <div className="card award">
            ✨ <strong>Cazador de Doradas:</strong> {mostGolden.name} ({mostGolden.goldensDone} doradas)
          </div>
        )}
        {bestAlly && (
          <div className="card award">
            😇 <strong>Mejor aliado:</strong> {bestAlly.player.name} (regaló {bestAlly.generated} ✨ a su protegido)
          </div>
        )}

        <button className="btn primary big" onClick={onLeave}>Volver al inicio</button>
      </div>
    </div>
  );
}

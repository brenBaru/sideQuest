// ============================================================
//  SIDEQUEST - Results (reveal teatral de La Trama + álbum + adivinanza)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Results.jsx
// ============================================================
import { useEffect, useMemo, useState } from 'react';
import { subscribePlayers, subscribeEvidence, purgeEvidence } from '../lib/roomService.js';
import { useRealm } from '../hooks/useRealm.js';
import Ranking from '../components/game/Ranking.jsx';

export default function Results({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [evidence, setEvidence] = useState([]);
  const [step, setStep] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showTrama, setShowTrama] = useState(false);
  const [profileId, setProfileId] = useState(null);
  const [selectedEv, setSelectedEv] = useState(null);

  const photoMode = room?.validationMode === 'photo';

  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);
  useEffect(() => {
    if (!photoMode) return;
    return subscribeEvidence(session.code, setEvidence);
  }, [session.code, photoMode]);

  const byId = useMemo(() => {
    const m = {};
    players.forEach((p) => (m[p.id] = p));
    return m;
  }, [players]);

  const evidenceByPlayer = useMemo(() => {
    const m = {};
    evidence.forEach((ev) => { (m[ev.playerId] = m[ev.playerId] || []).push(ev); });
    return m;
  }, [evidence]);

  const winner = players[0];
  const me = byId[session.playerId];
  const isHost = !!me?.isHost;
  const tramaOn = room?.tramaEnabled && players.some((p) => p.allyId);

  const myAlly = me?.allyId ? byId[me.allyId] : null;
  const myRival = me?.rivalId ? byId[me.rivalId] : null;
  const iHelped = players.find((p) => p.allyId === session.playerId);
  const beatRival = me && myRival ? (me.prestige || 0) > (myRival.prestige || 0) : null;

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

  const FINAL = 4;
  const startStep = tramaOn ? 0 : FINAL;
  useEffect(() => { setStep(startStep); }, [startStep]);

  // Los actos de La Trama se viven en La Cofradía; el resultado final, en el tablón.
  useRealm(tramaOn && step < FINAL ? 'cofradia' : 'tablon');

  function next() { setFlipped(false); setStep((s) => s + 1); }
  function openProfile(id) { setProfileId(id); setSelectedEv(null); }
  function closeProfile() { setProfileId(null); setSelectedEv(null); }

  async function handleLeave() {
    if (isHost && photoMode) {
      try { await purgeEvidence(session.code); } catch { /* no crítico */ }
    }
    onLeave();
  }

  // Carta de tarot: el dorso con el ojo de La Cofradía y, al tocarla, la persona.
  function FlipCard({ kind, numeral, arcana, teaser, person, children }) {
    return (
      <div
        className={`flip ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped(true)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(true); } }}
        role="button"
        tabIndex={0}
        aria-label={flipped ? `${arcana}: ${person?.name || ''}` : 'Dar vuelta la carta'}
      >
        <div className="flip-inner">
          <div className={`flip-face flip-back ${kind}`}>
            <span className="tarot-sigil" aria-hidden="true" />
            <p className="flip-teaser">{teaser}</p>
            <span className="flip-hint">Tocá para revelar</span>
          </div>
          <div className={`flip-face flip-front ${kind}`}>
            <span className="tarot-numeral">{numeral}</span>
            <div className="tarot-body">
              {person && (
                <div className="trama-person">
                  <span className="avatar big">{person.avatar}</span>
                  <strong>{person.name}</strong>
                </div>
              )}
              {children}
            </div>
            <span className="tarot-plate">{arcana}</span>
          </div>
        </div>
      </div>
    );
  }

  // ============ ACTOS DE LA TRAMA ============
  if (tramaOn && step < FINAL) {
    return (
      <div className="screen center cofradia">
        <div className="results reveal">
          <div className="reveal-progress">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`reveal-dot ${i <= step ? 'on' : ''}`} />
            ))}
          </div>

          {step === 0 && (
            <div className="reveal-act">
              <div className="candles" aria-hidden="true"><i /><i /><i /></div>
              <h1>La noche terminó</h1>
              <p className="muted">La Cofradía se reúne a la luz de las velas. Es hora de dar vuelta las cartas.</p>
              <button className="btn primary big" onClick={next}>Revelar mi Trama →</button>
            </div>
          )}

          {step === 1 && (
            <div className="reveal-act">
              <h2 className="reveal-title">Tu aliado secreto</h2>
              <p className="muted small">Alguien te estuvo ayudando toda la noche sin que lo supieras…</p>
              <FlipCard kind="ally" numeral="I" arcana="El Aliado" teaser="¿Quién te sumaba puntos en secreto?" person={myAlly}>
                <p className="muted small">
                  Te dio <strong className="ember">+{me?.allyBonus || 0} ✨</strong> a lo largo de la noche.
                </p>
                {me?.guessLocked && (
                  <p className="guess-verdict">{me.guessAllyCorrect ? '🎯 ¡Lo adivinaste!' : '❌ No lo adivinaste'}</p>
                )}
              </FlipCard>
              {flipped && <button className="btn primary big" onClick={next}>Siguiente →</button>}
            </div>
          )}

          {step === 2 && (
            <div className="reveal-act">
              <h2 className="reveal-title">Tu protegido</h2>
              <p className="muted small">Y vos, sin saberlo, fuiste el aliado secreto de…</p>
              {iHelped ? (
                <FlipCard kind="helped" numeral="II" arcana="El Protegido" teaser="¿A quién ayudabas sin saberlo?" person={iHelped}>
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

          {step === 3 && (
            <div className="reveal-act">
              <h2 className="reveal-title">Tu rival oculto</h2>
              <p className="muted small">Pero alguien quería superarte en las sombras…</p>
              <FlipCard kind={`rival ${beatRival ? 'win' : 'lose'}`} numeral="III" arcana="El Rival" teaser="¿Quién era tu rival secreto?" person={myRival}>
                <p className="verdict">
                  {beatRival
                    ? `🔥 ¡Lo superaste! ${me.prestige} vs ${myRival.prestige} ✨`
                    : (me?.prestige || 0) === (myRival?.prestige || 0)
                    ? `🤝 Empate: ${me.prestige} vs ${myRival.prestige} ✨`
                    : `😅 Te ganó por ${(myRival.prestige || 0) - (me.prestige || 0)} ✨. ¡Revancha!`}
                </p>
                {me?.guessLocked && (
                  <p className="guess-verdict">{me.guessRivalCorrect ? '🎯 ¡Lo adivinaste!' : '❌ No lo adivinaste'}</p>
                )}
              </FlipCard>
              {flipped && <button className="btn primary big" onClick={next}>Ver resultados 🏁</button>}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============ ACTO FINAL — Resultados ============
  const profilePlayer = profileId ? byId[profileId] : null;
  const profileItems = profileId ? (evidenceByPlayer[profileId] || []) : [];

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
        <Ranking players={players} meId={session.playerId} />

        {/* 🎯 Tu adivinanza de La Trama */}
        {tramaOn && me?.guessLocked && (
          <div className="card cofradia-card guess-card">
            <h3 className="section-title" style={{ marginBottom: 6 }}>🎯 Tus sospechas</h3>
            <p>🤝 Aliado: {me.guessAllyCorrect ? '✅ acertaste' : '❌ fallaste'}</p>
            <p>⚔️ Rival: {me.guessRivalCorrect ? '✅ acertaste' : '❌ fallaste'}</p>
            <p className="verdict">
              {me.guessBonus > 0 ? `+${me.guessBonus} ✨ de bonus por adivinar` : 'Sin bonus esta vez'}
            </p>
          </div>
        )}

        {/* Trama completa (opcional) */}
        {tramaOn && (
          <>
            <button className="btn btn-cofradia" onClick={() => setShowTrama((v) => !v)}>
              {showTrama ? 'Ocultar la Trama completa' : '🕯️ Ver la Trama completa'}
            </button>
            {showTrama && (
              <div className="card cofradia-card trama-full">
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

        {/* 📸 Álbum opcional (solo modo foto) */}
        {photoMode && evidence.length > 0 && (
          <>
            <h3 className="section-title">📸 La noche de cada jugador</h3>
            <p className="muted small">Tocá a alguien para ver los retos que cumplió con foto. Es opcional. 😄</p>
            <div className="profile-list">
              {players
                .filter((p) => (evidenceByPlayer[p.id] || []).length > 0)
                .map((p) => (
                  <button className="profile-chip" key={p.id} onClick={() => openProfile(p.id)}>
                    <span className="avatar">{p.avatar}</span>
                    <span className="pname">{p.name}</span>
                    <span className="muted small">{(evidenceByPlayer[p.id] || []).length} 📸</span>
                  </button>
                ))}
            </div>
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

        <button className="btn primary big" onClick={handleLeave}>Volver al inicio</button>
        {photoMode && evidence.length > 0 && isHost && (
          <p className="muted small center-text">Al volver, el álbum de fotos se borra. 🗑️</p>
        )}
      </div>

      {/* Modal: álbum de un jugador (lista de retos -> evidencia) */}
      {profilePlayer && (
        <div className="modal-backdrop" onClick={closeProfile}>
          <div className="card modal profile-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{profilePlayer.avatar} La noche de {profilePlayer.name}</h3>

            {!selectedEv && (
              profileItems.length === 0 ? (
                <p className="muted center-text">No subió evidencias esta noche.</p>
              ) : (
                <>
                  <p className="muted small">Elegí un reto para ver la evidencia 👇</p>
                  <div className="quest-evidence-list">
                    {profileItems.map((ev, i) => (
                      <button className="quest-evidence-row" key={ev.id} onClick={() => setSelectedEv(ev)}>
                        <span className="qe-num">{i + 1}</span>
                        <span className="qe-text">{ev.questText || 'Sidequest'}</span>
                        <span className="qe-cam">📸</span>
                      </button>
                    ))}
                  </div>
                </>
              )
            )}

            {selectedEv && (
              <div className="evidence-detail">
                <p className="qe-detail-text">📸 {selectedEv.questText || 'Sidequest'}</p>
                <img className="evidence-detail-img" src={selectedEv.dataUrl} alt={selectedEv.questText} />
                <button className="btn ghost small" onClick={() => setSelectedEv(null)}>← Volver a la lista</button>
              </div>
            )}

            <button className="btn link" onClick={closeProfile}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

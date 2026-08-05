// ============================================================
//  SIDEQUEST - Game (juego + La Trama + eventos + encargos)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Game.jsx
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  subscribePlayer,
  subscribePlayers,
  subscribePendingForMe,
  subscribePendingByMe,
  subscribeEncargosForMe,
  subscribeEncargosByMe,
  completeSidequest,
  swapSidequest,
  requestWitness,
  confirmWitness,
  rejectWitness,
  triggerRandomEvent,
  clearEvent,
  sendEncargo,
  completeEncargo,
  declineEncargo,
  endGame,
} from '../lib/roomService.js';

const ENCARGO_COST = 2; // debe coincidir con roomService

export default function Game({ session, room }) {
  const [me, setMe] = useState(null);
  const [players, setPlayers] = useState([]);
  const [pendingForMe, setPendingForMe] = useState([]);
  const [pendingByMe, setPendingByMe] = useState([]);
  const [encargosForMe, setEncargosForMe] = useState([]);
  const [encargosByMe, setEncargosByMe] = useState([]);
  const [tab, setTab] = useState('quests'); // quests | ranking
  const [witnessPick, setWitnessPick] = useState(null);

  // ---- Modal de enviar encargo ----
  const [encOpen, setEncOpen] = useState(false);
  const [encTarget, setEncTarget] = useState(null);
  const [encText, setEncText] = useState('');
  const [encReward, setEncReward] = useState(3);
  const [encBusy, setEncBusy] = useState(false);
  const [encError, setEncError] = useState('');

  // ---- La Trama / eventos: banners + toasts ----
  const bannerKey = `sq_trama_seen_${session.code}`;
  const [showTramaBanner, setShowTramaBanner] = useState(false);
  const [toast, setToast] = useState(null);
  const prevAllyBonus = useRef(null);
  const prevEventId = useRef(null);
  const prevEncCount = useRef(null);
  const toastTimer = useRef(null);

  const witnessMode = room?.validationMode === 'witness';
  const tramaOn = room?.tramaEnabled;
  const activeEvent = room?.activeEvent || null;

  useEffect(() => subscribePlayer(session.code, session.playerId, setMe), [session]);
  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);
  useEffect(() => subscribePendingForMe(session.code, session.playerId, setPendingForMe), [session]);
  useEffect(() => subscribePendingByMe(session.code, session.playerId, setPendingByMe), [session]);
  useEffect(() => subscribeEncargosForMe(session.code, session.playerId, setEncargosForMe), [session]);
  useEffect(() => subscribeEncargosByMe(session.code, session.playerId, setEncargosByMe), [session]);

  useEffect(() => {
    if (tramaOn && !localStorage.getItem(bannerKey)) setShowTramaBanner(true);
  }, [tramaOn, bannerKey]);

  function dismissBanner() {
    localStorage.setItem(bannerKey, '1');
    setShowTramaBanner(false);
  }

  // 🕵️ Aviso cuando tu aliado te sumó puntos.
  useEffect(() => {
    if (!me) return;
    const current = me.allyBonus || 0;
    if (prevAllyBonus.current === null) { prevAllyBonus.current = current; return; }
    if (current > prevAllyBonus.current) {
      const delta = current - prevAllyBonus.current;
      showToast(`🤝 Tu aliado secreto te sumó +${delta} ✨ · ¿Quién habrá sido? 🕵️`);
    }
    prevAllyBonus.current = current;
  }, [me?.allyBonus]);

  // 🌩️ Aviso cuando aparece un evento global nuevo.
  useEffect(() => {
    const id = activeEvent?.id || null;
    if (prevEventId.current === null) { prevEventId.current = id; return; }
    if (id && id !== prevEventId.current) {
      showToast(`${activeEvent.emoji} ¡EVENTO! ${activeEvent.title} — ${activeEvent.text}`, 7000);
    }
    prevEventId.current = id;
  }, [activeEvent?.id]);

  // 📜 Aviso cuando te llega un encargo nuevo.
  useEffect(() => {
    const count = encargosForMe.length;
    if (prevEncCount.current === null) { prevEncCount.current = count; return; }
    if (count > prevEncCount.current) {
      const last = encargosForMe[encargosForMe.length - 1];
      showToast(`📜 ${last?.emisorName || 'Alguien'} te mandó un encargo · +${last?.reward || 2} ✨`, 6000);
    }
    prevEncCount.current = count;
  }, [encargosForMe.length]);

  function showToast(text, ms = 5000) {
    setToast({ text });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }

  const isHost = me?.isHost;
  const others = useMemo(() => players.filter((p) => p.id !== session.playerId), [players, session.playerId]);
  const pendingQuestIds = useMemo(() => pendingByMe.map((p) => p.questId), [pendingByMe]);

  async function handleComplete(quest) {
    if (witnessMode) setWitnessPick(quest);
    else await completeSidequest(session.code, session.playerId, quest.id);
  }

  async function pickWitness(witness) {
    await requestWitness(session.code, { id: session.playerId, name: session.name }, witness, witnessPick);
    setWitnessPick(null);
  }

  function openEncargo() {
    setEncTarget(null);
    setEncText('');
    setEncReward(3);
    setEncError('');
    setEncOpen(true);
  }

  async function handleSendEncargo() {
    if (!encTarget) return setEncError('Elegí a quién se lo mandás.');
    if (!encText.trim()) return setEncError('Escribí qué le encargás.');
    setEncBusy(true);
    setEncError('');
    try {
      await sendEncargo(
        session.code,
        { id: session.playerId, name: session.name, avatar: me.avatar },
        encTarget,
        encText,
        encReward
      );
      setEncOpen(false);
    } catch (e) {
      setEncError(e.message || 'No se pudo enviar.');
    } finally {
      setEncBusy(false);
    }
  }

  if (!me) return <div className="screen center"><p className="muted">Cargando…</p></div>;

  const rank = players.findIndex((p) => p.id === session.playerId) + 1;
  const canAffordEncargo = (me.prestige || 0) >= ENCARGO_COST;

  return (
    <div className="screen">
      <header className="topbar">
        <div className="me-badge">
          <span className="avatar">{me.avatar}</span>
          <div>
            <strong>{me.name}</strong>
            <span className="muted small"> · #{rank} de {players.length}</span>
          </div>
        </div>
        <div className="prestige">
          <span className="muted small">Prestigio</span>
          <strong>{me.prestige} ✨</strong>
        </div>
      </header>

      {/* 🌩️ Evento global activo */}
      {activeEvent && (
        <div className="card event-banner">
          <span className="event-emoji">{activeEvent.emoji}</span>
          <div className="event-body">
            <strong>{activeEvent.title}</strong>
            <p className="muted small">{activeEvent.text}</p>
          </div>
          {isHost && (
            <button className="btn link small" onClick={() => clearEvent(session.code)}>Terminar</button>
          )}
        </div>
      )}

      {/* Banner inicial de La Trama */}
      {showTramaBanner && (
        <div className="card trama-banner">
          <span className="trama-banner-emoji">🕵️</span>
          <div className="trama-banner-body">
            <strong>La Trama está en marcha</strong>
            <p className="muted small">
              Tenés un <strong>aliado</strong> y un <strong>rival</strong> secretos. Cuando tu aliado
              cumple misiones, ganás puntos sin saber quién es. ¡Prestá atención para adivinarlo! 👀
            </p>
          </div>
          <button className="btn link small" onClick={dismissBanner}>Entendido</button>
        </div>
      )}

      {/* 📜 Encargos que me llegaron */}
      {encargosForMe.map((enc) => (
        <div className="card encargo-card" key={enc.id}>
          <div className="encargo-head">
            <span className="encargo-from">📜 {enc.emisorAvatar || ''} {enc.emisorName} te encarga:</span>
            <span className="reward">+{enc.reward} ✨</span>
          </div>
          <p className="quest-text">{enc.text}</p>
          <div className="row gap">
            <button className="btn primary" onClick={() => completeEncargo(session.code, enc)}>
              ✅ Lo cumplí
            </button>
            <button className="btn ghost small" onClick={() => declineEncargo(session.code, enc.id)}>
              🙅 Pasar
            </button>
          </div>
        </div>
      ))}

      {/* Avisos: soy testigo de algo */}
      {pendingForMe.map((pend) => (
        <div className="card witness-alert" key={pend.id}>
          <p><strong>{pend.requesterName}</strong> dice que cumplió:</p>
          <p className="quest-text">“{pend.questText}”</p>
          <p className="muted small">¿Lo confirmás como testigo?</p>
          <div className="row gap">
            <button className="btn primary" onClick={() => confirmWitness(session.code, pend)}>✅ Confirmar</button>
            <button className="btn ghost" onClick={() => rejectWitness(session.code, pend.id)}>❌ No lo vi</button>
          </div>
        </div>
      ))}

      <nav className="tabs">
        <button className={tab === 'quests' ? 'on' : ''} onClick={() => setTab('quests')}>Mis sidequests</button>
        <button className={tab === 'ranking' ? 'on' : ''} onClick={() => setTab('ranking')}>Ranking</button>
      </nav>

      {tab === 'quests' && (
        <div className="quest-list">
          {(me.sidequests || []).map((q) => {
            const waiting = pendingQuestIds.includes(q.id);
            return (
              <div className="card quest" key={q.id}>
                <div className="quest-head">
                  <span className={`tag tag-${q.tag}`}>{q.tag}{q.custom ? ' ✍️' : ''}</span>
                  <span className="reward">+{q.reward} ✨</span>
                </div>
                <p className="quest-text">{q.text}</p>
                {waiting ? (
                  <p className="waiting">⏳ Esperando confirmación…</p>
                ) : (
                  <div className="row gap">
                    <button className="btn primary" onClick={() => handleComplete(q)}>
                      {witnessMode ? '👀 Reclamar' : '✅ Completar'}
                    </button>
                    <button className="btn ghost small" onClick={() => swapSidequest(session.code, session.playerId, q.id)}>
                      🔄 Cambiar
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {/* Enviar un encargo */}
          <button
            className="btn ghost send-encargo"
            onClick={openEncargo}
            disabled={!canAffordEncargo}
            title={canAffordEncargo ? '' : `Necesitás ${ENCARGO_COST} ✨`}
          >
            📜 Enviar un encargo {canAffordEncargo ? `(cuesta ${ENCARGO_COST} ✨)` : `(te faltan ✨)`}
          </button>

          {/* Encargos que envié, esperando respuesta */}
          {encargosByMe.length > 0 && (
            <div className="sent-list">
              <p className="muted small">Encargos que enviaste:</p>
              {encargosByMe.map((enc) => (
                <div className="sent-item" key={enc.id}>
                  <span className="sent-text">→ {enc.targetName}: “{enc.text}”</span>
                  <span className="muted small">⏳ +{enc.reward} ✨</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'ranking' && (
        <div className="ranking">
          {players.map((p, i) => (
            <div className={`rank-row ${p.id === session.playerId ? 'is-me' : ''}`} key={p.id}>
              <span className="rank-pos">{i + 1}</span>
              <span className="avatar">{p.avatar}</span>
              <span className="pname">{p.name}{p.isHost ? ' 👑' : ''}</span>
              <span className="rank-prestige">{p.prestige} ✨</span>
            </div>
          ))}
        </div>
      )}

      {/* Selector de testigo */}
      {witnessPick && (
        <div className="modal-backdrop" onClick={() => setWitnessPick(null)}>
          <div className="card modal" onClick={(e) => e.stopPropagation()}>
            <h3>¿Quién te vio cumplirla?</h3>
            <p className="quest-text small">“{witnessPick.text}”</p>
            <div className="witness-grid">
              {others.map((p) => (
                <button key={p.id} className="witness-btn" onClick={() => pickWitness(p)}>
                  <span className="avatar">{p.avatar}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
            <button className="btn link" onClick={() => setWitnessPick(null)}>Cancelar</button>
          </div>
        </div>
      )}

      {/* Modal: enviar encargo */}
      {encOpen && (
        <div className="modal-backdrop" onClick={() => setEncOpen(false)}>
          <div className="card modal" onClick={(e) => e.stopPropagation()}>
            <h3>📜 Enviar un encargo</h3>
            <p className="muted small">Cuesta {ENCARGO_COST} ✨. Si lo cumple, gana la recompensa y vos ganás +1 de comisión.</p>

            <div className="field">
              <span>¿A quién?</span>
              <div className="witness-grid">
                {others.map((p) => (
                  <button
                    key={p.id}
                    className={`witness-btn ${encTarget?.id === p.id ? 'sel' : ''}`}
                    onClick={() => setEncTarget(p)}
                  >
                    <span className="avatar">{p.avatar}</span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <label className="field">
              <span>¿Qué le encargás?</span>
              <input
                value={encText}
                onChange={(e) => setEncText(e.target.value)}
                placeholder="Ej: Lográ que Cami te choque los cinco"
                maxLength={120}
              />
            </label>

            <label className="field">
              <span>Recompensa</span>
              <select className="select" value={encReward} onChange={(e) => setEncReward(Number(e.target.value))}>
                {[2, 3, 4].map((n) => <option key={n} value={n}>+{n} ✨</option>)}
              </select>
            </label>

            {encError && <p className="error">{encError}</p>}

            <div className="row gap">
              <button className="btn primary" onClick={handleSendEncargo} disabled={encBusy}>
                {encBusy ? 'Enviando…' : `Enviar (−${ENCARGO_COST} ✨)`}
              </button>
              <button className="btn link" onClick={() => setEncOpen(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="toast" onClick={() => setToast(null)}>{toast.text}</div>
      )}

      {isHost && (
        <footer className="host-footer">
          {!activeEvent && (
            <button className="btn ghost" onClick={() => triggerRandomEvent(session.code)}>🌩️ Lanzar evento</button>
          )}
          <button className="btn danger-ghost" onClick={() => endGame(session.code)}>🏁 Terminar la noche</button>
        </footer>
      )}
    </div>
  );
}

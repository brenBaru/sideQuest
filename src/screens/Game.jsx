// ============================================================
//  SIDEQUEST - Game (juego + La Trama + eventos globales)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Game.jsx
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  subscribePlayer,
  subscribePlayers,
  subscribePendingForMe,
  subscribePendingByMe,
  completeSidequest,
  swapSidequest,
  requestWitness,
  confirmWitness,
  rejectWitness,
  triggerRandomEvent,
  clearEvent,
  endGame,
} from '../lib/roomService.js';

export default function Game({ session, room }) {
  const [me, setMe] = useState(null);
  const [players, setPlayers] = useState([]);
  const [pendingForMe, setPendingForMe] = useState([]); // soy testigo
  const [pendingByMe, setPendingByMe] = useState([]); // yo pedí confirmación
  const [tab, setTab] = useState('quests'); // quests | ranking
  const [witnessPick, setWitnessPick] = useState(null); // quest en proceso de elegir testigo

  // ---- La Trama: banner inicial + toast de punto de aliado ----
  const bannerKey = `sq_trama_seen_${session.code}`;
  const [showTramaBanner, setShowTramaBanner] = useState(false);
  const [toast, setToast] = useState(null); // { text }
  const prevAllyBonus = useRef(null); // para detectar cuándo SUBE
  const prevEventId = useRef(null); // para avisar cuando cae un evento nuevo
  const toastTimer = useRef(null);

  const witnessMode = room?.validationMode === 'witness';
  const tramaOn = room?.tramaEnabled;
  const activeEvent = room?.activeEvent || null;

  useEffect(() => subscribePlayer(session.code, session.playerId, setMe), [session]);
  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);
  useEffect(() => subscribePendingForMe(session.code, session.playerId, setPendingForMe), [session]);
  useEffect(() => subscribePendingByMe(session.code, session.playerId, setPendingByMe), [session]);

  // Mostrar el banner de La Trama una sola vez por sala (se recuerda en el celu).
  useEffect(() => {
    if (tramaOn && !localStorage.getItem(bannerKey)) {
      setShowTramaBanner(true);
    }
  }, [tramaOn, bannerKey]);

  function dismissBanner() {
    localStorage.setItem(bannerKey, '1');
    setShowTramaBanner(false);
  }

  // 🕵️ Detectar cuando tu aliado secreto te sumó puntos -> toast para adivinar.
  useEffect(() => {
    if (!me) return;
    const current = me.allyBonus || 0;
    if (prevAllyBonus.current === null) {
      prevAllyBonus.current = current; // primera lectura: guardamos sin avisar
      return;
    }
    if (current > prevAllyBonus.current) {
      const delta = current - prevAllyBonus.current;
      showToast(`🤝 Tu aliado secreto te sumó +${delta} ✨ · ¿Quién habrá sido? 🕵️`);
    }
    prevAllyBonus.current = current;
  }, [me?.allyBonus]);

  // 🌩️ Detectar cuando aparece un evento global nuevo -> aviso dramático.
  useEffect(() => {
    const id = activeEvent?.id || null;
    if (prevEventId.current === null) {
      prevEventId.current = id; // primera lectura
      return;
    }
    if (id && id !== prevEventId.current) {
      showToast(`${activeEvent.emoji} ¡EVENTO! ${activeEvent.title} — ${activeEvent.text}`, 7000);
    }
    prevEventId.current = id;
  }, [activeEvent?.id]);

  function showToast(text, ms = 5000) {
    setToast({ text });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }

  const isHost = me?.isHost;
  const others = useMemo(() => players.filter((p) => p.id !== session.playerId), [players, session.playerId]);
  const pendingQuestIds = useMemo(() => pendingByMe.map((p) => p.questId), [pendingByMe]);

  async function handleComplete(quest) {
    if (witnessMode) {
      setWitnessPick(quest); // abrimos selector de testigo
    } else {
      await completeSidequest(session.code, session.playerId, quest.id);
    }
  }

  async function pickWitness(witness) {
    await requestWitness(session.code, { id: session.playerId, name: session.name }, witness, witnessPick);
    setWitnessPick(null);
  }

  if (!me) return <div className="screen center"><p className="muted">Cargando…</p></div>;

  const rank = players.findIndex((p) => p.id === session.playerId) + 1;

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

      {/* 🌩️ Banner del evento global activo */}
      {activeEvent && (
        <div className="card event-banner">
          <span className="event-emoji">{activeEvent.emoji}</span>
          <div className="event-body">
            <strong>{activeEvent.title}</strong>
            <p className="muted small">{activeEvent.text}</p>
          </div>
          {isHost && (
            <button className="btn link small" onClick={() => clearEvent(session.code)}>
              Terminar
            </button>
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

      {/* Avisos: soy testigo de algo */}
      {pendingForMe.map((pend) => (
        <div className="card witness-alert" key={pend.id}>
          <p>
            <strong>{pend.requesterName}</strong> dice que cumplió:
          </p>
          <p className="quest-text">“{pend.questText}”</p>
          <p className="muted small">¿Lo confirmás como testigo?</p>
          <div className="row gap">
            <button className="btn primary" onClick={() => confirmWitness(session.code, pend)}>
              ✅ Confirmar
            </button>
            <button className="btn ghost" onClick={() => rejectWitness(session.code, pend.id)}>
              ❌ No lo vi
            </button>
          </div>
        </div>
      ))}

      <nav className="tabs">
        <button className={tab === 'quests' ? 'on' : ''} onClick={() => setTab('quests')}>
          Mis sidequests
        </button>
        <button className={tab === 'ranking' ? 'on' : ''} onClick={() => setTab('ranking')}>
          Ranking
        </button>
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

      {/* Selector de testigo (modal simple) */}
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
            <button className="btn link" onClick={() => setWitnessPick(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Toast (punto de aliado / evento nuevo) */}
      {toast && (
        <div className="toast" onClick={() => setToast(null)}>
          {toast.text}
        </div>
      )}

      {isHost && (
        <footer className="host-footer">
          {!activeEvent && (
            <button className="btn ghost" onClick={() => triggerRandomEvent(session.code)}>
              🌩️ Lanzar evento
            </button>
          )}
          <button className="btn danger-ghost" onClick={() => endGame(session.code)}>
            🏁 Terminar la noche
          </button>
        </footer>
      )}
    </div>
  );
}

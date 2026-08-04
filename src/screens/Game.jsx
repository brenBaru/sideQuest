import { useEffect, useMemo, useState } from 'react';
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
  endGame,
} from '../lib/roomService.js';

export default function Game({ session, room }) {
  const [me, setMe] = useState(null);
  const [players, setPlayers] = useState([]);
  const [pendingForMe, setPendingForMe] = useState([]); // soy testigo
  const [pendingByMe, setPendingByMe] = useState([]); // yo pedí confirmación
  const [tab, setTab] = useState('quests'); // quests | ranking
  const [witnessPick, setWitnessPick] = useState(null); // quest en proceso de elegir testigo

  const witnessMode = room?.validationMode === 'witness';

  useEffect(() => subscribePlayer(session.code, session.playerId, setMe), [session]);
  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);
  useEffect(() => subscribePendingForMe(session.code, session.playerId, setPendingForMe), [session]);
  useEffect(() => subscribePendingByMe(session.code, session.playerId, setPendingByMe), [session]);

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
                  <span className={`tag tag-${q.tag}`}>{q.tag}</span>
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

      {isHost && (
        <footer className="host-footer">
          <button className="btn danger-ghost" onClick={() => endGame(session.code)}>
            🏁 Terminar la noche
          </button>
        </footer>
      )}
    </div>
  );
}

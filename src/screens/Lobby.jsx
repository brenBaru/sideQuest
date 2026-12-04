// ============================================================
//  SIDEQUEST - Lobby (sala de espera + misiones custom + pista de la Trama)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Lobby.jsx
// ============================================================
import { useEffect, useState } from 'react';
import {
  subscribePlayers, startGame, addCustomQuest, removeCustomQuest,
  setTramaQuestion, setMyAnswer,
} from '../lib/roomService.js';
import { TAGS } from '../data/sidequests.js';
import HowToPlay from '../components/HowToPlay.jsx';

function validationLabel(mode) {
  if (mode === 'witness') return '👀 Validación por testigo';
  if (mode === 'photo') return '📸 Validación por foto';
  return '🤝 Validación por confianza';
}

export default function Lobby({ session, room, onLeave }) {
  const [players, setPlayers] = useState([]);
  const [busy, setBusy] = useState(false);
  const [showHowTo, setShowHowTo] = useState(false);

  // Misión custom
  const [text, setText] = useState('');
  const [tag, setTag] = useState('social');
  const [kind, setKind] = useState('normal');
  const [reward, setReward] = useState(2);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  // Pista de la Trama
  const [questionDraft, setQuestionDraft] = useState('');
  const [answerDraft, setAnswerDraft] = useState('');

  useEffect(() => subscribePlayers(session.code, setPlayers), [session.code]);

  const me = players.find((p) => p.id === session.playerId);
  const isHost = me?.isHost;
  const canStart = players.length >= 3;
  const customQuests = room?.customQuests || [];
  const customGoldens = room?.customGoldens || [];
  const isRemote = room?.gameMode === 'remote';
  const isGolden = kind === 'golden';
  const rewardOptions = isGolden ? [5, 6] : [1, 2, 3, 4];
  const tramaQuestion = room?.tramaQuestion || '';

  // Precargamos borradores desde el estado remoto.
  useEffect(() => { setQuestionDraft(tramaQuestion); }, [tramaQuestion]);
  useEffect(() => { if (me && answerDraft === '') setAnswerDraft(me.answer || ''); }, [me?.id]);

  function pickKind(k) { setKind(k); setReward(k === 'golden' ? 6 : 2); }

  async function handleStart() { setBusy(true); await startGame(session.code); }

  async function handleAdd() {
    if (!text.trim()) return setError('Escribí el texto de la misión.');
    setAdding(true); setError('');
    try {
      await addCustomQuest(session.code, { text, tag, reward, authorName: session.name, kind });
      setText(''); setReward(isGolden ? 6 : 2);
    } catch (e) { setError(e.message || 'No se pudo agregar.'); }
    finally { setAdding(false); }
  }

  return (
    <div className="screen">
      <header className="topbar">
        <button className="btn link" onClick={onLeave}>← Salir</button>
        <div className="room-code">
          <span className="muted small">Código</span>
          <strong>{session.code}</strong>
        </div>
      </header>

      <div className="lobby-hero">
        <h2>La taberna</h2>
        <p className="muted">Mientras llega la gente, compartí el código <strong>{session.code}</strong> para que se sumen desde el celu.</p>
        <div className="lobby-pills">
          <span className="pill">{isRemote ? '🌐 A distancia' : '🏠 Presencial'}</span>
          <span className="pill">{validationLabel(room?.validationMode)}</span>
        </div>
        <div><button className="btn link" onClick={() => setShowHowTo(true)}>❓ ¿Cómo se juega?</button></div>
      </div>

      <p className="party-title">Tu grupo · {players.length}</p>
      <div className="player-grid">
        {players.map((p, i) => (
          <div className="player-chip" key={p.id} style={{ '--pc': p.color, animationDelay: `${i * 60}ms` }}>
            <span className="avatar">{p.avatar}</span>
            <span className="pname">
              {p.name}{p.isHost ? ' 👑' : ''}{p.id === session.playerId ? ' (vos)' : ''}
            </span>
          </div>
        ))}
      </div>

      {/* 🕵️ Pista de la Trama: pregunta (host) + respuesta (todos) */}
      <div className="card stack cofradia-card">
        <div>
          <h3 style={{ marginBottom: 4 }}>🕯️ Pista del rival</h3>
          <p className="muted small">
            Opcional. El anfitrión hace una pregunta y todos responden en secreto. Cada jugador recibirá la respuesta de su rival como pista.
          </p>
        </div>

        {isHost && (
          <div className="field">
            <span>Pregunta para todos</span>
            <div className="row gap">
              <input style={{ flex: 1 }} value={questionDraft}
                onChange={(e) => setQuestionDraft(e.target.value)}
                placeholder="Ej: ¿Cuál es tu color favorito?" maxLength={80} />
              <button className="btn ghost small" onClick={() => setTramaQuestion(session.code, questionDraft)}>
                Guardar
              </button>
            </div>
          </div>
        )}

        {tramaQuestion ? (
          <div className="field">
            <span>{tramaQuestion}</span>
            <div className="row gap">
              <input style={{ flex: 1 }} value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                placeholder="Tu respuesta…" maxLength={60} />
              <button className="btn ghost small" onClick={() => setMyAnswer(session.code, session.playerId, answerDraft)}>
                {me?.answer ? '✓ Guardado' : 'Guardar'}
              </button>
            </div>
          </div>
        ) : (
          !isHost && <p className="muted small">El anfitrión todavía no configuró la pregunta.</p>
        )}
      </div>

      {/* ✍️ Misiones custom */}
      <div className="card stack">
        <div>
          <h3 style={{ marginBottom: 4 }}>✍️ Clavá tus propios carteles</h3>
          <p className="muted small">Cualquiera puede sumar sidequests para <strong>esta noche</strong>. Se mezclan con las del juego.</p>
        </div>

        <div className="field">
          <span>Tipo de misión</span>
          <div className="toggle">
            <button className={!isGolden ? 'on' : ''} onClick={() => pickKind('normal')}>Normal</button>
            <button className={isGolden ? 'on' : ''} onClick={() => pickKind('golden')}>✨ Dorada</button>
          </div>
          <p className="muted small">
            {isGolden ? 'Épica: se desbloquea al encadenar misiones. Vale 5–6 ✨.' : 'Se reparte como una de las 3 misiones activas.'}
          </p>
        </div>

        <label className="field">
          <span>Misión</span>
          <input value={text} onChange={(e) => setText(e.target.value)}
            placeholder={isGolden ? 'Ej: Lográ que todo el grupo se saque una foto sin proponerlo' : 'Ej: Conseguí que alguien te cuente un secreto tonto'}
            maxLength={140} />
        </label>

        <div className="row gap">
          <label className="field" style={{ flex: 1 }}>
            <span>Categoría</span>
            <select className="select" value={tag} onChange={(e) => setTag(e.target.value)}>
              {TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <label className="field" style={{ width: 110 }}>
            <span>Prestigio</span>
            <select className="select" value={reward} onChange={(e) => setReward(Number(e.target.value))}>
              {rewardOptions.map((n) => <option key={n} value={n}>+{n} ✨</option>)}
            </select>
          </label>
        </div>

        {error && <p className="error">{error}</p>}
        <button className="btn primary" onClick={handleAdd} disabled={adding}>
          {adding ? 'Agregando…' : (isGolden ? '➕ Agregar dorada ✨' : '➕ Agregar misión')}
        </button>

        {customQuests.length > 0 && (
          <div className="custom-list">
            <p className="muted small">{customQuests.length} misión{customQuests.length === 1 ? '' : 'es'} normal{customQuests.length === 1 ? '' : 'es'} de la sala:</p>
            {customQuests.map((q) => (
              <div className="custom-item" key={q.id}>
                <span className={`tag tag-${q.tag}`}>{q.tag}</span>
                <span className="custom-text">{q.text}</span>
                <span className="reward">+{q.reward} ✨</span>
                <button className="btn link small" title="Quitar" onClick={() => removeCustomQuest(session.code, q)}>✕</button>
              </div>
            ))}
          </div>
        )}

        {customGoldens.length > 0 && (
          <div className="custom-list">
            <p className="muted small">{customGoldens.length} dorada{customGoldens.length === 1 ? '' : 's'} ✨ de la sala:</p>
            {customGoldens.map((q) => (
              <div className="custom-item" key={q.id}>
                <span className="tag tag-golden">✨ dorada</span>
                <span className="custom-text">{q.text}</span>
                <span className="reward gold-reward">+{q.reward} ✨</span>
                <button className="btn link small" title="Quitar" onClick={() => removeCustomQuest(session.code, q)}>✕</button>
              </div>
            ))}
          </div>
        )}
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
          <p className="muted center-text waiting-host">Esperando a que el anfitrión inicie la partida…</p>
        )}
      </div>

      {showHowTo && <HowToPlay onClose={() => setShowHowTo(false)} />}
    </div>
  );
}

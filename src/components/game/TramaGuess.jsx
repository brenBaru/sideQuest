// ============================================================
//  SIDEQUEST - TramaGuess (bloc de notas + pista + adivinar aliado/rival)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/TramaGuess.jsx
// ============================================================
import { useEffect, useState } from 'react';
import { GUESS_ALLY_BONUS, GUESS_RIVAL_BONUS } from '../../lib/constants.js';

export default function TramaGuess({ code, me, others, question, onSubmit }) {
  const notesKey = `sq_notes_${code}_${me.id}`;
  const [notes, setNotes] = useState(() => {
    try { return localStorage.getItem(notesKey) || ''; } catch { return ''; }
  });
  const [ally, setAlly] = useState(me.guessAllyId || '');
  const [rival, setRival] = useState(me.guessRivalId || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const locked = !!me.guessLocked;

  useEffect(() => {
    try { localStorage.setItem(notesKey, notes); } catch { /* ignore */ }
  }, [notes, notesKey]);

  const nameOf = (id) => others.find((p) => p.id === id)?.name || '—';

  async function handleConfirm() {
    if (!ally || !rival) return setError('Elegí a tu aliado y a tu rival.');
    if (ally === rival) return setError('Tu aliado y tu rival no pueden ser la misma persona.');
    setBusy(true);
    setError('');
    try {
      await onSubmit(ally, rival);
    } catch (e) {
      setError(e.message || 'No se pudo confirmar.');
      setBusy(false);
    }
  }

  return (
    <div className="trama-tab cofradia">
      <div className="trama-intro">
        <div className="candles" aria-hidden="true"><i /><i /><i /></div>
        <h2>La Cofradía</h2>
        <p className="muted">Lo que se dice acá, queda entre vos y las velas.</p>
      </div>

      {/* Pista del rival */}
      {me.rivalClue ? (
        <div className="card clue-card">
          <p className="clue-line"><strong>Un susurro sobre tu rival</strong></p>
          {question ? <p className="muted small">{question}</p> : null}
          <p className="clue-answer">“{me.rivalClue}”</p>
        </div>
      ) : (
        <div className="card">
          <p className="muted small">
            🔍 No hay pista del rival esta noche (el anfitrión no configuró una pregunta).
          </p>
        </div>
      )}

      {/* Bloc de notas */}
      <div className="card stack">
        <div>
          <h3 style={{ marginBottom: 4 }}>Tus sospechas</h3>
          <p className="muted small">Anotá pistas: quién te habla mucho, quién parece ayudarte… Solo lo ves vos.</p>
        </div>
        <textarea
          className="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ej: Cuando completé una misión, a Cami le subió el puntaje…"
          rows={5}
        />
      </div>

      {/* Adivinanza */}
      <div className="card stack">
        <div>
          <h3 style={{ marginBottom: 4 }}>Revelá La Trama</h3>
          <p className="muted small">
            Si acertás, ganás puntos extra: +{GUESS_ALLY_BONUS} por tu aliado y +{GUESS_RIVAL_BONUS} por tu rival.
            Se revela al final. Se confirma una sola vez.
          </p>
        </div>

        {locked ? (
          <div className="guess-locked">
            <p>🔒 Sospechas selladas</p>
            <p className="muted small">🤝 Aliado: <strong>{nameOf(me.guessAllyId)}</strong></p>
            <p className="muted small">⚔️ Rival: <strong>{nameOf(me.guessRivalId)}</strong></p>
            <p className="muted small">El resultado se revela al terminar la noche. 👀</p>
          </div>
        ) : (
          <>
            <label className="field">
              <span>🤝 Creo que mi aliado es…</span>
              <select className="select" value={ally} onChange={(e) => setAlly(e.target.value)}>
                <option value="">Elegí…</option>
                {others.map((p) => (<option key={p.id} value={p.id}>{p.avatar} {p.name}</option>))}
              </select>
            </label>
            <label className="field">
              <span>⚔️ Creo que mi rival es…</span>
              <select className="select" value={rival} onChange={(e) => setRival(e.target.value)}>
                <option value="">Elegí…</option>
                {others.map((p) => (<option key={p.id} value={p.id}>{p.avatar} {p.name}</option>))}
              </select>
            </label>
            {error && <p className="error">{error}</p>}
            <button className="btn primary" onClick={handleConfirm} disabled={busy}>
              {busy ? 'Confirmando…' : '🔒 Confirmar mis sospechas'}
            </button>
            <p className="muted small center-text">Ojo: una vez confirmadas, no se pueden cambiar.</p>
          </>
        )}
      </div>
    </div>
  );
}

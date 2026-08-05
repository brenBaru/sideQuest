// ============================================================
//  SIDEQUEST - SendEncargoModal (enviar un encargo dirigido)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/SendEncargoModal.jsx
// ------------------------------------------------------------
//  Autocontenido: maneja su propio estado (target, texto,
//  recompensa, error). El padre solo le pasa `onSend`.
// ============================================================
import { useState } from 'react';
import { ENCARGO_COST } from '../../lib/constants.js';

export default function SendEncargoModal({ others, onSend, onClose }) {
  const [target, setTarget] = useState(null);
  const [text, setText] = useState('');
  const [reward, setReward] = useState(3);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleSend() {
    if (!target) return setError('Elegí a quién se lo mandás.');
    if (!text.trim()) return setError('Escribí qué le encargás.');
    setBusy(true);
    setError('');
    try {
      await onSend(target, text, reward);
      onClose();
    } catch (e) {
      setError(e.message || 'No se pudo enviar.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal" onClick={(e) => e.stopPropagation()}>
        <h3>📜 Enviar un encargo</h3>
        <p className="muted small">
          Cuesta {ENCARGO_COST} ✨. Si lo cumple, gana la recompensa y vos ganás +1 de comisión.
        </p>

        <div className="field">
          <span>¿A quién?</span>
          <div className="witness-grid">
            {others.map((p) => (
              <button
                key={p.id}
                className={`witness-btn ${target?.id === p.id ? 'sel' : ''}`}
                onClick={() => setTarget(p)}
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
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ej: Lográ que Cami te choque los cinco"
            maxLength={120}
          />
        </label>

        <label className="field">
          <span>Recompensa</span>
          <select className="select" value={reward} onChange={(e) => setReward(Number(e.target.value))}>
            {[2, 3, 4].map((n) => <option key={n} value={n}>+{n} ✨</option>)}
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <div className="row gap">
          <button className="btn primary" onClick={handleSend} disabled={busy}>
            {busy ? 'Enviando…' : `Enviar (−${ENCARGO_COST} ✨)`}
          </button>
          <button className="btn link" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

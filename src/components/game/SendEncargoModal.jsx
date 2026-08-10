// ============================================================
//  SIDEQUEST - SendEncargoModal (enviar un encargo a UNO o VARIOS)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/SendEncargoModal.jsx
// ------------------------------------------------------------
//  Autocontenido: elegís uno o varios destinatarios, el texto y
//  la recompensa. El costo es ENCARGO_COST por persona; se valida
//  contra el presupuesto (budget) del emisor.
// ============================================================
import { useState } from 'react';
import { ENCARGO_COST, MAX_ENCARGO_TARGETS } from '../../lib/constants.js';

export default function SendEncargoModal({ others, budget = 0, onSend, onClose }) {
  const [selected, setSelected] = useState([]); // array de jugadores
  const [text, setText] = useState('');
  const [reward, setReward] = useState(3);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const maxByBudget = Math.floor(budget / ENCARGO_COST);
  const maxTargets = Math.min(MAX_ENCARGO_TARGETS, maxByBudget || 0);
  const totalCost = ENCARGO_COST * selected.length;

  function toggle(p) {
    setError('');
    setSelected((cur) => {
      const isSel = cur.some((x) => x.id === p.id);
      if (isSel) return cur.filter((x) => x.id !== p.id);
      if (cur.length >= maxTargets) {
        setError(`Podés mandar a ${maxTargets} como máximo (${ENCARGO_COST} ✨ c/u).`);
        return cur;
      }
      return [...cur, p];
    });
  }

  async function handleSend() {
    if (selected.length === 0) return setError('Elegí al menos una persona.');
    if (!text.trim()) return setError('Escribí qué le encargás.');
    setBusy(true);
    setError('');
    try {
      await onSend(selected, text, reward);
      onClose();
    } catch (e) {
      setError(e.message || 'No se pudo enviar.');
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal" onClick={(e) => e.stopPropagation()}>
        <h3>📜 Enviar un encargo</h3>
        <p className="muted small">
          Cuesta {ENCARGO_COST} ✨ por persona. Si lo cumplen, ganan la recompensa y vos ganás +1 de comisión.
          Si te lo rechazan, recuperás 1 ✨.
        </p>

        <div className="field">
          <span>¿A quién? (podés elegir varios)</span>
          <div className="witness-grid">
            {others.map((p) => {
              const isSel = selected.some((x) => x.id === p.id);
              return (
                <button
                  key={p.id}
                  className={`witness-btn ${isSel ? 'sel' : ''}`}
                  onClick={() => toggle(p)}
                >
                  <span className="avatar">{p.avatar}</span>
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
          <p className="muted small">
            {selected.length > 0
              ? `${selected.length} seleccionado${selected.length === 1 ? '' : 's'} · costo total ${totalCost} ✨`
              : `Tenés ${budget} ✨ (alcanza para ${maxTargets || 0} persona${maxTargets === 1 ? '' : 's'})`}
          </p>
        </div>

        <label className="field">
          <span>¿Qué les encargás?</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ej: Lográ que Cami te choque los cinco"
            maxLength={120}
          />
        </label>

        <label className="field">
          <span>Recompensa (para quien lo cumpla)</span>
          <select className="select" value={reward} onChange={(e) => setReward(Number(e.target.value))}>
            {[2, 3, 4].map((n) => <option key={n} value={n}>+{n} ✨</option>)}
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <div className="row gap">
          <button className="btn primary" onClick={handleSend} disabled={busy || selected.length === 0}>
            {busy ? 'Enviando…' : `Enviar (−${totalCost} ✨)`}
          </button>
          <button className="btn link" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

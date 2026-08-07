// ============================================================
//  SIDEQUEST - PhotoEvidenceModal (subir foto como evidencia)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/PhotoEvidenceModal.jsx
// ------------------------------------------------------------
//  Autocontenido: toma la foto (cámara O galería), la comprime,
//  muestra preview y la envía. El padre solo pasa `onSubmit`.
//  NOTA: sin `capture`, el celu ofrece elegir cámara o galería.
// ============================================================
import { useState } from 'react';
import { fileToCompressedDataUrl } from '../../lib/photo.js';

export default function PhotoEvidenceModal({ quest, onSubmit, onClose }) {
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const url = await fileToCompressedDataUrl(file);
      setPreview(url);
    } catch (err) {
      setError(err.message || 'No se pudo procesar la imagen.');
    }
  }

  async function handleConfirm() {
    if (!preview) return setError('Subí una foto primero.');
    setBusy(true);
    setError('');
    try {
      await onSubmit(preview);
      onClose();
    } catch (err) {
      setError(err.message || 'No se pudo enviar la evidencia.');
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal" onClick={(e) => e.stopPropagation()}>
        <h3>📸 Evidencia de tu sidequest</h3>
        <p className="quest-text small">“{quest.text}”</p>

        {preview ? (
          <img className="evidence-preview" src={preview} alt="Vista previa de la evidencia" />
        ) : (
          <label className="photo-drop">
            <span className="photo-drop-emoji">📷</span>
            <span>Tocá para sacar una foto o elegir de la galería</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              style={{ display: 'none' }}
            />
          </label>
        )}

        {preview && (
          <label className="btn ghost small photo-retake">
            🔄 Cambiar foto
            <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
          </label>
        )}

        <p className="muted small">La foto se borra al terminar la partida. 🗑️</p>
        {error && <p className="error">{error}</p>}

        <div className="row gap">
          <button className="btn primary" onClick={handleConfirm} disabled={busy || !preview}>
            {busy ? 'Subiendo…' : '✅ Subir y completar'}
          </button>
          <button className="btn link" onClick={onClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

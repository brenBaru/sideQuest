// ============================================================
//  SIDEQUEST - EvidenceGallery (galería de fotos-evidencia)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/EvidenceGallery.jsx
// ------------------------------------------------------------
//  Muestra las evidencias subidas durante la partida. Tocá una
//  foto para verla en grande. Todo se borra al terminar la noche.
// ============================================================
import { useState } from 'react';

export default function EvidenceGallery({ items }) {
  const [zoom, setZoom] = useState(null);

  if (!items.length) {
    return (
      <p className="muted center-text gallery-empty">
        📸 Todavía no hay evidencias.<br />
        ¡Completá una sidequest con foto y aparecerá acá!
      </p>
    );
  }

  return (
    <>
      <div className="evidence-grid">
        {items.map((ev) => (
          <figure className="evidence-item" key={ev.id} onClick={() => setZoom(ev)}>
            <img src={ev.dataUrl} alt={ev.questText} loading="lazy" />
            <figcaption>
              <strong>{ev.playerName}</strong>
              <span className="muted small">{ev.questText}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {zoom && (
        <div className="modal-backdrop" onClick={() => setZoom(null)}>
          <div className="evidence-zoom" onClick={(e) => e.stopPropagation()}>
            <img src={zoom.dataUrl} alt={zoom.questText} />
            <p className="quest-text small">
              <strong>{zoom.playerName}</strong> · {zoom.questText}
            </p>
            <button className="btn link" onClick={() => setZoom(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </>
  );
}

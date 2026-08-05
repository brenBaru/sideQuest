// ============================================================
//  SIDEQUEST - TramaBanner (aviso inicial de La Trama)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/TramaBanner.jsx
// ============================================================
export default function TramaBanner({ onDismiss }) {
  return (
    <div className="card trama-banner">
      <span className="trama-banner-emoji">🕵️</span>
      <div className="trama-banner-body">
        <strong>La Trama está en marcha</strong>
        <p className="muted small">
          Tenés un <strong>aliado</strong> y un <strong>rival</strong> secretos. Cuando tu aliado
          cumple misiones, ganás puntos sin saber quién es. ¡Prestá atención para adivinarlo! 👀
        </p>
      </div>
      <button className="btn link small" onClick={onDismiss}>Entendido</button>
    </div>
  );
}

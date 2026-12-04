// ============================================================
//  SIDEQUEST - TramaBanner (aviso inicial de La Trama)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/TramaBanner.jsx
//  Estilo «La Cofradía»: terciopelo negro y filete dorado.
// ============================================================
export default function TramaBanner({ onDismiss }) {
  return (
    <div className="card cofradia-card trama-banner">
      <span className="trama-banner-emoji">🕯️</span>
      <div className="trama-banner-body">
        <strong>La Cofradía te observa</strong>
        <p className="muted small">
          Tenés un <strong>aliado</strong> y un <strong>rival</strong> secretos. Cuando tu aliado
          cumple misiones, ganás puntos sin saber quién es. Descubrilo en la pestaña La Trama.
        </p>
      </div>
      <button className="btn link small" onClick={onDismiss}>Entendido</button>
    </div>
  );
}

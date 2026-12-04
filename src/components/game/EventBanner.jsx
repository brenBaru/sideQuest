// ============================================================
//  SIDEQUEST - EventBanner (evento global activo)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/EventBanner.jsx
//  Se ve como un cuadro de diálogo de RPG retro.
// ============================================================
export default function EventBanner({ event, isHost, onClear }) {
  return (
    <div className="dialog event-banner" role="status">
      <span className="dialog-tag">¡Evento!</span>
      <span className="event-emoji">{event.emoji}</span>
      <div className="event-body">
        <strong>{event.title}</strong>
        <p>{event.text}</p>
      </div>
      {isHost && (
        <button className="btn link small" onClick={onClear}>Terminar</button>
      )}
      <span className="dialog-caret" aria-hidden="true">▼</span>
    </div>
  );
}

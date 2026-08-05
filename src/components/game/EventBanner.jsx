// ============================================================
//  SIDEQUEST - EventBanner (evento global activo)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/EventBanner.jsx
// ============================================================
export default function EventBanner({ event, isHost, onClear }) {
  return (
    <div className="card event-banner">
      <span className="event-emoji">{event.emoji}</span>
      <div className="event-body">
        <strong>{event.title}</strong>
        <p className="muted small">{event.text}</p>
      </div>
      {isHost && (
        <button className="btn link small" onClick={onClear}>Terminar</button>
      )}
    </div>
  );
}

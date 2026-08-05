// ============================================================
//  SIDEQUEST - Toast (aviso efímero de abajo)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/Toast.jsx
// ============================================================
export default function Toast({ text, onClick }) {
  return (
    <div className="toast" onClick={onClick}>{text}</div>
  );
}

// ============================================================
//  SIDEQUEST - HowToPlay (onboarding / "¿Cómo se juega?")
//  UBICACIÓN EN EL PROYECTO:  src/components/HowToPlay.jsx
// ------------------------------------------------------------
//  Modal reutilizable con slides paginados. Se abre desde el
//  Landing y desde el Lobby. No depende de ninguna explicación
//  oral ni del documento de diseño.
// ============================================================
import { useState } from 'react';

const SLIDES = [
  {
    emoji: '❗',
    title: '¿Qué es Sidequest?',
    body:
      'Un juego secreto que corre TODA la noche mientras juegan a sus juegos de siempre (Uno, Codenames, etc.). ' +
      'No los reemplaza: es una capa extra. La app hace de árbitro, así que el anfitrión también juega.',
  },
  {
    emoji: '🎯',
    title: 'Misiones y Prestigio',
    body:
      'Siempre tenés 3 sidequests: cositas sociales para hacer entre partidas o mientras charlan ' +
      '(ej: "conseguí que alguien repita una frase tuya"). Al completarlas ganás ✨ prestigio y recibís una nueva. ' +
      'Gana quien más junte al final de la noche.',
  },
  {
    emoji: '🕯️',
    title: 'La Trama (la Cofradía)',
    body:
      'Al empezar, la app te asigna en secreto un ALIADO y un RIVAL. Cuando tu aliado cumple misiones, ' +
      'vos ganás puntos sin saber quién es. ¡Prestá atención para adivinarlo! Al final se revela todo: ' +
      'ese "¡eras vos!" es el mejor momento.',
  },
  {
    emoji: '📜',
    title: 'Encargos y Eventos',
    body:
      'Podés gastar prestigio para mandarle un ENCARGO personal a alguien (una misión a medida). ' +
      'Y de vez en cuando el anfitrión lanza un EVENTO que cambia las reglas un rato ' +
      '(ej: las misiones cooperativas valen doble).',
  },
  {
    emoji: '🤝',
    title: '¿Cómo se valida?',
    body:
      'Se elige al crear la sala. Por CONFIANZA: tocás "Completar" y listo. ' +
      'Por TESTIGO: elegís a alguien de la mesa que confirma con un toque. ' +
      'Nadie queda eliminado y siempre podés remontar. ¡A jugar! 🍷',
  },
];

export default function HowToPlay({ onClose }) {
  const [i, setI] = useState(0);
  const last = i === SLIDES.length - 1;
  const slide = SLIDES[i];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal howto" onClick={(e) => e.stopPropagation()}>
        <div className="howto-body">
          <span className="howto-emoji">{slide.emoji}</span>
          <h3>{slide.title}</h3>
          <p className="howto-text">{slide.body}</p>
        </div>

        {/* Puntitos de progreso */}
        <div className="howto-dots">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`howto-dot ${idx === i ? 'on' : ''}`}
              aria-label={`Ir al paso ${idx + 1}`}
              onClick={() => setI(idx)}
            />
          ))}
        </div>

        <div className="row gap howto-nav">
          {i > 0 ? (
            <button className="btn ghost" onClick={() => setI(i - 1)}>← Atrás</button>
          ) : (
            <button className="btn link" onClick={onClose}>Saltar</button>
          )}
          {last ? (
            <button className="btn primary" onClick={onClose}>¡Entendido! 🎉</button>
          ) : (
            <button className="btn primary" onClick={() => setI(i + 1)}>Siguiente →</button>
          )}
        </div>
      </div>
    </div>
  );
}

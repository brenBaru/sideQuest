// ============================================================
//  SIDEQUEST - Landing (home: crear / unirse + onboarding)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Landing.jsx
// ------------------------------------------------------------
//  El tutorial "¿Cómo se juega?" NO se abre solo: queda como
//  una opción para quien quiera verlo.
// ============================================================
import { useState } from 'react';
import { createRoom, joinRoom } from '../lib/roomService.js';
import { AVATARS } from '../lib/helpers.js';
import HowToPlay from '../components/HowToPlay.jsx';

export default function Landing({ onJoined }) {
  const [mode, setMode] = useState(null); // null | 'create' | 'join'
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [validationMode, setValidationMode] = useState('trust');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showHowTo, setShowHowTo] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return setError('Poné tu nombre primero.');
    setBusy(true);
    setError('');
    try {
      const { code: newCode, playerId } = await createRoom({
        hostName: name,
        hostAvatar: avatar,
        validationMode,
      });
      onJoined({ code: newCode, playerId, name: name.trim() });
    } catch (e) {
      setError(e.message || 'Algo salió mal.');
      setBusy(false);
    }
  }

  async function handleJoin() {
    if (!name.trim()) return setError('Poné tu nombre primero.');
    if (code.trim().length < 4) return setError('El código tiene 4 letras.');
    setBusy(true);
    setError('');
    try {
      const { playerId } = await joinRoom({ code, name, avatar });
      onJoined({ code: code.toUpperCase().trim(), playerId, name: name.trim() });
    } catch (e) {
      setError(e.message || 'No se pudo unir.');
      setBusy(false);
    }
  }

  // Bloque reutilizable: elegir personaje.
  const AvatarPicker = (
    <div className="field">
      <span>Elegí tu personaje</span>
      <div className="avatar-preview">
        <span className="avatar-current">{avatar}</span>
      </div>
      <div className="avatar-picker">
        {AVATARS.map((a) => (
          <button
            key={a}
            type="button"
            className={`avatar-option ${a === avatar ? 'on' : ''}`}
            aria-label={`Elegir avatar ${a}`}
            onClick={() => setAvatar(a)}
          >
            {a}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="screen center">
      <div className="hero">
        <h1 className="logo">SIDEQUEST</h1>
        <p className="tagline">El juego secreto de la noche 🎮</p>
      </div>

      {!mode && (
        <div className="card stack">
          <button className="btn primary big" onClick={() => setMode('create')}>
            Crear sala
          </button>
          <button className="btn ghost big" onClick={() => setMode('join')}>
            Unirme con código
          </button>
          <button className="btn link" onClick={() => setShowHowTo(true)}>
            ❓ ¿Cómo se juega?
          </button>
        </div>
      )}

      {mode === 'create' && (
        <div className="card stack">
          <label className="field">
            <span>Tu nombre</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bren"
              maxLength={16}
              autoFocus
            />
          </label>

          {AvatarPicker}

          <div className="field">
            <span>¿Cómo se validan las sidequests?</span>
            <div className="toggle">
              <button
                className={validationMode === 'trust' ? 'on' : ''}
                onClick={() => setValidationMode('trust')}
              >
                🤝 Por confianza
              </button>
              <button
                className={validationMode === 'witness' ? 'on' : ''}
                onClick={() => setValidationMode('witness')}
              >
                👀 Por testigo
              </button>
            </div>
            <p className="muted small">
              {validationMode === 'trust'
                ? 'Tocás "Completar" y listo. Rápido y relajado.'
                : 'Alguien de la mesa confirma con un toque. Cero discusiones.'}
            </p>
          </div>

          {error && <p className="error">{error}</p>}
          <button className="btn primary big" onClick={handleCreate} disabled={busy}>
            {busy ? 'Creando…' : 'Crear sala'}
          </button>
          <button className="btn link" onClick={() => setMode(null)}>
            ← Volver
          </button>
        </div>
      )}

      {mode === 'join' && (
        <div className="card stack">
          <label className="field">
            <span>Tu nombre</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bren"
              maxLength={16}
              autoFocus
            />
          </label>

          {AvatarPicker}

          <label className="field">
            <span>Código de sala</span>
            <input
              className="code-input"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ABCD"
              maxLength={4}
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn primary big" onClick={handleJoin} disabled={busy}>
            {busy ? 'Entrando…' : 'Unirme'}
          </button>
          <button className="btn link" onClick={() => setMode(null)}>
            ← Volver
          </button>
        </div>
      )}

      {showHowTo && <HowToPlay onClose={() => setShowHowTo(false)} />}
    </div>
  );
}

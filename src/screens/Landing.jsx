// ============================================================
//  SIDEQUEST - Landing (home: crear / unirse + modo + validación)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Landing.jsx
// ============================================================
import { useState } from 'react';
import { createRoom, joinRoom } from '../lib/roomService.js';
import { AVATARS } from '../lib/helpers.js';
import HowToPlay from '../components/HowToPlay.jsx';
import BrandMark from '../components/BrandMark.jsx';
import { useInstall } from '../lib/pwa.js';

export default function Landing({ onJoined }) {
  const [mode, setMode] = useState(null); // null | 'create' | 'join'
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [gameMode, setGameMode] = useState('local');       // 'local' | 'remote'
  const [validationMode, setValidationMode] = useState('trust'); // 'trust' | 'witness' | 'photo'
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showHowTo, setShowHowTo] = useState(false);
  const [showIOS, setShowIOS] = useState(false);
  const install = useInstall();

  // Al cambiar de modo, reseteamos la validación a "confianza" para no
  // quedar en una combinación inválida (ej: testigo en modo a distancia).
  function pickGameMode(gm) {
    setGameMode(gm);
    setValidationMode('trust');
  }

  async function handleCreate() {
    if (!name.trim()) return setError('Poné tu nombre primero.');
    setBusy(true);
    setError('');
    try {
      const { code: newCode, playerId } = await createRoom({
        hostName: name,
        hostAvatar: avatar,
        gameMode,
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

  const isRemote = gameMode === 'remote';

  return (
    <div className="screen center landing">
      <div className="hero">
        <BrandMark size={120} />
        <h1 className="logo">SIDEQUEST</h1>
        <p className="kicker">— Tablón de misiones secretas —</p>
        <p className="tagline">El juego escondido dentro de tu game night</p>
      </div>

      {!mode && (
        <nav className="card stack menu" aria-label="Menú principal">
          <button className="btn primary big menu-btn" onClick={() => setMode('create')}>Crear sala</button>
          <button className="btn ghost big menu-btn" onClick={() => setMode('join')}>Unirme con código</button>
          <button className="btn link" onClick={() => setShowHowTo(true)}>❓ ¿Cómo se juega?</button>
          {install.canPrompt && (
            <button className="btn link" onClick={install.prompt}>📲 Instalar la app</button>
          )}
          {!install.canPrompt && install.showIOSHelp && (
            <>
              <button className="btn link" onClick={() => setShowIOS((v) => !v)}>📲 Instalar en el iPhone</button>
              {showIOS && (
                <p className="install-hint">
                  En Safari tocá <strong>Compartir</strong> y después <strong>Agregar a inicio</strong>.
                </p>
              )}
            </>
          )}
        </nav>
      )}

      {mode === 'create' && (
        <div className="card stack">
          <label className="field">
            <span>Tu nombre</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Bren" maxLength={16} autoFocus />
          </label>

          {AvatarPicker}

          {/* Modo de juego */}
          <div className="field">
            <span>¿Cómo se juntan?</span>
            <div className="toggle">
              <button className={!isRemote ? 'on' : ''} onClick={() => pickGameMode('local')}>
                🏠 Presencial
              </button>
              <button className={isRemote ? 'on' : ''} onClick={() => pickGameMode('remote')}>
                🌐 A distancia
              </button>
            </div>
            <p className="muted small">
              {isRemote
                ? 'Sidequests pensadas para videollamada / chat.'
                : 'Sidequests para una juntada en persona.'}
            </p>
          </div>

          {/* Validación (depende del modo) */}
          <div className="field">
            <span>¿Cómo se validan las sidequests?</span>
            <div className="toggle">
              <button className={validationMode === 'trust' ? 'on' : ''} onClick={() => setValidationMode('trust')}>
                🤝 Por confianza
              </button>
              {isRemote ? (
                <button className={validationMode === 'photo' ? 'on' : ''} onClick={() => setValidationMode('photo')}>
                  📸 Con foto
                </button>
              ) : (
                <button className={validationMode === 'witness' ? 'on' : ''} onClick={() => setValidationMode('witness')}>
                  👀 Por testigo
                </button>
              )}
            </div>
            <p className="muted small">
              {validationMode === 'trust' && 'Tocás "Completar" y listo. Rápido y relajado.'}
              {validationMode === 'witness' && 'Alguien de la mesa confirma con un toque. Cero discusiones.'}
              {validationMode === 'photo' && 'Subís una foto como evidencia. Se borra al terminar la partida.'}
            </p>
          </div>

          {error && <p className="error">{error}</p>}
          <button className="btn primary big" onClick={handleCreate} disabled={busy}>
            {busy ? 'Creando…' : 'Crear sala'}
          </button>
          <button className="btn link" onClick={() => setMode(null)}>← Volver</button>
        </div>
      )}

      {mode === 'join' && (
        <div className="card stack">
          <label className="field">
            <span>Tu nombre</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Bren" maxLength={16} autoFocus />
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
          <button className="btn link" onClick={() => setMode(null)}>← Volver</button>
        </div>
      )}

      {showHowTo && <HowToPlay onClose={() => setShowHowTo(false)} />}
    </div>
  );
}

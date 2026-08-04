import { useEffect, useState } from 'react';
import { firebaseReady } from './firebase.js';
import { loadSession, saveSession, clearSession } from './lib/helpers.js';
import { subscribeRoom } from './lib/roomService.js';
import Landing from './screens/Landing.jsx';
import Lobby from './screens/Lobby.jsx';
import Game from './screens/Game.jsx';
import Results from './screens/Results.jsx';
import ConfigWarning from './components/ConfigWarning.jsx';

export default function App() {
  const [session, setSession] = useState(loadSession()); // { code, playerId, name }
  const [room, setRoom] = useState(null);

  // Escuchamos el estado de la sala para saber en qué pantalla estamos.
  useEffect(() => {
    if (!session?.code) return;
    const unsub = subscribeRoom(session.code, (data) => {
      if (!data) {
        // La sala dejó de existir: limpiamos.
        clearSession();
        setSession(null);
        setRoom(null);
        return;
      }
      setRoom(data);
    });
    return unsub;
  }, [session?.code]);

  function handleJoined(newSession) {
    saveSession(newSession);
    setSession(newSession);
  }

  function handleLeave() {
    clearSession();
    setSession(null);
    setRoom(null);
  }

  if (!firebaseReady) return <ConfigWarning />;

  // Sin sesión -> pantalla de inicio (crear / unirse).
  if (!session) return <Landing onJoined={handleJoined} />;

  // Con sesión, elegimos pantalla según el estado de la sala.
  const status = room?.status || 'lobby';

  if (status === 'lobby') {
    return <Lobby session={session} room={room} onLeave={handleLeave} />;
  }
  if (status === 'playing') {
    return <Game session={session} room={room} />;
  }
  if (status === 'ended') {
    return <Results session={session} room={room} onLeave={handleLeave} />;
  }

  return <Landing onJoined={handleJoined} />;
}

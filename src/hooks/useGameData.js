// ============================================================
//  SIDEQUEST - useGameData (hook de suscripciones en tiempo real)
//  UBICACIÓN EN EL PROYECTO:  src/hooks/useGameData.js
// ------------------------------------------------------------
//  Centraliza las 6 suscripciones a Firestore que antes vivían
//  sueltas en Game.jsx. Devuelve todo el estado de la partida.
// ============================================================
import { useEffect, useState } from 'react';
import {
  subscribePlayer,
  subscribePlayers,
  subscribePendingForMe,
  subscribePendingByMe,
  subscribeEncargosForMe,
  subscribeEncargosByMe,
} from '../lib/roomService.js';

export function useGameData(code, playerId) {
  const [me, setMe] = useState(null);
  const [players, setPlayers] = useState([]);
  const [pendingForMe, setPendingForMe] = useState([]);
  const [pendingByMe, setPendingByMe] = useState([]);
  const [encargosForMe, setEncargosForMe] = useState([]);
  const [encargosByMe, setEncargosByMe] = useState([]);

  useEffect(() => subscribePlayer(code, playerId, setMe), [code, playerId]);
  useEffect(() => subscribePlayers(code, setPlayers), [code]);
  useEffect(() => subscribePendingForMe(code, playerId, setPendingForMe), [code, playerId]);
  useEffect(() => subscribePendingByMe(code, playerId, setPendingByMe), [code, playerId]);
  useEffect(() => subscribeEncargosForMe(code, playerId, setEncargosForMe), [code, playerId]);
  useEffect(() => subscribeEncargosByMe(code, playerId, setEncargosByMe), [code, playerId]);

  return { me, players, pendingForMe, pendingByMe, encargosForMe, encargosByMe };
}

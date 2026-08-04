// ============================================================
//  roomService - toda la conversación con Firebase en un solo lugar.
//  Los componentes NO hablan con Firestore directamente: usan esto.
// ============================================================
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  collection,
  addDoc,
  deleteDoc,
  query,
  where,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase.js';
import { drawSidequests, drawOne } from '../data/sidequests.js';
import { makeRoomCode, makeId, avatarFor, colorFor } from './helpers.js';

const ACTIVE_QUESTS = 3;

// -------------------- Referencias --------------------
const roomRef = (code) => doc(db, 'rooms', code);
const playersCol = (code) => collection(db, 'rooms', code, 'players');
const playerRef = (code, pid) => doc(db, 'rooms', code, 'players', pid);
const pendingCol = (code) => collection(db, 'rooms', code, 'pending');

// -------------------- Crear sala --------------------
export async function createRoom({ hostName, hostAvatar, validationMode }) {
  // Buscamos un código libre (reintenta si por casualidad ya existe).
  let code = makeRoomCode();
  for (let i = 0; i < 5; i++) {
    const snap = await getDoc(roomRef(code));
    if (!snap.exists()) break;
    code = makeRoomCode();
  }

  await setDoc(roomRef(code), {
    status: 'lobby', // lobby | playing | ended
    validationMode: validationMode || 'trust', // 'trust' | 'witness'
    createdAt: serverTimestamp(),
    playerCount: 0,
  });

  const { playerId } = await joinRoom({ code, name: hostName, avatar: hostAvatar, isHost: true });
  return { code, playerId };
}

// -------------------- Unirse a sala --------------------
export async function joinRoom({ code, name, avatar, isHost = false }) {
  code = code.toUpperCase().trim();
  const rSnap = await getDoc(roomRef(code));
  if (!rSnap.exists()) throw new Error('No existe una sala con ese código.');

  const room = rSnap.data();
  if (room.status === 'ended') throw new Error('Esa partida ya terminó.');

  const index = room.playerCount || 0;
  const playerId = makeId();

  await setDoc(playerRef(code, playerId), {
    name: name.trim() || `Jugador ${index + 1}`,
    isHost,
    prestige: 0,
    // Si el jugador eligió un avatar, lo usamos; si no, uno por defecto.
    avatar: avatar || avatarFor(index),
    color: colorFor(index),
    completed: 0,
    // En el lobby todavía no repartimos misiones; se reparten al iniciar.
    sidequests: [],
    joinedAt: serverTimestamp(),
  });

  await updateDoc(roomRef(code), { playerCount: index + 1 });
  return { playerId };
}

// -------------------- Cambiar avatar (desde el lobby) --------------------
export async function updateAvatar(code, playerId, avatar) {
  await updateDoc(playerRef(code, playerId), { avatar });
}

// -------------------- Iniciar la partida --------------------
// Reparte 3 sidequests a cada jugador y pasa la sala a "playing".
export async function startGame(code) {
  const players = await getPlayersOnce(code);
  await Promise.all(
    players.map((p) =>
      updateDoc(playerRef(code, p.id), {
        sidequests: drawSidequests(ACTIVE_QUESTS),
      })
    )
  );
  await updateDoc(roomRef(code), { status: 'playing', startedAt: serverTimestamp() });
}

// -------------------- Completar (modo confianza) --------------------
// Aplica prestigio, saca la misión cumplida y roba una nueva. Atómico.
export async function completeSidequest(code, playerId, questId) {
  await runTransaction(db, async (tx) => {
    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error('Jugador no encontrado.');

    const data = snap.data();
    const quests = data.sidequests || [];
    const quest = quests.find((q) => q.id === questId);
    if (!quest) return; // ya no la tiene (evita doble click)

    const remaining = quests.filter((q) => q.id !== questId);
    const excludeIds = remaining.map((q) => q.id);
    const fresh = drawOne(excludeIds);

    tx.update(ref, {
      prestige: (data.prestige || 0) + (quest.reward || 1),
      completed: (data.completed || 0) + 1,
      sidequests: [...remaining, fresh],
    });
  });
}

// -------------------- Descartar y robar otra --------------------
export async function swapSidequest(code, playerId, questId) {
  await runTransaction(db, async (tx) => {
    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const data = snap.data();
    const quests = data.sidequests || [];
    if (!quests.find((q) => q.id === questId)) return;
    const remaining = quests.filter((q) => q.id !== questId);
    const fresh = drawOne(remaining.map((q) => q.id));
    tx.update(ref, { sidequests: [...remaining, fresh] });
  });
}

// -------------------- Validación por TESTIGO --------------------
// 1) El jugador pide confirmación a un testigo -> crea un "pending".
export async function requestWitness(code, requester, witness, quest) {
  await addDoc(pendingCol(code), {
    requesterId: requester.id,
    requesterName: requester.name,
    witnessId: witness.id,
    witnessName: witness.name,
    questId: quest.id,
    questText: quest.text,
    reward: quest.reward || 1,
    createdAt: serverTimestamp(),
  });
}

// 2a) El testigo confirma -> completa la misión y borra el pending.
export async function confirmWitness(code, pending) {
  await completeSidequest(code, pending.requesterId, pending.questId);
  await deleteDoc(doc(db, 'rooms', code, 'pending', pending.id));
}

// 2b) El testigo rechaza -> solo borra el pending (la misión sigue activa).
export async function rejectWitness(code, pendingId) {
  await deleteDoc(doc(db, 'rooms', code, 'pending', pendingId));
}

// -------------------- Terminar la noche --------------------
export async function endGame(code) {
  await updateDoc(roomRef(code), { status: 'ended', endedAt: serverTimestamp() });
}

// ==================== Suscripciones (tiempo real) ====================
export function subscribeRoom(code, cb) {
  return onSnapshot(roomRef(code), (snap) => cb(snap.exists() ? snap.data() : null));
}

export function subscribePlayers(code, cb) {
  return onSnapshot(playersCol(code), (snap) => {
    const players = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    // Orden estable por prestigio (desc), después por nombre.
    players.sort((a, b) => (b.prestige || 0) - (a.prestige || 0) || a.name.localeCompare(b.name));
    cb(players);
  });
}

export function subscribePlayer(code, pid, cb) {
  return onSnapshot(playerRef(code, pid), (snap) => cb(snap.exists() ? { id: snap.id, ...snap.data() } : null));
}

// Pendientes de validación dirigidos a MÍ (soy el testigo).
export function subscribePendingForMe(code, myId, cb) {
  const q = query(pendingCol(code), where('witnessId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

// Pendientes que YO envié (para mostrar "esperando confirmación...").
export function subscribePendingByMe(code, myId, cb) {
  const q = query(pendingCol(code), where('requesterId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

// -------------------- Helper interno --------------------
async function getPlayersOnce(code) {
  return new Promise((resolve) => {
    const unsub = onSnapshot(playersCol(code), (snap) => {
      unsub();
      resolve(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  });
}

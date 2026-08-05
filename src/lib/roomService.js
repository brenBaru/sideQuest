// ============================================================
//  SIDEQUEST - roomService (sala + La Trama + custom + eventos)
//  UBICACIÓN EN EL PROYECTO:  src/lib/roomService.js
// ============================================================
//  Toda la conversación con Firebase en un solo lugar.
//  Los componentes NO hablan con Firestore directamente: usan esto.
// ============================================================
import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  onSnapshot,
  collection,
  addDoc,
  deleteDoc,
  query,
  where,
  runTransaction,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase.js';
import {
  drawSidequests,
  drawOne,
  drawEvent,
  rewardWithEvent,
  allyFactorWithEvent,
} from '../data/sidequests.js';
import { makeRoomCode, makeId, avatarFor, colorFor } from './helpers.js';

const ACTIVE_QUESTS = 3;
const ALLY_BONUS = 1; // prestigio base que gana un jugador cuando su aliado completa algo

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
    customQuests: [], // misiones creadas por los jugadores en el lobby
    activeEvent: null, // evento global en curso (o null)
    usedEvents: [], // ids de eventos ya lanzados (para no repetir)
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
    allyBonus: 0, // prestigio recibido gracias a su aliado secreto
    // La Trama se asigna al iniciar (allyId, rivalId).
    allyId: null,
    rivalId: null,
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

// ==================== MISIONES PERSONALIZADAS (custom) ====================
// Cualquier jugador puede agregar una sidequest desde el lobby.
export async function addCustomQuest(code, { text, tag, reward, authorName }) {
  const clean = (text || '').trim();
  if (!clean) throw new Error('Escribí el texto de la misión.');

  const quest = {
    id: 'cust_' + makeId(6),
    text: clean,
    tag: tag || 'social',
    reward: Number(reward) || 1,
    custom: true,
    authorName: authorName || 'Anónimo',
  };
  await updateDoc(roomRef(code), { customQuests: arrayUnion(quest) });
  return quest;
}

// Quitar una misión personalizada (se pasa el objeto exacto).
export async function removeCustomQuest(code, quest) {
  await updateDoc(roomRef(code), { customQuests: arrayRemove(quest) });
}

// ==================== EVENTOS GLOBALES ====================
// Lanza un evento al azar (evitando los ya usados). Cualquiera puede
// llamar, pero en la UI el botón lo mostramos solo al host.
export async function triggerRandomEvent(code) {
  const room = await getRoomOnce(code);
  const used = room?.usedEvents || [];
  const event = drawEvent(used);
  const active = {
    id: event.id,
    emoji: event.emoji,
    title: event.title,
    text: event.text,
    effect: event.effect,
    startedAt: Date.now(), // marca de tiempo para el aviso (no serverTimestamp por ir en objeto)
  };
  await updateDoc(roomRef(code), {
    activeEvent: active,
    usedEvents: arrayUnion(event.id),
  });
  return active;
}

// Termina el evento activo (lo apaga).
export async function clearEvent(code) {
  await updateDoc(roomRef(code), { activeEvent: null });
}

// -------------------- Iniciar la partida + armar La Trama --------------------
export async function startGame(code) {
  const room = await getRoomOnce(code);
  const extraPool = room?.customQuests || [];
  const players = await getPlayersOnce(code);
  const n = players.length;

  // Mezclamos para que el anillo sea impredecible.
  const shuffled = [...players].sort(() => Math.random() - 0.5);

  await Promise.all(
    shuffled.map((p, i) => {
      // allyId = de quién ME beneficio (cuando ESE complete, yo gano +1).
      const allyId = shuffled[(i + 1) % n].id;
      // rivalId = a quién quiero superar (distinto del aliado y de mí).
      const rivalId = shuffled[(i + 2) % n].id;
      return updateDoc(playerRef(code, p.id), {
        sidequests: drawSidequests(ACTIVE_QUESTS, [], extraPool),
        allyId,
        rivalId,
        allyBonus: 0,
      });
    })
  );

  await updateDoc(roomRef(code), {
    status: 'playing',
    startedAt: serverTimestamp(),
    tramaEnabled: n >= 3, // La Trama necesita al menos 3 jugadores
    activeEvent: null,
  });
}

// -------------------- Completar (modo confianza) --------------------
// Aplica prestigio (según evento activo), saca la misión cumplida y roba
// una nueva. Atómico. Devuelve true si se completó (para el bonus de aliado).
export async function completeSidequest(code, playerId, questId) {
  const didComplete = await runTransaction(db, async (tx) => {
    // Leemos primero (las lecturas van antes que las escrituras en una transacción).
    const roomSnap = await tx.get(roomRef(code));
    const roomData = roomSnap.exists() ? roomSnap.data() : {};
    const extraPool = roomData.customQuests || [];
    const activeEvent = roomData.activeEvent || null;

    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error('Jugador no encontrado.');

    const data = snap.data();
    const quests = data.sidequests || [];
    const quest = quests.find((q) => q.id === questId);
    if (!quest) return false; // ya no la tiene (evita doble click)

    // 🌩️ El evento activo puede cambiar cuánto vale esta misión.
    const gained = rewardWithEvent(quest, activeEvent);

    const remaining = quests.filter((q) => q.id !== questId);
    const excludeIds = remaining.map((q) => q.id);
    const fresh = drawOne(excludeIds, extraPool);

    tx.update(ref, {
      prestige: (data.prestige || 0) + gained,
      completed: (data.completed || 0) + 1,
      sidequests: [...remaining, fresh],
    });
    return true;
  });

  // Si se completó, el/los aliado(s) de este jugador reciben su bonus secreto.
  if (didComplete) await applyAllyBonus(code, playerId);
  return didComplete;
}

// Reparte el bonus de aliado: cualquiera cuyo allyId sea el que completó gana
// +1 (o +2 si el evento "Momento aliados" está activo).
async function applyAllyBonus(code, completerId) {
  try {
    const room = await getRoomOnce(code);
    const factor = allyFactorWithEvent(room?.activeEvent);
    const bonus = ALLY_BONUS * factor;

    const q = query(playersCol(code), where('allyId', '==', completerId));
    const snap = await getDocs(q);
    await Promise.all(
      snap.docs.map((d) => {
        const data = d.data();
        return updateDoc(d.ref, {
          prestige: (data.prestige || 0) + bonus,
          allyBonus: (data.allyBonus || 0) + bonus,
        });
      })
    );
  } catch {
    // El bonus de aliado es "extra": si algo falla, no rompemos la jugada principal.
  }
}

// -------------------- Descartar y robar otra --------------------
export async function swapSidequest(code, playerId, questId) {
  await runTransaction(db, async (tx) => {
    const roomSnap = await tx.get(roomRef(code));
    const extraPool = roomSnap.exists() ? roomSnap.data().customQuests || [] : [];

    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const data = snap.data();
    const quests = data.sidequests || [];
    if (!quests.find((q) => q.id === questId)) return;
    const remaining = quests.filter((q) => q.id !== questId);
    const fresh = drawOne(remaining.map((q) => q.id), extraPool);
    tx.update(ref, { sidequests: [...remaining, fresh] });
  });
}

// -------------------- Validación por TESTIGO --------------------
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

// El testigo confirma -> completa la misión (con evento y bonus) y borra el pending.
export async function confirmWitness(code, pending) {
  await completeSidequest(code, pending.requesterId, pending.questId);
  await deleteDoc(doc(db, 'rooms', code, 'pending', pending.id));
}

// El testigo rechaza -> solo borra el pending (la misión sigue activa).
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

// -------------------- Helpers internos --------------------
async function getPlayersOnce(code) {
  const snap = await getDocs(playersCol(code));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function getRoomOnce(code) {
  const snap = await getDoc(roomRef(code));
  return snap.exists() ? snap.data() : null;
}

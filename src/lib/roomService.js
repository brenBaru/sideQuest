// ============================================================
//  SIDEQUEST - roomService (sala + Trama + custom + eventos + encargos + doradas + modo/foto)
//  UBICACIÓN EN EL PROYECTO:  src/lib/roomService.js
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
  drawGolden,
  drawEvent,
  rewardWithEvent,
  allyFactorWithEvent,
  isFreeSwap,
  basePoolFor,
  goldenPoolFor,
} from '../data/sidequests.js';
import { makeRoomCode, makeId, avatarFor, colorFor } from './helpers.js';
import {
  ACTIVE_QUESTS,
  ALLY_BONUS,
  ENCARGO_COST,
  ENCARGO_BROKER,
  ENCARGO_DECLINE_COMP,
  SWAP_COST,
  GOLDEN_THRESHOLD,
} from './constants.js';

// -------------------- Referencias --------------------
const roomRef = (code) => doc(db, 'rooms', code);
const playersCol = (code) => collection(db, 'rooms', code, 'players');
const playerRef = (code, pid) => doc(db, 'rooms', code, 'players', pid);
const pendingCol = (code) => collection(db, 'rooms', code, 'pending');
const encargosCol = (code) => collection(db, 'rooms', code, 'encargos');
const evidenceCol = (code) => collection(db, 'rooms', code, 'evidence');

// -------------------- Crear sala --------------------
export async function createRoom({ hostName, hostAvatar, validationMode, gameMode }) {
  let code = makeRoomCode();
  for (let i = 0; i < 5; i++) {
    const snap = await getDoc(roomRef(code));
    if (!snap.exists()) break;
    code = makeRoomCode();
  }

  await setDoc(roomRef(code), {
    status: 'lobby',
    gameMode: gameMode || 'local',
    validationMode: validationMode || 'trust',
    createdAt: serverTimestamp(),
    playerCount: 0,
    customQuests: [],
    activeEvent: null,
    usedEvents: [],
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
    avatar: avatar || avatarFor(index),
    color: colorFor(index),
    completed: 0,
    allyBonus: 0,
    allyId: null,
    rivalId: null,
    sidequests: [],
    goldenQuest: null,
    goldensDone: 0,
    goldenDoneIds: [],
    joinedAt: serverTimestamp(),
  });

  await updateDoc(roomRef(code), { playerCount: index + 1 });
  return { playerId };
}

export async function updateAvatar(code, playerId, avatar) {
  await updateDoc(playerRef(code, playerId), { avatar });
}

// ==================== MISIONES PERSONALIZADAS (custom) ====================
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

export async function removeCustomQuest(code, quest) {
  await updateDoc(roomRef(code), { customQuests: arrayRemove(quest) });
}

// ==================== EVENTOS GLOBALES ====================
export async function triggerRandomEvent(code) {
  const room = await getRoomOnce(code);
  const used = room?.usedEvents || [];
  const event = drawEvent(used);
  const active = {
    id: event.id, emoji: event.emoji, title: event.title,
    text: event.text, effect: event.effect, startedAt: Date.now(),
  };
  await updateDoc(roomRef(code), { activeEvent: active, usedEvents: arrayUnion(event.id) });
  return active;
}

export async function clearEvent(code) {
  await updateDoc(roomRef(code), { activeEvent: null });
}

// ==================== ENCARGOS (sidequests dirigidas) ====================
// Envía un encargo a UNO o VARIOS destinatarios. Cuesta ENCARGO_COST por
// destinatario. Crea un documento por cada target.
export async function sendEncargo(code, emisor, targets, text, reward) {
  const list = (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
  const clean = (text || '').trim();
  if (!clean) throw new Error('Escribí qué le encargás.');
  if (list.length === 0) throw new Error('Elegí al menos una persona.');
  if (list.some((t) => t.id === emisor.id)) throw new Error('No podés enviarte un encargo a vos.');

  const totalCost = ENCARGO_COST * list.length;
  const created = list.map((t) => ({ target: t, id: 'enc_' + makeId(8) }));

  await runTransaction(db, async (tx) => {
    const eRef = playerRef(code, emisor.id);
    const eSnap = await tx.get(eRef);
    if (!eSnap.exists()) throw new Error('Jugador no encontrado.');
    const eData = eSnap.data();
    if ((eData.prestige || 0) < totalCost) {
      throw new Error(`Te faltan ✨: mandar a ${list.length} cuesta ${totalCost}.`);
    }
    tx.update(eRef, { prestige: (eData.prestige || 0) - totalCost });
    created.forEach(({ target, id }) => {
      const encRef = doc(db, 'rooms', code, 'encargos', id);
      tx.set(encRef, {
        emisorId: emisor.id, emisorName: emisor.name, emisorAvatar: emisor.avatar || '📜',
        targetId: target.id, targetName: target.name,
        text: clean, reward: Number(reward) || 2, createdAt: serverTimestamp(),
      });
    });
  });
  return created.map((c) => c.id);
}

// El destinatario CUMPLE: gana la recompensa; el emisor gana su comisión.
export async function completeEncargo(code, encargo) {
  await runTransaction(db, async (tx) => {
    const tRef = playerRef(code, encargo.targetId);
    const eRef = playerRef(code, encargo.emisorId);
    const tSnap = await tx.get(tRef);
    const eSnap = await tx.get(eRef);
    if (tSnap.exists()) {
      const t = tSnap.data();
      tx.update(tRef, {
        prestige: (t.prestige || 0) + (encargo.reward || 2),
        completed: (t.completed || 0) + 1,
      });
    }
    if (eSnap.exists()) {
      const e = eSnap.data();
      tx.update(eRef, { prestige: (e.prestige || 0) + ENCARGO_BROKER });
    }
  });
  await deleteDoc(doc(db, 'rooms', code, 'encargos', encargo.id));
}

// El destinatario RECHAZA: el emisor recupera un consuelo (ENCARGO_DECLINE_COMP).
// La compensación viene "del sistema": nadie queda en negativo (sin eliminación).
export async function declineEncargo(code, encargo) {
  await runTransaction(db, async (tx) => {
    if (encargo.emisorId) {
      const eRef = playerRef(code, encargo.emisorId);
      const eSnap = await tx.get(eRef);
      if (eSnap.exists()) {
        const e = eSnap.data();
        tx.update(eRef, { prestige: (e.prestige || 0) + ENCARGO_DECLINE_COMP });
      }
    }
    tx.delete(doc(db, 'rooms', code, 'encargos', encargo.id));
  });
}

// ==================== EVIDENCIA POR FOTO (modo a distancia) ====================
export async function completeSidequestWithPhoto(code, playerId, playerName, quest, dataUrl) {
  if (!dataUrl) throw new Error('Falta la foto.');
  const evId = 'ev_' + makeId(8);
  await setDoc(doc(db, 'rooms', code, 'evidence', evId), {
    playerId,
    playerName: playerName || '',
    questId: quest.id,
    questText: quest.text || '',
    dataUrl,
    createdAt: serverTimestamp(),
  });
  return completeSidequest(code, playerId, quest.id);
}

export async function purgeEvidence(code) {
  try {
    const evSnap = await getDocs(evidenceCol(code));
    await Promise.all(evSnap.docs.map((d) => deleteDoc(d.ref)));
  } catch (err) {
    console.warn('No se pudo limpiar la evidencia (no crítico):', err);
  }
}

// -------------------- Iniciar la partida + armar La Trama --------------------
export async function startGame(code) {
  const room = await getRoomOnce(code);
  const gameMode = room?.gameMode || 'local';
  const basePool = basePoolFor(gameMode);
  const extraPool = room?.customQuests || [];
  const players = await getPlayersOnce(code);
  const n = players.length;

  const shuffled = [...players].sort(() => Math.random() - 0.5);

  await Promise.all(
    shuffled.map((p, i) => {
      const allyId = shuffled[(i + 1) % n].id;
      const rivalId = shuffled[(i + 2) % n].id;
      return updateDoc(playerRef(code, p.id), {
        sidequests: drawSidequests(ACTIVE_QUESTS, [], extraPool, basePool),
        allyId,
        rivalId,
        allyBonus: 0,
        completed: 0,
        goldenQuest: null,
        goldensDone: 0,
        goldenDoneIds: [],
      });
    })
  );

  await updateDoc(roomRef(code), {
    status: 'playing',
    startedAt: serverTimestamp(),
    tramaEnabled: n >= 3,
    activeEvent: null,
  });
}

// -------------------- Completar --------------------
export async function completeSidequest(code, playerId, questId) {
  let unlockedGolden = null;

  const gained = await runTransaction(db, async (tx) => {
    const roomSnap = await tx.get(roomRef(code));
    const roomData = roomSnap.exists() ? roomSnap.data() : {};
    const gameMode = roomData.gameMode || 'local';
    const basePool = basePoolFor(gameMode);
    const goldenPool = goldenPoolFor(gameMode);
    const extraPool = roomData.customQuests || [];
    const activeEvent = roomData.activeEvent || null;

    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error('Jugador no encontrado.');

    const data = snap.data();
    const quests = data.sidequests || [];
    const quest = quests.find((q) => q.id === questId);
    if (!quest) return 0;

    const points = rewardWithEvent(quest, activeEvent);
    const remaining = quests.filter((q) => q.id !== questId);
    const excludeIds = remaining.map((q) => q.id);
    const fresh = drawOne(excludeIds, extraPool, basePool);
    const newCompleted = (data.completed || 0) + 1;

    const update = {
      prestige: (data.prestige || 0) + points,
      completed: newCompleted,
      sidequests: [...remaining, fresh],
    };

    if (!data.goldenQuest && newCompleted % GOLDEN_THRESHOLD === 0) {
      const golden = drawGolden(data.goldenDoneIds || [], goldenPool);
      if (golden) {
        update.goldenQuest = golden;
        unlockedGolden = golden;
      }
    }

    tx.update(ref, update);
    return points;
  });

  if (gained > 0) await applyAllyBonus(code, playerId);
  return { gained, unlockedGolden };
}

// -------------------- Doradas --------------------
export async function completeGolden(code, playerId) {
  const gained = await runTransaction(db, async (tx) => {
    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) return 0;
    const data = snap.data();
    const g = data.goldenQuest;
    if (!g) return 0;
    tx.update(ref, {
      prestige: (data.prestige || 0) + (g.reward || 5),
      goldensDone: (data.goldensDone || 0) + 1,
      goldenDoneIds: [...(data.goldenDoneIds || []), g.id],
      goldenQuest: null,
    });
    return g.reward || 5;
  });
  if (gained > 0) await applyAllyBonus(code, playerId);
  return gained;
}

export async function discardGolden(code, playerId) {
  await updateDoc(playerRef(code, playerId), { goldenQuest: null });
}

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
  } catch (err) {
    console.warn('applyAllyBonus falló (no crítico):', err);
  }
}

// -------------------- Cambiar sidequest (con costo, salvo Reparto libre) --------------------
export async function swapSidequest(code, playerId, questId) {
  return runTransaction(db, async (tx) => {
    const roomSnap = await tx.get(roomRef(code));
    const roomData = roomSnap.exists() ? roomSnap.data() : {};
    const basePool = basePoolFor(roomData.gameMode || 'local');
    const extraPool = roomData.customQuests || [];
    const cost = isFreeSwap(roomData.activeEvent) ? 0 : SWAP_COST;

    const ref = playerRef(code, playerId);
    const snap = await tx.get(ref);
    if (!snap.exists()) return false;
    const data = snap.data();
    const quests = data.sidequests || [];
    if (!quests.find((q) => q.id === questId)) return false;
    if ((data.prestige || 0) < cost) return false;

    const remaining = quests.filter((q) => q.id !== questId);
    const fresh = drawOne(remaining.map((q) => q.id), extraPool, basePool);
    tx.update(ref, { prestige: (data.prestige || 0) - cost, sidequests: [...remaining, fresh] });
    return true;
  });
}

// -------------------- Validación por TESTIGO --------------------
export async function requestWitness(code, requester, witness, quest) {
  await addDoc(pendingCol(code), {
    requesterId: requester.id, requesterName: requester.name,
    witnessId: witness.id, witnessName: witness.name,
    questId: quest.id, questText: quest.text, reward: quest.reward || 1,
    createdAt: serverTimestamp(),
  });
}

export async function confirmWitness(code, pending) {
  await completeSidequest(code, pending.requesterId, pending.questId);
  await deleteDoc(doc(db, 'rooms', code, 'pending', pending.id));
}

export async function rejectWitness(code, pendingId) {
  await deleteDoc(doc(db, 'rooms', code, 'pending', pendingId));
}

// -------------------- Terminar la noche --------------------
// La evidencia por foto NO se borra acá: sobrevive para el "álbum" opcional
// del reveal final. Se limpia con purgeEvidence() cuando el host cierra.
export async function endGame(code) {
  await updateDoc(roomRef(code), { status: 'ended', endedAt: serverTimestamp() });
}

// ==================== Suscripciones ====================
export function subscribeRoom(code, cb) {
  return onSnapshot(roomRef(code), (snap) => cb(snap.exists() ? snap.data() : null));
}

export function subscribePlayers(code, cb) {
  return onSnapshot(playersCol(code), (snap) => {
    const players = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    players.sort((a, b) => (b.prestige || 0) - (a.prestige || 0) || a.name.localeCompare(b.name));
    cb(players);
  });
}

export function subscribePlayer(code, pid, cb) {
  return onSnapshot(playerRef(code, pid), (snap) => cb(snap.exists() ? { id: snap.id, ...snap.data() } : null));
}

export function subscribePendingForMe(code, myId, cb) {
  const q = query(pendingCol(code), where('witnessId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export function subscribePendingByMe(code, myId, cb) {
  const q = query(pendingCol(code), where('requesterId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export function subscribeEncargosForMe(code, myId, cb) {
  const q = query(encargosCol(code), where('targetId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export function subscribeEncargosByMe(code, myId, cb) {
  const q = query(encargosCol(code), where('emisorId', '==', myId));
  return onSnapshot(q, (snap) => cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export function subscribeEvidence(code, cb) {
  return onSnapshot(evidenceCol(code), (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    cb(items);
  });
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

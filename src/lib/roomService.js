// ============================================================
//  SIDEQUEST - roomService
//  UBICACIÓN EN EL PROYECTO:  src/lib/roomService.js
// ============================================================
import {
  doc, setDoc, getDoc, getDocs, updateDoc, onSnapshot, collection,
  addDoc, deleteDoc, query, where, runTransaction, arrayUnion, arrayRemove,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase.js';
import {
  drawSidequests, drawOne, drawGolden, drawEvent,
  rewardWithEvent, allyFactorWithEvent, isFreeSwap,
  basePoolFor, goldenPoolFor,
} from '../data/sidequests.js';
import { makeRoomCode, makeId, avatarFor, colorFor } from './helpers.js';
import {
  ACTIVE_QUESTS, ALLY_BONUS, ENCARGO_COST, ENCARGO_BROKER, ENCARGO_DECLINE_COMP,
  SWAP_COST, GOLDEN_THRESHOLD, WITNESS_DELAY_MS, AUTO_APPROVE_MS,
  EVENT_DURATION_MS, EVENT_GAP_MS, GUESS_ALLY_BONUS, GUESS_RIVAL_BONUS,
} from './constants.js';

// -------------------- Referencias --------------------
const roomRef = (code) => doc(db, 'rooms', code);
const playersCol = (code) => collection(db, 'rooms', code, 'players');
const playerRef = (code, pid) => doc(db, 'rooms', code, 'players', pid);
const pendingCol = (code) => collection(db, 'rooms', code, 'pending');
const encargosCol = (code) => collection(db, 'rooms', code, 'encargos');
const evidenceCol = (code) => collection(db, 'rooms', code, 'evidence');

// -------------------- Crear / unirse --------------------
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
    customGoldens: [],
    activeEvent: null,
    usedEvents: [],
    autoEvents: true,
    nextEventAt: null,
    tramaQuestion: '',   // pregunta para la pista del rival (la setea el host)
  });
  const { playerId } = await joinRoom({ code, name: hostName, avatar: hostAvatar, isHost: true });
  return { code, playerId };
}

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
    allyBonus: 0,        // acumulado (para el reveal)
    allyLastGain: 0,     // puntos del ÚLTIMO aporte del aliado (para el toast)
    allyEventSeq: 0,     // se incrementa 1 por cada aporte (dispara el toast)
    allyId: null,
    rivalId: null,
    rivalClue: '',       // respuesta del rival a la pregunta (pista)
    answer: '',          // mi respuesta a la pregunta de la Trama
    sidequests: [],
    goldenQuest: null,
    goldensDone: 0,
    goldenDoneIds: [],
    guessAllyId: null,
    guessRivalId: null,
    guessLocked: false,
    guessBonus: 0,
    guessAllyCorrect: false,
    guessRivalCorrect: false,
    joinedAt: serverTimestamp(),
  });
  await updateDoc(roomRef(code), { playerCount: index + 1 });
  return { playerId };
}

export async function updateAvatar(code, playerId, avatar) {
  await updateDoc(playerRef(code, playerId), { avatar });
}

// -------------------- Pista del rival: pregunta + respuestas --------------------
export async function setTramaQuestion(code, question) {
  await updateDoc(roomRef(code), { tramaQuestion: (question || '').trim() });
}
export async function setMyAnswer(code, playerId, answer) {
  await updateDoc(playerRef(code, playerId), { answer: (answer || '').trim() });
}

// -------------------- Sacar jugador (host) + reasignar vínculos --------------------
function pickOther(list, selfId, exclude = []) {
  const pool = list.filter((p) => p.id !== selfId && !exclude.includes(p.id));
  const from = pool.length ? pool : list.filter((p) => p.id !== selfId);
  if (!from.length) return null;
  return from[Math.floor(Math.random() * from.length)].id;
}

export async function kickPlayer(code, kickId) {
  const room = await getRoomOnce(code);
  const players = await getPlayersOnce(code);
  const remaining = players.filter((p) => p.id !== kickId);
  const n = remaining.length;

  await deleteDoc(playerRef(code, kickId));
  await updateDoc(roomRef(code), { playerCount: n });

  // En el lobby no hay vínculos que reparar.
  if (!room || room.status !== 'playing') return;

  // La Trama necesita al menos 3: si quedan menos, la desactivamos limpio.
  if (n < 3) {
    await Promise.all(remaining.map((p) =>
      updateDoc(playerRef(code, p.id), { allyId: null, rivalId: null, rivalClue: '' })
    ));
    await updateDoc(roomRef(code), { tramaEnabled: false });
    return;
  }

  const byId = Object.fromEntries(remaining.map((p) => [p.id, p]));
  for (const p of remaining) {
    let allyId = p.allyId;
    let rivalId = p.rivalId;
    let changed = false;

    if (!allyId || allyId === kickId || !byId[allyId]) {
      allyId = pickOther(remaining, p.id, [rivalId]); changed = true;
    }
    if (!rivalId || rivalId === kickId || !byId[rivalId]) {
      rivalId = pickOther(remaining, p.id, [allyId]); changed = true;
    }
    if (allyId && allyId === rivalId) {
      rivalId = pickOther(remaining, p.id, [allyId]); changed = true;
    }
    if (changed) {
      await updateDoc(playerRef(code, p.id), {
        allyId, rivalId,
        rivalClue: (rivalId && byId[rivalId]?.answer) || '',
      });
    }
  }
}

// ==================== MISIONES PERSONALIZADAS ====================
export async function addCustomQuest(code, { text, tag, reward, authorName, kind = 'normal' }) {
  const clean = (text || '').trim();
  if (!clean) throw new Error('Escribí el texto de la misión.');
  const isGolden = kind === 'golden';
  const quest = {
    id: (isGolden ? 'cgld_' : 'cust_') + makeId(6),
    text: clean, tag: tag || 'social',
    reward: Number(reward) || (isGolden ? 5 : 1),
    custom: true, golden: isGolden, authorName: authorName || 'Anónimo',
  };
  await updateDoc(roomRef(code), {
    [isGolden ? 'customGoldens' : 'customQuests']: arrayUnion(quest),
  });
  return quest;
}
export async function removeCustomQuest(code, quest) {
  const field = quest.golden ? 'customGoldens' : 'customQuests';
  await updateDoc(roomRef(code), { [field]: arrayRemove(quest) });
}

// ==================== EVENTOS GLOBALES ====================
function buildActiveEvent(event, now = Date.now()) {
  return { id: event.id, emoji: event.emoji, title: event.title, text: event.text,
    effect: event.effect, startedAt: now, endsAt: now + EVENT_DURATION_MS };
}
export async function triggerRandomEvent(code) {
  const room = await getRoomOnce(code);
  const event = drawEvent(room?.usedEvents || []);
  const active = buildActiveEvent(event);
  await updateDoc(roomRef(code), { activeEvent: active, usedEvents: arrayUnion(event.id), nextEventAt: null });
  return active;
}
export async function clearEvent(code) {
  const room = await getRoomOnce(code);
  const patch = { activeEvent: null };
  if (room?.autoEvents) patch.nextEventAt = Date.now() + EVENT_GAP_MS;
  await updateDoc(roomRef(code), patch);
}
export async function setAutoEvents(code, value) {
  const room = await getRoomOnce(code);
  const patch = { autoEvents: !!value };
  if (value && !room?.activeEvent) patch.nextEventAt = Date.now() + EVENT_GAP_MS;
  if (!value) patch.nextEventAt = null;
  await updateDoc(roomRef(code), patch);
}
export async function cycleEvents(code) {
  const room = await getRoomOnce(code);
  if (!room || room.status !== 'playing' || !room.autoEvents) return;
  const now = Date.now();
  const ev = room.activeEvent;
  if (ev && ev.endsAt && now >= ev.endsAt) {
    await updateDoc(roomRef(code), { activeEvent: null, nextEventAt: now + EVENT_GAP_MS });
    return;
  }
  if (!ev && room.nextEventAt && now >= room.nextEventAt) {
    const event = drawEvent(room.usedEvents || []);
    const active = buildActiveEvent(event, now);
    await updateDoc(roomRef(code), { activeEvent: active, usedEvents: arrayUnion(event.id), nextEventAt: null });
  }
}

// ==================== ENCARGOS ====================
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
    if ((eData.prestige || 0) < totalCost) throw new Error(`Te faltan ✨: mandar a ${list.length} cuesta ${totalCost}.`);
    tx.update(eRef, { prestige: (eData.prestige || 0) - totalCost });
    created.forEach(({ target, id }) => {
      tx.set(doc(db, 'rooms', code, 'encargos', id), {
        emisorId: emisor.id, emisorName: emisor.name, emisorAvatar: emisor.avatar || '📜',
        targetId: target.id, targetName: target.name,
        text: clean, reward: Number(reward) || 2, createdAt: serverTimestamp(),
      });
    });
  });
  return created.map((c) => c.id);
}
export async function completeEncargo(code, encargo) {
  await runTransaction(db, async (tx) => {
    const tRef = playerRef(code, encargo.targetId);
    const eRef = playerRef(code, encargo.emisorId);
    const tSnap = await tx.get(tRef);
    const eSnap = await tx.get(eRef);
    if (tSnap.exists()) {
      const t = tSnap.data();
      tx.update(tRef, { prestige: (t.prestige || 0) + (encargo.reward || 2), completed: (t.completed || 0) + 1 });
    }
    if (eSnap.exists()) {
      const e = eSnap.data();
      tx.update(eRef, { prestige: (e.prestige || 0) + ENCARGO_BROKER });
    }
  });
  await deleteDoc(doc(db, 'rooms', code, 'encargos', encargo.id));
}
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

// ==================== EVIDENCIA POR FOTO ====================
export async function completeSidequestWithPhoto(code, playerId, playerName, quest, dataUrl) {
  if (!dataUrl) throw new Error('Falta la foto.');
  const evId = 'ev_' + makeId(8);
  await setDoc(doc(db, 'rooms', code, 'evidence', evId), {
    playerId, playerName: playerName || '', questId: quest.id, questText: quest.text || '',
    dataUrl, createdAt: serverTimestamp(),
  });
  return completeSidequest(code, playerId, quest.id);
}
export async function purgeEvidence(code) {
  try {
    const evSnap = await getDocs(evidenceCol(code));
    await Promise.all(evSnap.docs.map((d) => deleteDoc(d.ref)));
  } catch (err) { console.warn('No se pudo limpiar la evidencia (no crítico):', err); }
}

// ==================== QUEST EXTRA: adivinar La Trama ====================
export async function submitTramaGuess(code, playerId, allyGuessId, rivalGuessId) {
  await updateDoc(playerRef(code, playerId), {
    guessAllyId: allyGuessId || null, guessRivalId: rivalGuessId || null, guessLocked: true,
  });
}
async function applyGuessBonuses(code) {
  try {
    const players = await getPlayersOnce(code);
    await Promise.all(players.map((p) => {
      const allyOk = !!(p.guessLocked && p.guessAllyId && p.guessAllyId === p.allyId);
      const rivalOk = !!(p.guessLocked && p.guessRivalId && p.guessRivalId === p.rivalId);
      const bonus = (allyOk ? GUESS_ALLY_BONUS : 0) + (rivalOk ? GUESS_RIVAL_BONUS : 0);
      return updateDoc(playerRef(code, p.id), {
        guessAllyCorrect: allyOk, guessRivalCorrect: rivalOk, guessBonus: bonus,
        prestige: (p.prestige || 0) + bonus,
      });
    }));
  } catch (err) { console.warn('applyGuessBonuses falló (no crítico):', err); }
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

  await Promise.all(shuffled.map((p, i) => {
    const ally = shuffled[(i + 1) % n];
    const rival = shuffled[(i + 2) % n];
    return updateDoc(playerRef(code, p.id), {
      sidequests: drawSidequests(ACTIVE_QUESTS, [], extraPool, basePool),
      allyId: ally.id,
      rivalId: rival.id,
      rivalClue: rival.answer || '',   // pista: respuesta del rival
      allyBonus: 0, allyLastGain: 0, allyEventSeq: 0,
      completed: 0,
      goldenQuest: null, goldensDone: 0, goldenDoneIds: [],
      guessAllyId: null, guessRivalId: null, guessLocked: false,
      guessBonus: 0, guessAllyCorrect: false, guessRivalCorrect: false,
    });
  }));

  await updateDoc(roomRef(code), {
    status: 'playing', startedAt: serverTimestamp(), tramaEnabled: n >= 3,
    activeEvent: null, nextEventAt: room?.autoEvents ? Date.now() + EVENT_GAP_MS : null,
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
    const extraGolden = roomData.customGoldens || [];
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
    const fresh = drawOne(remaining.map((q) => q.id), extraPool, basePool);
    const newCompleted = (data.completed || 0) + 1;

    const update = {
      prestige: (data.prestige || 0) + points,
      completed: newCompleted,
      sidequests: [...remaining, fresh],
    };
    if (!data.goldenQuest && newCompleted % GOLDEN_THRESHOLD === 0) {
      const golden = drawGolden(data.goldenDoneIds || [], goldenPool, extraGolden);
      if (golden) { update.goldenQuest = golden; unlockedGolden = golden; }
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

// Bonus de aliado: setea allyLastGain (puntos de ESTE aporte) e incrementa
// allyEventSeq (dispara UN toast por aporte, sin mostrar el acumulado).
async function applyAllyBonus(code, completerId) {
  try {
    const room = await getRoomOnce(code);
    const factor = allyFactorWithEvent(room?.activeEvent);
    const bonus = ALLY_BONUS * factor;
    const q = query(playersCol(code), where('allyId', '==', completerId));
    const snap = await getDocs(q);
    await Promise.all(snap.docs.map((d) => runTransaction(db, async (tx) => {
      const s = await tx.get(d.ref);
      if (!s.exists()) return;
      const data = s.data();
      tx.update(d.ref, {
        prestige: (data.prestige || 0) + bonus,
        allyBonus: (data.allyBonus || 0) + bonus,
        allyLastGain: bonus,
        allyEventSeq: (data.allyEventSeq || 0) + 1,
      });
    })));
  } catch (err) { console.warn('applyAllyBonus falló (no crítico):', err); }
}

// -------------------- Cambiar sidequest --------------------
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
  const now = Date.now();
  await addDoc(pendingCol(code), {
    requesterId: requester.id, requesterName: requester.name,
    witnessId: witness.id, witnessName: witness.name,
    questId: quest.id, questText: quest.text, reward: quest.reward || 1,
    visibleAt: now + WITNESS_DELAY_MS,      // el testigo lo ve con retraso
    autoApproveAt: now + AUTO_APPROVE_MS,   // si nadie valida, se aprueba solo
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
export async function endGame(code) {
  await applyGuessBonuses(code);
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

// -------------------- Helpers --------------------
async function getPlayersOnce(code) {
  const snap = await getDocs(playersCol(code));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
async function getRoomOnce(code) {
  const snap = await getDoc(roomRef(code));
  return snap.exists() ? snap.data() : null;
}

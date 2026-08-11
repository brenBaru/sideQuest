// ============================================================
//  SIDEQUEST - Constantes compartidas
//  UBICACIÓN EN EL PROYECTO:  src/lib/constants.js
// ============================================================

export const ACTIVE_QUESTS = 3;   // sidequests activas por jugador
export const ALLY_BONUS = 1;      // prestigio base que recibe el aliado cuando su par completa

export const ENCARGO_COST = 2;         // cuesta ENVIAR un encargo (por destinatario)
export const ENCARGO_BROKER = 1;       // comisión que gana el emisor cuando su encargo se cumple
export const ENCARGO_DECLINE_COMP = ENCARGO_COST + 1; // si le RECHAZAN: recupera lo invertido + 1
export const MAX_ENCARGO_TARGETS = 6;  // máximo de destinatarios por encargo

export const SWAP_COST = 1;       // cuesta CAMBIAR (rerollear) una sidequest

export const GOLDEN_THRESHOLD = 4; // cada cuántas misiones completadas se desbloquea una Dorada

export const MIN_PLAYERS = 3;      // mínimo para arrancar
export const MAX_PLAYERS = 30;     // tope soportado

// -------- Validación por TESTIGO (presencial) --------
// El aviso le llega al testigo con este retraso (suspenso + evita que
// el que completó le muestre el celu al toque).
export const WITNESS_DELAY_MS = 20 * 1000; // 20 segundos

// -------- Eventos automáticos --------
// Cada evento dura EVENT_DURATION_MS; al terminar, el siguiente arranca
// EVENT_GAP_MS después. (Bajalos para probar más rápido.)
export const EVENT_DURATION_MS = 10 * 60 * 1000; // dura 10 min
export const EVENT_GAP_MS      = 10 * 60 * 1000; // el próximo arranca 10 min después

// -------- Quest extra: adivinar La Trama --------
// Puntos extra por adivinar a tu aliado / rival secreto. Se aplican al
// terminar la noche (antes de mostrar el ranking) y se revelan en el cierre.
export const GUESS_ALLY_BONUS = 4;
export const GUESS_RIVAL_BONUS = 4;

// -------- Modo a distancia: evidencia por foto --------
export const PHOTO_MAX_DIM = 720;  // lado máximo (px) de la evidencia
export const PHOTO_QUALITY = 0.5;  // calidad JPEG (0..1)

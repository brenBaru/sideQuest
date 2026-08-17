// ============================================================
//  SIDEQUEST - Constantes compartidas
//  UBICACIÓN EN EL PROYECTO:  src/lib/constants.js
// ============================================================

export const ACTIVE_QUESTS = 3;
export const ALLY_BONUS = 1;

export const ENCARGO_COST = 2;
export const ENCARGO_BROKER = 1;
export const ENCARGO_DECLINE_COMP = ENCARGO_COST + 1;
export const MAX_ENCARGO_TARGETS = 6;

export const SWAP_COST = 1;

export const GOLDEN_THRESHOLD = 4;

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 30;

// -------- Validación por TESTIGO --------
export const WITNESS_DELAY_MS = 20 * 1000;        // el aviso llega al testigo con este retraso
export const AUTO_APPROVE_MS = 20 * 60 * 1000;    // si nadie valida en 20 min, se aprueba solo

// -------- Eventos automáticos --------
export const EVENT_DURATION_MS = 10 * 60 * 1000;
export const EVENT_GAP_MS      = 10 * 60 * 1000;

// -------- Quest extra: adivinar La Trama --------
export const GUESS_ALLY_BONUS = 4;
export const GUESS_RIVAL_BONUS = 4;

// -------- Modo a distancia: evidencia por foto --------
export const PHOTO_MAX_DIM = 720;
export const PHOTO_QUALITY = 0.5;

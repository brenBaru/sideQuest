// ============================================================
//  SIDEQUEST - Constantes compartidas
//  UBICACIÓN EN EL PROYECTO:  src/lib/constants.js
// ============================================================

export const ACTIVE_QUESTS = 3;   // sidequests activas por jugador
export const ALLY_BONUS = 1;      // prestigio base que recibe el aliado cuando su par completa

export const ENCARGO_COST = 2;         // cuesta ENVIAR un encargo (por destinatario)
export const ENCARGO_BROKER = 1;       // comisión que gana el emisor cuando su encargo se cumple
// Si le RECHAZAN el encargo, el emisor recupera lo que invirtió (ENCARGO_COST)
// + 1 extra de consuelo. Con ENCARGO_COST=2 -> recupera 3 ✨.
export const ENCARGO_DECLINE_COMP = ENCARGO_COST + 1;
export const MAX_ENCARGO_TARGETS = 6;  // a cuántas personas como máximo se le manda un encargo a la vez

export const SWAP_COST = 1;       // cuesta CAMBIAR (rerollear) una sidequest

export const GOLDEN_THRESHOLD = 4; // cada cuántas misiones completadas se desbloquea una Dorada

export const MIN_PLAYERS = 3;      // mínimo para arrancar
export const MAX_PLAYERS = 30;     // tope soportado

// -------- Modo a distancia: evidencia por foto --------
export const PHOTO_MAX_DIM = 720;  // lado máximo (px) de la evidencia
export const PHOTO_QUALITY = 0.5;  // calidad JPEG (0..1)

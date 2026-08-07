// ============================================================
//  SIDEQUEST - Constantes compartidas
//  UBICACIÓN EN EL PROYECTO:  src/lib/constants.js
// ============================================================

export const ACTIVE_QUESTS = 3;   // sidequests activas por jugador
export const ALLY_BONUS = 1;      // prestigio base que recibe el aliado cuando su par completa

export const ENCARGO_COST = 2;    // cuesta ENVIAR un encargo
export const ENCARGO_BROKER = 1;  // comisión que gana el emisor cuando su encargo se cumple

export const SWAP_COST = 1;       // cuesta CAMBIAR (rerollear) una sidequest

export const GOLDEN_THRESHOLD = 4; // cada cuántas misiones completadas se desbloquea una Dorada

// -------- Modo a distancia: evidencia por foto --------
// La foto se comprime en el celu antes de subirla, para que entre
// cómoda en Firestore y se borre al terminar la partida.
export const PHOTO_MAX_DIM = 720;  // lado máximo (px) de la evidencia
export const PHOTO_QUALITY = 0.5;  // calidad JPEG (0..1)

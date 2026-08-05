// ============================================================
//  SIDEQUEST - Constantes compartidas
//  UBICACIÓN EN EL PROYECTO:  src/lib/constants.js
// ------------------------------------------------------------
//  Un único lugar para los números del juego, así el servicio
//  y la UI nunca se desincronizan.
// ============================================================

export const ACTIVE_QUESTS = 3;   // sidequests activas por jugador
export const ALLY_BONUS = 1;      // prestigio base que recibe el aliado cuando su par completa

export const ENCARGO_COST = 2;    // cuesta ENVIAR un encargo
export const ENCARGO_BROKER = 1;  // comisión que gana el emisor cuando su encargo se cumple

export const SWAP_COST = 1;       // cuesta CAMBIAR (rerollear) una sidequest -> cierra el exploit

export const GOLDEN_THRESHOLD = 4; // cada cuántas misiones completadas se desbloquea una Dorada

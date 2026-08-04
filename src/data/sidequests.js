// ============================================================
//  SIDEQUEST - Catálogo de misiones
// ============================================================
// tag: define el "sabor" de la misión (sirve para eventos futuros
//      y para el balance). reward: prestigio que otorga.
//
//   social      -> interacción liviana
//   trade       -> intercambio / negociación
//   coop        -> se gana de a dos (regalables)
//   risk        -> visibles / osadas, más recompensa
//   movement    -> cambiar de lugar, mezclarse
//   stealth     -> lograr algo sin que se note
// ============================================================

export const SIDEQUESTS = [
  // ---------- SOCIAL (1) ----------
  { id: 's01', text: 'Conseguí que alguien repita una frase tuya sin darse cuenta.', tag: 'stealth', reward: 1 },
  { id: 's02', text: 'Hacé reír a tres personas distintas antes de que termine la próxima partida.', tag: 'social', reward: 2 },
  { id: 's03', text: 'Lográ que alguien te choque los cinco sin pedirlo vos.', tag: 'stealth', reward: 1 },
  { id: 's04', text: 'Conseguí que dos personas te llamen por un apodo nuevo.', tag: 'social', reward: 2 },
  { id: 's05', text: 'Iniciá una conversación sobre algo que NO sea un juego de mesa y sumá a 3 personas.', tag: 'social', reward: 2 },
  { id: 's06', text: 'Lográ que alguien te defienda en voz alta durante una partida.', tag: 'social', reward: 2 },
  { id: 's07', text: 'Conseguí que el grupo entero brinde por algo que propusiste vos.', tag: 'risk', reward: 3 },

  // ---------- TRADE / NEGOCIACIÓN (2) ----------
  { id: 't01', text: 'Hacé un intercambio (lo que sea) con alguien de la mesa.', tag: 'trade', reward: 1 },
  { id: 't02', text: 'Conseguí que alguien RECHACE una oferta tuya.', tag: 'trade', reward: 1 },
  { id: 't03', text: 'Convencé a dos personas de cerrar un trato entre ellas.', tag: 'trade', reward: 3 },
  { id: 't04', text: 'Lográ que alguien te preste un objeto sin que se lo pidas directamente.', tag: 'stealth', reward: 2 },
  { id: 't05', text: 'Negociá quién elige el próximo juego y salite con la tuya.', tag: 'trade', reward: 2 },
  { id: 't06', text: 'Conseguí que alguien acepte un trato que claramente lo perjudica.', tag: 'risk', reward: 3 },

  // ---------- COOP / REGALABLES (3) ----------
  { id: 'c01', text: 'Regalá esta misión a alguien. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },
  { id: 'c02', text: 'Armá una alianza de palabra con alguien que dure una partida entera.', tag: 'coop', reward: 2 },
  { id: 'c03', text: 'Ayudá a alguien a completar SU sidequest (que te lo confirme).', tag: 'coop', reward: 2 },
  { id: 'c04', text: 'Ponganse de acuerdo con otra persona para decir la misma palabra a la vez.', tag: 'coop', reward: 2 },

  // ---------- MOVEMENT (4) ----------
  { id: 'm01', text: 'Terminá una partida habiéndote sentado al lado de 3 personas distintas.', tag: 'movement', reward: 2 },
  { id: 'm02', text: 'Cambiate de lugar antes de la próxima partida sin que nadie te lo pida.', tag: 'movement', reward: 1 },
  { id: 'm03', text: 'Lográ que dos personas intercambien asientos.', tag: 'movement', reward: 2 },
  { id: 'm04', text: 'Formá parte de un equipo/dupla con alguien con quien no jugaste en toda la noche.', tag: 'movement', reward: 2 },

  // ---------- STEALTH (5) ----------
  { id: 'x01', text: 'Meté una palabra rara en una charla y que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'x02', text: 'Lográ que alguien use una palabra inventada por vos.', tag: 'stealth', reward: 3 },
  { id: 'x03', text: 'Sacá una foto grupal SIN decir la palabra "foto".', tag: 'stealth', reward: 3 },
  { id: 'x04', text: 'Conseguí que alguien crea que perdiste una partida cuando en realidad ganaste (o viceversa).', tag: 'stealth', reward: 2 },

  // ---------- RISK / OSADAS (6) ----------
  { id: 'r01', text: 'Lográ que 3 personas brinden con vos en los próximos 10 minutos.', tag: 'risk', reward: 3 },
  { id: 'r02', text: 'Hacé que el grupo entero se ría de algo que dijiste en menos de 30 segundos.', tag: 'risk', reward: 3 },
  { id: 'r03', text: 'Proponé una mini-regla nueva para la próxima partida y que la acepten.', tag: 'risk', reward: 3 },
  { id: 'r04', text: 'Conseguí que alguien te agradezca públicamente por algo.', tag: 'social', reward: 2 },
  { id: 'r05', text: 'Lográ ser la primera persona en explicar las reglas del próximo juego.', tag: 'risk', reward: 2 },

  // ---------- TIEMPO / PACIENCIA (7) ----------
  { id: 'w01', text: 'Guardá esta misión al menos 30 minutos antes de reclamarla (recompensa mayor).', tag: 'risk', reward: 4 },
  { id: 'w02', text: 'No completes ninguna otra sidequest durante la próxima partida y después reclamá esta.', tag: 'risk', reward: 3 },
];

// Sidequests "épicas" que se desbloquean encadenando (iteración futura).
export const GOLDEN_SIDEQUESTS = [
  { id: 'g01', text: 'Lográ que tres personas usen una palabra inventada por vos durante la noche.', tag: 'stealth', reward: 6 },
  { id: 'g02', text: 'Conseguí que, sin proponerlo directamente, el grupo arme una foto grupal.', tag: 'stealth', reward: 5 },
  { id: 'g03', text: 'Cerrá un trato a tres bandas (tres personas involucradas).', tag: 'trade', reward: 6 },
];

// Eventos globales (iteración 2). Los dejamos definidos para enchufarlos después.
export const GLOBAL_EVENTS = [
  { id: 'e01', text: 'Durante la próxima hora, las sidequests cooperativas valen DOBLE.', tag: 'coop' },
  { id: 'e02', text: 'Todos pueden descartar una sidequest y robar otra, gratis.', tag: 'any' },
  { id: 'e03', text: 'Las sidequests de riesgo dan +2 de prestigio durante los próximos dos juegos.', tag: 'risk' },
  { id: 'e04', text: 'Hora de oro: la próxima sidequest que completes vale +1.', tag: 'any' },
];

// Devuelve N sidequests al azar, evitando las que ya tenés / usaste.
export function drawSidequests(count, excludeIds = []) {
  const pool = SIDEQUESTS.filter((q) => !excludeIds.includes(q.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Devuelve UNA sidequest nueva, evitando las excluidas.
export function drawOne(excludeIds = []) {
  const [q] = drawSidequests(1, excludeIds);
  // Si por casualidad se agotó el pool, permitimos repetir.
  return q || SIDEQUESTS[Math.floor(Math.random() * SIDEQUESTS.length)];
}

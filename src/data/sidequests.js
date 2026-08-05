// ============================================================
//  SIDEQUEST - Catálogo de misiones (72 base + doradas + misiones de sala)
//  UBICACIÓN EN EL PROYECTO:  src/data/sidequests.js
// ============================================================
// tag: define el "sabor" de la misión. reward: prestigio que otorga.
//
//   social      -> interacción liviana, cumplidos, risas, charla
//   trade       -> intercambio / negociación / tratos
//   coop        -> se gana de a dos (regalables, alianzas)
//   movement    -> cambiar de lugar, mezclarse, equipos
//   stealth     -> lograr algo sin que se note
//   risk        -> visibles / osadas / de tiempo, más recompensa
//   custom      -> creada por los jugadores en el lobby
// ============================================================

// Tags válidos, exportados para reusar en el formulario de carga.
export const TAGS = ['social', 'trade', 'coop', 'movement', 'stealth', 'risk'];

export const SIDEQUESTS = [
  // ---------- SOCIAL (12) ----------
  { id: 's01', text: 'Conseguí que alguien repita una frase tuya sin darse cuenta.', tag: 'stealth', reward: 1 },
  { id: 's02', text: 'Hacé reír a tres personas distintas antes de que termine la próxima partida.', tag: 'social', reward: 2 },
  { id: 's03', text: 'Lográ que alguien te choque los cinco sin pedirlo vos.', tag: 'stealth', reward: 1 },
  { id: 's04', text: 'Conseguí que dos personas te llamen por un apodo nuevo.', tag: 'social', reward: 2 },
  { id: 's05', text: 'Iniciá una charla sobre algo que NO sea un juego y sumá a 3 personas.', tag: 'social', reward: 2 },
  { id: 's06', text: 'Lográ que alguien te defienda en voz alta durante una partida.', tag: 'social', reward: 2 },
  { id: 's07', text: 'Hacé un cumplido sincero a alguien y que te agradezca.', tag: 'social', reward: 1 },
  { id: 's08', text: 'Conseguí que alguien te cuente una anécdota de más de un minuto.', tag: 'social', reward: 2 },
  { id: 's09', text: 'Lográ que el grupo cante o tararee algo aunque sea 5 segundos.', tag: 'risk', reward: 3 },
  { id: 's10', text: 'Descubrí algo que no sabías de alguien de la mesa.', tag: 'social', reward: 1 },
  { id: 's11', text: 'Conseguí que dos personas se pongan de acuerdo en su comida/bebida favorita.', tag: 'social', reward: 2 },
  { id: 's12', text: 'Lográ que alguien te pida consejo sobre cualquier cosa.', tag: 'social', reward: 2 },

  // ---------- TRADE / NEGOCIACIÓN (12) ----------
  { id: 't01', text: 'Hacé un intercambio (lo que sea) con alguien de la mesa.', tag: 'trade', reward: 1 },
  { id: 't02', text: 'Conseguí que alguien RECHACE una oferta tuya.', tag: 'trade', reward: 1 },
  { id: 't03', text: 'Convencé a dos personas de cerrar un trato entre ellas.', tag: 'trade', reward: 3 },
  { id: 't04', text: 'Lográ que alguien te preste un objeto sin que se lo pidas directamente.', tag: 'stealth', reward: 2 },
  { id: 't05', text: 'Negociá quién elige el próximo juego y salite con la tuya.', tag: 'trade', reward: 2 },
  { id: 't06', text: 'Conseguí que alguien acepte un trato que claramente lo perjudica.', tag: 'risk', reward: 3 },
  { id: 't07', text: 'Intercambiá algo de comida o bebida con dos personas distintas.', tag: 'trade', reward: 2 },
  { id: 't08', text: 'Hacé de mediador/a en una discusión (de un juego) y que se resuelva.', tag: 'trade', reward: 3 },
  { id: 't09', text: 'Conseguí que alguien te "deba una" para más tarde.', tag: 'trade', reward: 2 },
  { id: 't10', text: 'Lográ un trato donde vos y otra persona ganen algo cada uno.', tag: 'trade', reward: 2 },
  { id: 't11', text: 'Ofrecé un trueque tan malo que te digan que no dos veces seguidas.', tag: 'stealth', reward: 2 },
  { id: 't12', text: 'Conseguí que alguien cambie de opinión sobre qué jugar.', tag: 'trade', reward: 2 },

  // ---------- COOP / REGALABLES (12) ----------
  { id: 'c01', text: 'Regalá esta misión a alguien. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },
  { id: 'c02', text: 'Armá una alianza de palabra con alguien que dure una partida entera.', tag: 'coop', reward: 2 },
  { id: 'c03', text: 'Ayudá a alguien a completar SU sidequest (que te lo confirme).', tag: 'coop', reward: 2 },
  { id: 'c04', text: 'Pónganse de acuerdo con otra persona para decir la misma palabra a la vez.', tag: 'coop', reward: 2 },
  { id: 'c05', text: 'Formá un dúo y ganen (o pierdan) juntos una ronda de cualquier juego.', tag: 'coop', reward: 2 },
  { id: 'c06', text: 'Choca los cinco con alguien justo después de que le vaya bien en un juego.', tag: 'coop', reward: 1 },
  { id: 'c07', text: 'Prometé en secreto ayudar a alguien y cumplilo en la próxima partida.', tag: 'coop', reward: 3 },
  { id: 'c08', text: 'Compartí algo tuyo (comida, bebida, un asiento) con dos personas.', tag: 'coop', reward: 2 },
  { id: 'c09', text: 'Convencé a alguien de aliarse con vos "contra" el resto en un juego.', tag: 'coop', reward: 2 },
  { id: 'c10', text: 'Que dos personas te agradezcan por ayudarlas en la misma partida.', tag: 'coop', reward: 3 },
  { id: 'c11', text: 'Regalá tu turno o una ventaja a alguien en algún juego.', tag: 'coop', reward: 2 },
  { id: 'c12', text: 'Armá un brindis en equipo con al menos otras dos personas.', tag: 'coop', reward: 2 },

  // ---------- MOVEMENT (12) ----------
  { id: 'm01', text: 'Terminá una partida habiéndote sentado al lado de 3 personas distintas.', tag: 'movement', reward: 2 },
  { id: 'm02', text: 'Cambiate de lugar antes de la próxima partida sin que nadie te lo pida.', tag: 'movement', reward: 1 },
  { id: 'm03', text: 'Lográ que dos personas intercambien asientos.', tag: 'movement', reward: 2 },
  { id: 'm04', text: 'Jugá una partida con alguien con quien no jugaste en toda la noche.', tag: 'movement', reward: 2 },
  { id: 'm05', text: 'Sentate en la punta opuesta de la mesa a donde estás ahora.', tag: 'movement', reward: 1 },
  { id: 'm06', text: 'Armá vos el grupo/los equipos de la próxima partida.', tag: 'movement', reward: 2 },
  { id: 'm07', text: 'Lográ que el grupo se reacomode en círculo (o cambie de sala/mesa).', tag: 'risk', reward: 3 },
  { id: 'm08', text: 'Estrená un juego que todavía no se haya jugado esta noche.', tag: 'movement', reward: 3 },
  { id: 'm09', text: 'Quedá en el mismo equipo que la persona a tu derecha, dos veces seguidas.', tag: 'movement', reward: 2 },
  { id: 'm10', text: 'Hacé que alguien que estaba mirando se sume a jugar.', tag: 'movement', reward: 2 },
  { id: 'm11', text: 'Cambiá de asiento cada vez que empiece un juego, durante dos juegos.', tag: 'movement', reward: 2 },
  { id: 'm12', text: 'Lográ estar en un equipo distinto en dos partidas seguidas.', tag: 'movement', reward: 1 },

  // ---------- STEALTH (12) ----------
  { id: 'x01', text: 'Meté una palabra rara en una charla y que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'x02', text: 'Lográ que alguien use una palabra inventada por vos.', tag: 'stealth', reward: 3 },
  { id: 'x03', text: 'Sacá una foto grupal SIN decir la palabra "foto".', tag: 'stealth', reward: 3 },
  { id: 'x04', text: 'Hacé que alguien crea que perdiste cuando ganaste (o al revés).', tag: 'stealth', reward: 2 },
  { id: 'x05', text: 'Deslizá una mentira inofensiva y que nadie la cuestione.', tag: 'stealth', reward: 2 },
  { id: 'x06', text: 'Copiá disimuladamente un gesto de alguien 3 veces sin que se dé cuenta.', tag: 'stealth', reward: 2 },
  { id: 'x07', text: 'Lográ que alguien repita un gesto que hiciste vos primero.', tag: 'stealth', reward: 2 },
  { id: 'x08', text: 'Introducí un tema de conversación sin que se note que fuiste vos.', tag: 'stealth', reward: 2 },
  { id: 'x09', text: 'Conseguí que alguien diga tu palabra secreta: "dale".', tag: 'stealth', reward: 1 },
  { id: 'x10', text: 'Hacé que el grupo se ría de un chiste sin revelar que era tu plan.', tag: 'stealth', reward: 2 },
  { id: 'x11', text: 'Pasá una partida entera sin decir "no" ni una vez.', tag: 'risk', reward: 3 },
  { id: 'x12', text: 'Lográ que alguien adopte una muletilla tuya durante la noche.', tag: 'stealth', reward: 3 },

  // ---------- RISK / OSADAS / TIEMPO (12) ----------
  { id: 'r01', text: 'Lográ que 3 personas brinden con vos en los próximos 10 minutos.', tag: 'risk', reward: 3 },
  { id: 'r02', text: 'Hacé que el grupo entero se ría de algo que dijiste en menos de 30 segundos.', tag: 'risk', reward: 3 },
  { id: 'r03', text: 'Proponé una mini-regla nueva para la próxima partida y que la acepten.', tag: 'risk', reward: 3 },
  { id: 'r04', text: 'Conseguí que alguien te agradezca públicamente por algo.', tag: 'social', reward: 2 },
  { id: 'r05', text: 'Sé la primera persona en explicar las reglas del próximo juego.', tag: 'risk', reward: 2 },
  { id: 'r06', text: 'Proponé un mini-torneo o desafío y que al menos 3 se sumen.', tag: 'risk', reward: 4 },
  { id: 'r07', text: 'Hacé una predicción en voz alta sobre la próxima partida y que se cumpla.', tag: 'risk', reward: 3 },
  { id: 'r08', text: 'Conseguí que el grupo vote algo (lo que sea) a mano alzada.', tag: 'risk', reward: 3 },
  { id: 'r09', text: 'Guardá esta misión al menos 30 minutos antes de reclamarla.', tag: 'risk', reward: 4 },
  { id: 'r10', text: 'No completes ninguna otra sidequest durante la próxima partida y después reclamá esta.', tag: 'risk', reward: 3 },
  { id: 'r11', text: 'Lográ ganar (o quedar segundo) en el próximo juego que juegues.', tag: 'risk', reward: 3 },
  { id: 'r12', text: 'Hacé un anuncio dramático de 10 segundos y que todos te presten atención.', tag: 'risk', reward: 3 },
];

// ------------------------------------------------------------
//  ✨ SIDEQUESTS DORADAS (épicas)
//  Se DESBLOQUEAN encadenando misiones normales (no salen al azar).
//  Son grandes, visibles y grupales. Valen 5-6 de prestigio.
//
//  👉 PARA AGREGAR LAS TUYAS: sumá objetos a este array con un
//     id único (seguí g16, g17...), tu texto, un tag y reward 5 o 6.
// ------------------------------------------------------------
export const GOLDEN_SIDEQUESTS = [
  { id: 'g01', text: 'Lográ que tres personas usen una palabra inventada por vos durante la noche.', tag: 'stealth', reward: 6 },
  { id: 'g02', text: 'Conseguí que, sin proponerlo directamente, el grupo arme una foto grupal.', tag: 'stealth', reward: 5 },
  { id: 'g03', text: 'Cerrá un trato a tres bandas (tres personas involucradas).', tag: 'trade', reward: 6 },
  { id: 'g04', text: 'Organizá una partida entera de un juego nuevo de principio a fin.', tag: 'risk', reward: 6 },
  { id: 'g05', text: 'Lográ que todos, en algún momento, se cambien de lugar al menos una vez.', tag: 'movement', reward: 5 },
  { id: 'g06', text: 'Conseguí que el grupo invente una regla nueva y la use el resto de la noche.', tag: 'risk', reward: 6 },
  { id: 'g07', text: 'Lográ que cuatro personas distintas te choquen los cinco en la misma partida.', tag: 'social', reward: 5 },
  { id: 'g08', text: 'Hacé que el grupo entero te aplauda por algo (lo que sea).', tag: 'risk', reward: 5 },
  { id: 'g09', text: 'Armá un torneo improvisado de algún juego y que se dispute hasta un ganador.', tag: 'risk', reward: 6 },
  { id: 'g10', text: 'Conseguí que tres personas cuenten una anécdota, una tras otra.', tag: 'social', reward: 5 },
  { id: 'g11', text: 'Lográ que el grupo entero brinde exactamente al mismo tiempo.', tag: 'coop', reward: 6 },
  { id: 'g12', text: 'Convencé a todo el grupo de jugar un juego que propongas vos.', tag: 'trade', reward: 6 },
  { id: 'g13', text: 'Hacé que dos personas que casi no hablaron entre sí armen un dúo o alianza.', tag: 'coop', reward: 6 },
  { id: 'g14', text: 'Lográ que alguien más invente una sidequest y la carguen en la app.', tag: 'social', reward: 5 },
  { id: 'g15', text: 'Conseguí que el grupo te elija "MVP" (mejor jugador) de una partida.', tag: 'risk', reward: 5 },
];

// ------------------------------------------------------------
//  EVENTOS GLOBALES (con efecto real en el puntaje / reglas)
//  Tipos de effect:
//    tagMultiplier -> multiplica el reward de misiones de ese tag
//    tagBonus      -> suma un fijo al reward de misiones de ese tag
//    flatBonus     -> suma un fijo a CUALQUIER misión completada
//    allyMultiplier-> multiplica el bonus que reciben los aliados
//    freeSwap      -> cambiar sidequests NO cuesta prestigio
//    info          -> solo cambia el clima (sin efecto numérico)
// ------------------------------------------------------------
export const GLOBAL_EVENTS = [
  {
    id: 'e01', emoji: '🤝', title: 'Hora cooperativa',
    text: 'Las sidequests cooperativas valen DOBLE mientras dure el evento.',
    effect: { type: 'tagMultiplier', tag: 'coop', factor: 2 },
  },
  {
    id: 'e02', emoji: '🔄', title: 'Reparto libre',
    text: 'Cambiar sidequests es GRATIS mientras dure el evento. ¡Aprovechen!',
    effect: { type: 'freeSwap' },
  },
  {
    id: 'e03', emoji: '🔥', title: 'Fiebre de riesgo',
    text: 'Las sidequests de riesgo dan +2 de prestigio extra mientras dure el evento.',
    effect: { type: 'tagBonus', tag: 'risk', amount: 2 },
  },
  {
    id: 'e04', emoji: '⭐', title: 'Hora de oro',
    text: 'Cada sidequest que completes vale +1 extra mientras dure el evento.',
    effect: { type: 'flatBonus', amount: 1 },
  },
  {
    id: 'e05', emoji: '🕵️', title: 'Momento aliados',
    text: 'Cuando tu aliado secreto cumple algo, ganás +2 en vez de +1.',
    effect: { type: 'allyMultiplier', factor: 2 },
  },
];

// ------------------------------------------------------------
//  FUNCIONES DE REPARTO
// ------------------------------------------------------------

// Devuelve N sidequests al azar, evitando las que ya tenés / usaste.
export function drawSidequests(count, excludeIds = [], extraPool = []) {
  const combined = [...SIDEQUESTS, ...extraPool];
  const pool = combined.filter((q) => !excludeIds.includes(q.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Devuelve UNA sidequest nueva, evitando las excluidas.
export function drawOne(excludeIds = [], extraPool = []) {
  const [q] = drawSidequests(1, excludeIds, extraPool);
  return q || SIDEQUESTS[Math.floor(Math.random() * SIDEQUESTS.length)];
}

// Devuelve UNA dorada, evitando las que ya hiciste esta noche.
export function drawGolden(excludeIds = []) {
  const pool = GOLDEN_SIDEQUESTS.filter((g) => !excludeIds.includes(g.id));
  const from = pool.length ? pool : GOLDEN_SIDEQUESTS;
  return from[Math.floor(Math.random() * from.length)];
}

// Elige un evento global al azar, evitando los ya usados.
export function drawEvent(usedIds = []) {
  const pool = GLOBAL_EVENTS.filter((e) => !usedIds.includes(e.id));
  const from = pool.length ? pool : GLOBAL_EVENTS;
  return from[Math.floor(Math.random() * from.length)];
}

// Calcula el reward final de una misión según el evento activo.
export function rewardWithEvent(quest, activeEvent) {
  let reward = quest.reward || 1;
  const eff = activeEvent && activeEvent.effect;
  if (!eff) return reward;
  if (eff.type === 'tagMultiplier' && quest.tag === eff.tag) reward *= eff.factor;
  else if (eff.type === 'tagBonus' && quest.tag === eff.tag) reward += eff.amount;
  else if (eff.type === 'flatBonus') reward += eff.amount;
  return reward;
}

// Factor del bonus de aliado según el evento activo (2 con "Momento aliados").
export function allyFactorWithEvent(activeEvent) {
  const eff = activeEvent && activeEvent.effect;
  return eff && eff.type === 'allyMultiplier' ? eff.factor : 1;
}

// ¿El evento activo permite cambiar sidequests gratis? ("Reparto libre")
export function isFreeSwap(activeEvent) {
  return !!(activeEvent && activeEvent.effect && activeEvent.effect.type === 'freeSwap');
}

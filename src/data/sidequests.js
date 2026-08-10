// ============================================================
//  SIDEQUEST - Catálogo de misiones
//  UBICACIÓN EN EL PROYECTO:  src/data/sidequests.js
// ------------------------------------------------------------
//  Dos juegos de sidequests, bien separados:
//    • SIDEQUESTS         -> modo PRESENCIAL (juntada en persona)
//    • REMOTE_SIDEQUESTS  -> modo A DISTANCIA (videollamada / chat)
//  Y sus doradas (GOLDEN_SIDEQUESTS / REMOTE_GOLDEN_SIDEQUESTS).
//
//  👉 Para AGREGAR misiones: sumalas al array del modo que
//     corresponda. Presencial abajo de SIDEQUESTS; a distancia
//     abajo de REMOTE_SIDEQUESTS.
//
//  tags válidos: social, trade, coop, movement, stealth, risk
// ============================================================

export const TAGS = ['social', 'trade', 'coop', 'movement', 'stealth', 'risk'];

// ============================================================
//  🏠  SIDEQUESTS PRESENCIALES
//  Pensadas para una noche de juegos con grupo grande y muchos
//  juegos de roles ocultos / deducción social (acusaciones,
//  alianzas, faroleo, votaciones). Todas se cumplen ALREDEDOR de
//  las partidas, nunca dependen de ganar, y son verificables.
// ============================================================
export const SIDEQUESTS = [
  // ---------- SOCIAL ----------
  { id: 's01', text: 'Lográ que tres personas distintas te digan "confío en vos" durante la noche.', tag: 'social', reward: 2 },
  { id: 's02', text: 'Conseguí que alguien te cuente cuál fue su peor jugada de la noche.', tag: 'social', reward: 1 },
  { id: 's03', text: 'Hacé que dos personas descubran algo que tienen en común y no sabían.', tag: 'social', reward: 2 },
  { id: 's04', text: 'Presentá formalmente a dos personas que casi no se hablaron.', tag: 'social', reward: 2 },
  { id: 's05', text: 'Hacé reír a alguien que estaba muy metido/serio en una partida.', tag: 'social', reward: 1 },
  { id: 's06', text: 'Conseguí que alguien te pida que le expliques las reglas de un juego.', tag: 'social', reward: 1 },
  { id: 's07', text: 'Lográ que el grupo se ponga de acuerdo para pedir o servir algo de comer.', tag: 'social', reward: 2 },
  { id: 's08', text: 'Conseguí un cumplido genuino de alguien con quien todavía no habías hablado.', tag: 'social', reward: 2 },
  { id: 's09', text: 'Lográ que alguien te ponga un apodo espontáneo que quede toda la noche.', tag: 'social', reward: 3 },
  { id: 's10', text: 'Conseguí que alguien te cuente a quién sospechaba en la última partida.', tag: 'social', reward: 1 },
  { id: 's11', text: 'Hacé que tres personas brinden con vos.', tag: 'social', reward: 2 },
  { id: 's12', text: 'Lográ que alguien te agradezca públicamente por algo (una ayuda, una salvada).', tag: 'social', reward: 2 },

  // ---------- TRADE / NEGOCIACIÓN ----------
  { id: 't01', text: 'Cerrá un pacto de "no atacarnos" con alguien y respetalo una partida entera.', tag: 'trade', reward: 2 },
  { id: 't02', text: 'Convencé a alguien de votar o acusar a quien vos quieras en un juego.', tag: 'trade', reward: 3 },
  { id: 't03', text: 'Lográ que alguien te "deba una" y cobrátela más tarde en la noche.', tag: 'trade', reward: 3 },
  { id: 't04', text: 'Negociá un intercambio de asientos con alguien.', tag: 'trade', reward: 1 },
  { id: 't05', text: 'Conseguí que alguien te revele (o te mienta sobre) su rol en un juego oculto.', tag: 'trade', reward: 2 },
  { id: 't06', text: 'Hacé de testigo/garante mientras dos personas cierran un trato.', tag: 'trade', reward: 2 },
  { id: 't07', text: 'Convencé al grupo de jugar el próximo juego que proponés vos.', tag: 'trade', reward: 3 },
  { id: 't08', text: 'Lográ que alguien cambie su voto o su acusación solo por tu palabra.', tag: 'trade', reward: 3 },
  { id: 't09', text: 'Ofrecé "información" (real o inventada) y que alguien la use en una partida.', tag: 'trade', reward: 2 },
  { id: 't10', text: 'Conseguí que alguien acepte cubrirte o protegerte en un juego.', tag: 'trade', reward: 2 },
  { id: 't11', text: 'Negociá quién reparte, modera o arranca explicando el próximo juego.', tag: 'trade', reward: 2 },
  { id: 't12', text: 'Ofrecé un trato tan malo que te digan que no dos veces seguidas.', tag: 'stealth', reward: 2 },

  // ---------- COOP ----------
  { id: 'c01', text: 'Formá una alianza secreta con alguien que dure un juego entero.', tag: 'coop', reward: 2 },
  { id: 'c02', text: 'Salvá a alguien de ser eliminado o acusado injustamente en una partida.', tag: 'coop', reward: 3 },
  { id: 'c03', text: 'Coordiná con alguien para votar igual dos veces seguidas.', tag: 'coop', reward: 2 },
  { id: 'c04', text: 'Ayudá a alguien despistado a entender un juego (que te lo agradezca).', tag: 'coop', reward: 2 },
  { id: 'c05', text: 'Ganá o perdé un juego en equipo con alguien con quien nunca habías jugado.', tag: 'coop', reward: 2 },
  { id: 'c06', text: 'Regalá esta misión a alguien. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },
  { id: 'c07', text: 'Armá un dúo y defiendan la misma teoría en un juego de deducción.', tag: 'coop', reward: 3 },
  { id: 'c08', text: 'Cubrí la mentira de otra persona en un juego de roles ocultos.', tag: 'coop', reward: 3 },
  { id: 'c09', text: 'Chocá los cinco con alguien justo después de una buena jugada suya.', tag: 'coop', reward: 1 },
  { id: 'c10', text: 'Compartí algo tuyo (bebida, comida, un asiento) con dos personas.', tag: 'coop', reward: 2 },
  { id: 'c11', text: 'Prometé lealtad a alguien y cumplila hasta el final de un juego.', tag: 'coop', reward: 2 },
  { id: 'c12', text: 'Hacé que dos personas que no se conocían terminen jugando juntas.', tag: 'coop', reward: 2 },

  // ---------- MOVEMENT (grupo grande) ----------
  { id: 'm01', text: 'Jugá tu próxima partida en una mesa/grupo distinto al anterior.', tag: 'movement', reward: 2 },
  { id: 'm02', text: 'Sentate al lado de alguien con quien todavía no compartiste mesa.', tag: 'movement', reward: 1 },
  { id: 'm03', text: 'Quedá en el equipo opuesto al de tu mejor amigo/a en un juego.', tag: 'movement', reward: 2 },
  { id: 'm04', text: 'Armá vos las mesas o los equipos de la próxima ronda.', tag: 'movement', reward: 2 },
  { id: 'm05', text: 'Terminá la noche habiendo jugado con al menos 6 personas distintas.', tag: 'movement', reward: 3 },
  { id: 'm06', text: 'Hacé que alguien que estaba solo mirando se sume a jugar.', tag: 'movement', reward: 2 },
  { id: 'm07', text: 'Rotá de mesa apenas termine un juego, sin que nadie te lo pida.', tag: 'movement', reward: 1 },
  { id: 'm08', text: 'Uní a dos grupitos separados en una sola mesa para un juego.', tag: 'movement', reward: 3 },
  { id: 'm09', text: 'Estrená un juego que todavía no jugó nadie esta noche.', tag: 'movement', reward: 3 },
  { id: 'm10', text: 'Sentate en la cabecera y "dirigí" el ritmo de una partida.', tag: 'movement', reward: 2 },
  { id: 'm11', text: 'Lográ que dos personas intercambien de mesa.', tag: 'movement', reward: 2 },
  { id: 'm12', text: 'Jugá dos juegos seguidos en equipos totalmente distintos.', tag: 'movement', reward: 1 },

  // ---------- STEALTH ----------
  { id: 'x01', text: 'Ganá un juego de roles ocultos sin que sospechen de vos hasta el final.', tag: 'stealth', reward: 4 },
  { id: 'x02', text: 'Mentí sobre tu rol en un juego oculto y que te crean.', tag: 'stealth', reward: 3 },
  { id: 'x03', text: 'Acusá en broma a alguien inocente y que otra persona te siga la teoría.', tag: 'stealth', reward: 3 },
  { id: 'x04', text: 'Meté una palabra rara en tus pistas (Musa, Hues, etc.) sin que la noten.', tag: 'stealth', reward: 2 },
  { id: 'x05', text: 'Copiá disimuladamente un gesto de alguien 3 veces sin que se dé cuenta.', tag: 'stealth', reward: 2 },
  { id: 'x06', text: 'Plantá una teoría y lográ que alguien la repita como si fuera suya.', tag: 'stealth', reward: 3 },
  { id: 'x07', text: 'Deslizá una pista falsa y que alguien la tome como verdadera.', tag: 'stealth', reward: 2 },
  { id: 'x08', text: 'Pasá un juego entero sin que nadie te acuse ni una vez.', tag: 'stealth', reward: 2 },
  { id: 'x09', text: 'Conseguí que sospechen de otra persona por algo que hiciste vos.', tag: 'stealth', reward: 3 },
  { id: 'x10', text: 'Lográ que alguien use una palabra inventada por vos.', tag: 'stealth', reward: 3 },
  { id: 'x11', text: 'Sacá una foto grupal SIN decir la palabra "foto".', tag: 'stealth', reward: 3 },
  { id: 'x12', text: 'Convencé a alguien de que vas perdiendo cuando en realidad vas ganando.', tag: 'stealth', reward: 2 },

  // ---------- RISK / OSADAS ----------
  { id: 'r01', text: 'Acusá en voz alta a quien va ganando y armá revuelo en la mesa.', tag: 'risk', reward: 3 },
  { id: 'r02', text: 'Proponé una regla casera nueva y que el grupo la adopte.', tag: 'risk', reward: 3 },
  { id: 'r03', text: 'Hacé un discurso dramático de 15 segundos defendiéndote (o acusando).', tag: 'risk', reward: 3 },
  { id: 'r04', text: 'Predecí en voz alta quién gana el próximo juego y acertá.', tag: 'risk', reward: 3 },
  { id: 'r05', text: 'Conseguí que el grupo entero vote algo a mano alzada.', tag: 'risk', reward: 3 },
  { id: 'r06', text: 'Organizá un mini-torneo relámpago de algún juego y que se dispute.', tag: 'risk', reward: 4 },
  { id: 'r07', text: 'Sé quien explica las reglas del próximo juego a toda la mesa.', tag: 'risk', reward: 2 },
  { id: 'r08', text: 'Lográ que 5 personas brinden con vos en 10 minutos.', tag: 'risk', reward: 3 },
  { id: 'r09', text: 'Proponé un "castigo" divertido para quien pierda y que se aplique.', tag: 'risk', reward: 3 },
  { id: 'r10', text: 'Ganá una discusión de deducción defendiendo algo que vos sabías falso.', tag: 'risk', reward: 4 },
  { id: 'r11', text: 'Hacé reír a toda una mesa con una acusación absurda.', tag: 'risk', reward: 2 },
  { id: 'r12', text: 'Guardá esta misión al menos 30 minutos antes de reclamarla.', tag: 'risk', reward: 4 },
];

// ============================================================
//  🌐  SIDEQUESTS A DISTANCIA (videollamada / chat)
// ============================================================
export const REMOTE_SIDEQUESTS = [
  // ---------- SOCIAL ----------
  { id: 'rs01', text: 'Conseguí que alguien te salude por privado en el chat.', tag: 'social', reward: 1 },
  { id: 'rs02', text: 'Hacé reír a alguien en la llamada (que se le note en cámara).', tag: 'social', reward: 2 },
  { id: 'rs03', text: 'Lográ que alguien que tenía la cámara apagada la prenda.', tag: 'social', reward: 2 },
  { id: 'rs04', text: 'Conseguí que dos personas se saluden entre sí en el chat.', tag: 'social', reward: 2 },
  { id: 'rs05', text: 'Lográ que alguien te cuente qué hay detrás suyo en cámara.', tag: 'social', reward: 1 },
  { id: 'rs06', text: 'Conseguí que alguien mande un mensaje de voz al grupo.', tag: 'social', reward: 2 },
  { id: 'rs07', text: 'Descubrí algo que no sabías de alguien preguntándoselo en la llamada.', tag: 'social', reward: 1 },

  // ---------- STEALTH ----------
  { id: 'rx01', text: 'Cambiá algo de tu entorno en cámara sin que nadie lo note por 5 minutos.', tag: 'stealth', reward: 3 },
  { id: 'rx02', text: 'Meté una palabra rara en la llamada y que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'rx03', text: 'Lográ que alguien use un emoji que usaste vos primero en el chat.', tag: 'stealth', reward: 2 },
  { id: 'rx04', text: 'Poné un fondo virtual distinto y que pase 5 minutos sin que lo mencionen.', tag: 'stealth', reward: 2 },
  { id: 'rx05', text: 'Deslizá una mentira inofensiva en la llamada y que nadie la cuestione.', tag: 'stealth', reward: 2 },

  // ---------- RISK ----------
  { id: 'rr01', text: 'Mostrá una mascota o un peluche en cámara.', tag: 'risk', reward: 2 },
  { id: 'rr02', text: 'Hacé un brindis virtual y que al menos 2 personas se sumen a cámara.', tag: 'risk', reward: 3 },
  { id: 'rr03', text: 'Cantá o tarareá algo en la llamada.', tag: 'risk', reward: 3 },
  { id: 'rr04', text: 'Contá un chiste en voz alta y que alguien se ría.', tag: 'risk', reward: 2 },
  { id: 'rr05', text: 'Mostrá en cámara el objeto más cercano a tu mano izquierda.', tag: 'risk', reward: 2 },
  { id: 'rr06', text: 'Hacé un anuncio dramático de 10 segundos y que todos te presten atención.', tag: 'risk', reward: 3 },

  // ---------- COOP ----------
  { id: 'rc01', text: 'Coordiná con alguien para aparecer con el mismo gesto en cámara.', tag: 'coop', reward: 2 },
  { id: 'rc02', text: 'Pónganse de acuerdo con alguien para decir la misma palabra a la vez.', tag: 'coop', reward: 2 },
  { id: 'rc03', text: 'Armá un mini dúo con alguien y ganen (o pierdan) juntos una ronda.', tag: 'coop', reward: 2 },
  { id: 'rc04', text: 'Regalá esta misión a alguien por privado. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },

  // ---------- TRADE ----------
  { id: 'rt01', text: 'Conseguí que alguien te comparta un link (canción, meme) en el chat.', tag: 'trade', reward: 1 },
  { id: 'rt02', text: 'Intercambiá una recomendación (serie, música) con alguien en la llamada.', tag: 'trade', reward: 2 },
  { id: 'rt03', text: 'Lográ que alguien cambie su nombre de la llamada por un ratito.', tag: 'trade', reward: 2 },

  // ---------- FOTO (evidencia natural) ----------
  { id: 'rp01', text: 'Sacá una captura de pantalla de la videollamada con todos.', tag: 'stealth', reward: 3 },
  { id: 'rp02', text: 'Mostrá y fotografiá tu bebida de la noche.', tag: 'social', reward: 1 },
  { id: 'rp03', text: 'Foto de tu setup / escritorio / rincón desde donde jugás.', tag: 'social', reward: 1 },
  { id: 'rp04', text: 'Selfie con tu mejor cara de villano.', tag: 'risk', reward: 2 },
  { id: 'rp05', text: 'Foto de tu mascota o de algo tierno de tu casa.', tag: 'social', reward: 2 },
];

// ============================================================
//  ✨ DORADAS PRESENCIALES  (id gNN, reward 5 o 6)
// ============================================================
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
  { id: 'g16', text: 'Sobreviví como impostor/traidor hasta el final en un juego de roles ocultos y ganá.', tag: 'stealth', reward: 6 },
  { id: 'g17', text: 'Armá una alianza de 3 personas que gane un juego de deducción entero.', tag: 'coop', reward: 6 },
];

// ============================================================
//  ✨ DORADAS A DISTANCIA  (id rgNN, reward 5 o 6)
// ============================================================
export const REMOTE_GOLDEN_SIDEQUESTS = [
  { id: 'rg01', text: 'Lográ que todos activen la cámara al mismo tiempo.', tag: 'coop', reward: 6 },
  { id: 'rg02', text: 'Coordiná una captura de pantalla con todos haciendo el mismo gesto.', tag: 'coop', reward: 6 },
  { id: 'rg03', text: 'Conseguí que todos cambien su nombre de la llamada a la vez.', tag: 'stealth', reward: 5 },
  { id: 'rg04', text: 'Organizá un mini-juego dentro de la llamada de principio a fin.', tag: 'risk', reward: 6 },
  { id: 'rg05', text: 'Lográ que todos brinden a cámara al mismo tiempo.', tag: 'coop', reward: 5 },
  { id: 'rg06', text: 'Conseguí que 3 personas muestren sus mascotas en cámara.', tag: 'social', reward: 5 },
];

// ============================================================
//  EVENTOS GLOBALES (compartidos por ambos modos)
// ============================================================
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

// ============================================================
//  SELECTORES DE POOL SEGÚN EL MODO
// ============================================================
export function basePoolFor(gameMode) {
  return gameMode === 'remote' ? REMOTE_SIDEQUESTS : SIDEQUESTS;
}
export function goldenPoolFor(gameMode) {
  return gameMode === 'remote' ? REMOTE_GOLDEN_SIDEQUESTS : GOLDEN_SIDEQUESTS;
}

// ============================================================
//  FUNCIONES DE REPARTO
// ============================================================
export function drawSidequests(count, excludeIds = [], extraPool = [], basePool = SIDEQUESTS) {
  const combined = [...basePool, ...extraPool];
  const pool = combined.filter((q) => !excludeIds.includes(q.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function drawOne(excludeIds = [], extraPool = [], basePool = SIDEQUESTS) {
  const [q] = drawSidequests(1, excludeIds, extraPool, basePool);
  return q || basePool[Math.floor(Math.random() * basePool.length)];
}

export function drawGolden(excludeIds = [], goldenPool = GOLDEN_SIDEQUESTS) {
  const pool = goldenPool.filter((g) => !excludeIds.includes(g.id));
  const from = pool.length ? pool : goldenPool;
  return from[Math.floor(Math.random() * from.length)];
}

export function drawEvent(usedIds = []) {
  const pool = GLOBAL_EVENTS.filter((e) => !usedIds.includes(e.id));
  const from = pool.length ? pool : GLOBAL_EVENTS;
  return from[Math.floor(Math.random() * from.length)];
}

// ============================================================
//  EFECTOS DE EVENTOS
// ============================================================
export function rewardWithEvent(quest, activeEvent) {
  let reward = quest.reward || 1;
  const eff = activeEvent && activeEvent.effect;
  if (!eff) return reward;
  if (eff.type === 'tagMultiplier' && quest.tag === eff.tag) reward *= eff.factor;
  else if (eff.type === 'tagBonus' && quest.tag === eff.tag) reward += eff.amount;
  else if (eff.type === 'flatBonus') reward += eff.amount;
  return reward;
}

export function allyFactorWithEvent(activeEvent) {
  const eff = activeEvent && activeEvent.effect;
  return eff && eff.type === 'allyMultiplier' ? eff.factor : 1;
}

export function isFreeSwap(activeEvent) {
  return !!(activeEvent && activeEvent.effect && activeEvent.effect.type === 'freeSwap');
}

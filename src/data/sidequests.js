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
//     corresponda, con un id único y un tag válido.
//
//  tags válidos: social, trade, coop, movement, stealth, risk
// ============================================================

export const TAGS = ['social', 'trade', 'coop', 'movement', 'stealth', 'risk'];

// ============================================================
//  🏠  SIDEQUESTS PRESENCIALES  (61)
// ============================================================
export const SIDEQUESTS = [
  // ---------- SOCIAL (8) ----------
  { id: 's01', text: 'Jugá con dos personas que casi no hablaste durante la noche.', tag: 'social', reward: 3 },
  { id: 's02', text: 'Jugá un juego de mas de 5 personas.', tag: 'social', reward: 2 },
  { id: 's03', text: 'Resolve un empate con un piedra papel o tijera.', tag: 'social', reward: 3 },
  { id: 's04', text: 'Falla 3 "choque los cinco" (pueden ser con personas distintas).', tag: 'social', reward: 4 },
  { id: 's05', text: 'Conseguí que tres personas distintas te choquen los cinco en la misma partida.', tag: 'social', reward: 2 },
  { id: 's06', text: 'Logra que algun jugador cuente alguna anecdota que incluya a otro jugador presente (no hace falta que este en la misma mesa).', tag: 'social', reward: 3 },
  { id: 's07', text: 'Presentá a dos personas que no se conocían de antes.', tag: 'social', reward: 2 },
  { id: 's08', text: 'Conseguí que alguien te preste algo (silla, vaso, birome) sin pedírselo directamente.', tag: 'social', reward: 2 },
  // ---------- TRADE (8) ----------
  { id: 't01', text: 'Cerrá un pacto de "no atacarnos" con alguien y respetalo una partida entera.', tag: 'trade', reward: 2 },
  { id: 't02', text: 'Convencé al grupo de jugar el próximo juego que proponés vos.', tag: 'trade', reward: 3 },
  { id: 't03', text: 'Lográ que alguien acepte un trato que inicialmente había rechazado.', tag: 'trade', reward: 3 },
  { id: 't04', text: 'Hacé un intercambio de algo físico con otro jugador (ambas partes deben quedar conformes).', tag: 'trade', reward: 2 },
  { id: 't05', text: 'Conseguí que dos personas hagan un pacto entre ellas gracias a tu intervención.', tag: 'trade', reward: 3 },
  { id: 't06', text: 'Conseguí que alguien te "deba un favor" y cobrátelo antes de terminar la noche.', tag: 'trade', reward: 3 },
  { id: 't07', text: 'Convencé a alguien de aliarse con vos en la próxima partida.', tag: 'trade', reward: 2 },
  { id: 't08', text: 'Conseguí que alguien te ceda su turno o una ventaja en un juego.', tag: 'trade', reward: 2 },
  // ---------- COOP (10) ----------
  { id: 'c01', text: 'Juga un juego cooperativo.', tag: 'coop', reward: 2 },
  { id: 'c02', text: 'Jugá un juego competitivo y ganá.', tag: 'coop', reward: 2 },
  { id: 'c03', text: 'Convence a alguien que cambie su voto en un juego de roles.', tag: 'coop', reward: 2 },
  { id: 'c04', text: 'Ganá o perdé una ronda en equipo con alguien con quien nunca jugaste.', tag: 'coop', reward: 2 },
  { id: 'c05', text: 'Hacé que dos personas que no se conocían terminen jugando en el mismo equipo.', tag: 'coop', reward: 3 },
  { id: 'c06', text: 'Jugá tres partidas consecutivas cambiando de compañero/equipo en cada una.', tag: 'coop', reward: 3 },
  { id: 'c07', text: 'Ayudá a alguien que va perdiendo a remontar y que termine ganando la partida.', tag: 'coop', reward: 3 },
  { id: 'c08', text: 'Salvá a otro jugador de ser eliminado o acusado en un juego.', tag: 'coop', reward: 3 },
  { id: 'c09', text: 'Coordiná una jugada en equipo con alguien sin hablar en voz alta.', tag: 'coop', reward: 3 },
  { id: 'c10', text: 'Terminá una partida cooperativa habiendo ayudado a cada integrante del equipo al menos una vez.', tag: 'coop', reward: 3 },
  // ---------- MOVEMENT (9) ----------
  { id: 'm01', text: 'Jugá tu próxima partida en una mesa o grupo distinto al anterior.', tag: 'movement', reward: 2 },
  { id: 'm02', text: 'Sentate al lado de alguien con quien todavía no compartiste mesa.', tag: 'movement', reward: 1 },
  { id: 'm03', text: 'Terminá la noche habiendo jugado con al menos 6 personas distintas.', tag: 'movement', reward: 3 },
  { id: 'm04', text: 'Estrená un juego que todavía no jugó nadie esta noche.', tag: 'movement', reward: 3 },
  { id: 'm05', text: 'Jugá dos juegos seguidos en equipos totalmente distintos.', tag: 'movement', reward: 1 },
  { id: 'm06', text: 'Juga un juego en cada una de las mesas de juegos.', tag: 'movement', reward: 3 },
  { id: 'm07', text: 'Cambiate a la punta opuesta de la mesa a mitad de una partida.', tag: 'movement', reward: 1 },
  { id: 'm08', text: 'Armá vos los equipos o las mesas de la próxima ronda.', tag: 'movement', reward: 2 },
  { id: 'm09', text: 'Jugá al menos una partida de pie, sin sentarte.', tag: 'movement', reward: 2 },
  // ---------- STEALTH (10) ----------
  { id: 'x01', text: 'Mentí sobre tu rol en un juego oculto y que te crean.', tag: 'stealth', reward: 3 },
  { id: 'x02', text: 'Ganá un juego de roles ocultos sin que sospechen de vos hasta el final.', tag: 'stealth', reward: 4 },
  { id: 'x03', text: 'Setea en alguna de las playlist alguna cancion de otro jugador odie/le disguste. Logra que la culpa sea de otro.', tag: 'stealth', reward: 3 },
  { id: 'x04', text: 'Acusá a alguien de ser el culpable en un juego de roles ocultos y conseguí que al menos una persona te siga.', tag: 'stealth', reward: 3 },
  { id: 'x05', text: 'Lográ que otro jugador defienda una decisión que en realidad fue idea tuya.', tag: 'stealth', reward: 3 },
  { id: 'x06', text: 'Mentí sobre qué juego querés jugar y conseguí que el grupo elija otro.', tag: 'stealth', reward: 2 },
  { id: 'x07', text: 'Mete una palabra rara en una charla y que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'x08', text: 'Lográ que alguien repita una frase o gesto tuyo sin darse cuenta.', tag: 'stealth', reward: 2 },
  { id: 'x09', text: 'Pasá una partida de roles ocultos sin que te acusen por dos "turnos".', tag: 'stealth', reward: 3 },
  { id: 'x10', text: 'Convencé al grupo de una teoría falsa en un juego de deducción.', tag: 'stealth', reward: 3 },
  // ---------- RISK (16) ----------
  { id: 'r01', text: 'Proponé una regla casera nueva para un juego y que el grupo la adopte.', tag: 'risk', reward: 3 },
  { id: 'r02', text: 'Sé quien explica las reglas del próximo juego a toda la mesa.', tag: 'risk', reward: 2 },
  { id: 'r03', text: 'Salí primero o segundo en la próxima partida que juegues.', tag: 'risk', reward: 3 },
  { id: 'r04', text: 'Jugá un juego de roles ocultos.', tag: 'risk', reward: 2 },
  { id: 'r05', text: 'Jugá un juego de cartas.', tag: 'risk', reward: 1 },
  { id: 'r06', text: 'Jugá un juego con dados.', tag: 'risk', reward: 1 },
  { id: 'r07', text: 'Hacé que se juegue un juego que hayas llevado vos.', tag: 'risk', reward: 3 },
  { id: 'r08', text: 'Ganá haciendo trampa (revela la trampa al final y mostra la mision).', tag: 'risk', reward: 3 },
  { id: 'r09', text: 'No comas nada salado durante la proxima partida.', tag: 'risk', reward: 1 },
  { id: 'r10', text: 'No comas nada dulce durante la proxima partida.', tag: 'risk', reward: 1 },
  { id: 'r11', text: 'Jugá una partida usando una mano que no sea tu dominante.', tag: 'risk', reward: 2 },
  { id: 'r12', text: 'Durante una partida, no podés decir el nombre de ningún jugador.', tag: 'risk', reward: 2 },
  { id: 'r13', text: 'Ganale una partida a alguien que te haya ganado anteriormente esa misma noche.', tag: 'risk', reward: 3 },
  { id: 'r14', text: 'Conseguí que alguien te elija voluntariamente como compañero sin pedírselo.', tag: 'risk', reward: 3 },
  { id: 'r15', text: 'Hacé un anuncio dramático de 10 segundos y que todos te presten atención.', tag: 'risk', reward: 2 },
  { id: 'r16', text: 'Proponé un "castigo" divertido para el que pierda y que se aplique.', tag: 'risk', reward: 3 },
];

// ============================================================
//  🌐  SIDEQUESTS A DISTANCIA  (30) — videollamada / chat
// ============================================================
export const REMOTE_SIDEQUESTS = [
  // ---------- SOCIAL ----------
  { id: 'rs01', text: 'Conseguí que alguien te salude por privado en el chat.', tag: 'social', reward: 1 },
  { id: 'rs02', text: 'Hacé reír a alguien en la llamada y que se le note en cámara.', tag: 'social', reward: 2 },
  { id: 'rs03', text: 'Lográ que alguien que tenía la cámara apagada la prenda.', tag: 'social', reward: 2 },
  { id: 'rs04', text: 'Conseguí que dos personas se saluden entre sí por el chat.', tag: 'social', reward: 2 },
  { id: 'rs05', text: 'Preguntá y averiguá qué hay detrás de alguien en su cámara.', tag: 'social', reward: 1 },
  { id: 'rs06', text: 'Conseguí que alguien mande un mensaje de voz al grupo.', tag: 'social', reward: 2 },
  { id: 'rs07', text: 'Descubrí algo que no sabías de alguien preguntándoselo en la llamada.', tag: 'social', reward: 1 },
  // ---------- NEGOCIACIÓN ----------
  { id: 'rt01', text: 'Conseguí que alguien te comparta un link (canción, meme) en el chat.', tag: 'trade', reward: 1 },
  { id: 'rt02', text: 'Intercambiá una recomendación (serie, música) con alguien en la llamada.', tag: 'trade', reward: 2 },
  { id: 'rt03', text: 'Lográ que alguien cambie su nombre de la llamada por un rato.', tag: 'trade', reward: 2 },
  // ---------- COOPERACIÓN ----------
  { id: 'rc01', text: 'Coordiná con alguien para aparecer con el mismo gesto en cámara.', tag: 'coop', reward: 2 },
  { id: 'rc02', text: 'Pónganse de acuerdo con alguien para decir la misma palabra a la vez.', tag: 'coop', reward: 2 },
  { id: 'rc03', text: 'Armá un dúo con alguien y ganen (o pierdan) juntos una ronda.', tag: 'coop', reward: 2 },
  { id: 'rc04', text: 'Regalá esta misión a alguien por privado. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },
  // ---------- SIGILO/FAROLEO ----------
  { id: 'rx01', text: 'Cambiá algo de tu entorno en cámara y que nadie lo note por cinco minutos.', tag: 'stealth', reward: 3 },
  { id: 'rx02', text: 'Meté una palabra rara en la llamada sin que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'rx03', text: 'Lográ que alguien use un emoji que usaste vos primero en el chat.', tag: 'stealth', reward: 2 },
  { id: 'rx04', text: 'Poné un fondo virtual distinto y que pasen cinco minutos sin que lo mencionen.', tag: 'stealth', reward: 2 },
  { id: 'rx05', text: 'Deslizá una mentira inofensiva en la llamada y que nadie la cuestione.', tag: 'stealth', reward: 2 },
  // ---------- OSADAS ----------
  { id: 'rr01', text: 'Mostrá una mascota o un peluche en cámara.', tag: 'risk', reward: 2 },
  { id: 'rr02', text: 'Hacé un brindis virtual y que al menos dos personas se sumen en cámara.', tag: 'risk', reward: 3 },
  { id: 'rr03', text: 'Cantá o tarareá algo en la llamada.', tag: 'risk', reward: 3 },
  { id: 'rr04', text: 'Contá un chiste en voz alta y que alguien se ría.', tag: 'risk', reward: 2 },
  { id: 'rr05', text: 'Mostrá en cámara el objeto más cercano a tu mano izquierda.', tag: 'risk', reward: 2 },
  { id: 'rr06', text: 'Hacé un anuncio dramático de diez segundos y que todos te presten atención.', tag: 'risk', reward: 3 },
  // ---------- FOTO ----------
  { id: 'rp01', text: 'Sacá una captura de pantalla de la videollamada con todos.', tag: 'stealth', reward: 3 },
  { id: 'rp02', text: 'Mostrá y fotografiá tu bebida de la noche.', tag: 'social', reward: 1 },
  { id: 'rp03', text: 'Sacá una foto de tu setup o del rincón desde donde jugás.', tag: 'social', reward: 1 },
  { id: 'rp04', text: 'Sacate una selfie con tu mejor cara de villano.', tag: 'risk', reward: 2 },
  { id: 'rp05', text: 'Sacá una foto de tu mascota o de algo tierno de tu casa.', tag: 'social', reward: 2 },
];

// ============================================================
//  ✨ DORADAS PRESENCIALES  (10) — se desbloquean cada 4 misiones
// ============================================================
export const GOLDEN_SIDEQUESTS = [
  { id: 'g01', text: 'Organizá una partida entera de un juego nuevo.', tag: 'risk', reward: 6 },
  { id: 'g02', text: 'Proponé una regla casera y conseguí que se use el resto de la noche.', tag: 'risk', reward: 6 },
  { id: 'g03', text: 'Convencé a todo el grupo de jugar un juego que propongas vos.', tag: 'trade', reward: 6 },
  { id: 'g04', text: 'Formá una alianza de tres personas y ganen juntos un juego de deducción.', tag: 'coop', reward: 6 },
  { id: 'g05', text: 'Jugá al menos un juego con diez personas distintas a lo largo de la noche.', tag: 'movement', reward: 6 },
  { id: 'g06', text: 'Ganá dos partidas de juegos distintos.', tag: 'risk', reward: 6 },
  { id: 'g07', text: 'Conseguí que tres personas cambien de opinión sobre qué juego jugar, sin decirles directamente qué juego querés.', tag: 'stealth', reward: 6 },
  { id: 'g08', text: 'Conseguí que el grupo entero brinde exactamente al mismo tiempo.', tag: 'coop', reward: 6 },
  { id: 'g09', text: 'Organizá un mini-torneo de un juego y que se dispute hasta coronar un ganador.', tag: 'risk', reward: 6 },
  { id: 'g10', text: 'Salvá a alguien de perder y que reconozca públicamente que lo salvaste.', tag: 'coop', reward: 5 },
];

// ============================================================
//  ✨ DORADAS A DISTANCIA  (6)
// ============================================================
export const REMOTE_GOLDEN_SIDEQUESTS = [
  { id: 'rg01', text: 'Lográ que todos activen la cámara al mismo tiempo.', tag: 'coop', reward: 6 },
  { id: 'rg02', text: 'Coordiná una captura de pantalla con todos haciendo el mismo gesto.', tag: 'coop', reward: 6 },
  { id: 'rg03', text: 'Conseguí que todos cambien su nombre de la llamada a la vez.', tag: 'stealth', reward: 5 },
  { id: 'rg04', text: 'Organizá un mini-juego dentro de la llamada, de principio a fin.', tag: 'risk', reward: 6 },
  { id: 'rg05', text: 'Lográ que todos brinden a cámara al mismo tiempo.', tag: 'coop', reward: 5 },
  { id: 'rg06', text: 'Conseguí que tres personas muestren sus mascotas en cámara.', tag: 'social', reward: 5 },
];

// ============================================================
//  EVENTOS GLOBALES (compartidos por ambos modos)
// ============================================================
export const GLOBAL_EVENTS = [
  { id: 'e01', emoji: '🤝', title: 'Hora cooperativa', text: 'Las sidequests cooperativas valen DOBLE mientras dure el evento.', effect: { type: 'tagMultiplier', tag: 'coop', factor: 2 } },
  { id: 'e02', emoji: '🔄', title: 'Reparto libre', text: 'Cambiar sidequests es GRATIS mientras dure el evento. ¡Aprovechen!', effect: { type: 'freeSwap' } },
  { id: 'e03', emoji: '🔥', title: 'Fiebre de riesgo', text: 'Las sidequests de riesgo dan +2 de prestigio extra mientras dure el evento.', effect: { type: 'tagBonus', tag: 'risk', amount: 2 } },
  { id: 'e04', emoji: '⭐', title: 'Hora de oro', text: 'Cada sidequest que completes vale +1 extra mientras dure el evento.', effect: { type: 'flatBonus', amount: 1 } },
  { id: 'e05', emoji: '🕵️', title: 'Momento aliados', text: 'Cuando tu aliado secreto cumple algo, ganás +2 en vez de +1.', effect: { type: 'allyMultiplier', factor: 2 } },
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

// extraGolden = doradas personalizadas cargadas en el lobby (custom).
export function drawGolden(excludeIds = [], goldenPool = GOLDEN_SIDEQUESTS, extraGolden = []) {
  const combined = [...goldenPool, ...extraGolden];
  const pool = combined.filter((g) => !excludeIds.includes(g.id));
  const from = pool.length ? pool : combined;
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

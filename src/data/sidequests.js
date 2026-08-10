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
//  Criterios de redacción:
//   - Verbo en imperativo al inicio ("Lográ...", "Conseguí...").
//   - Condición concreta y VERIFICABLE (números, "en voz alta", etc.).
//   - Variedad de sabores: social, alianzas, faroleo, movimiento,
//     humor, retos de grupo. Roles ocultos es solo UNO de los ejes.
//
//  tags válidos: social, trade, coop, movement, stealth, risk
// ============================================================

export const TAGS = ['social', 'trade', 'coop', 'movement', 'stealth', 'risk'];

// ============================================================
//  🏠  SIDEQUESTS PRESENCIALES  (72)
// ============================================================
export const SIDEQUESTS = [
  // ---------- SOCIAL (12) — convivencia, charla, humor ----------
  { id: 's01', text: 'Conseguí que alguien te cuente una anécdota de más de un minuto.', tag: 'social', reward: 2 },
  { id: 's02', text: 'Hacé reír a tres personas distintas antes de que termine la próxima partida.', tag: 'social', reward: 2 },
  { id: 's03', text: 'Descubrí un gusto o hobby que compartís con alguien y no sabías.', tag: 'social', reward: 2 },
  { id: 's04', text: 'Recibí un cumplido genuino de alguien con quien todavía no habías hablado.', tag: 'social', reward: 2 },
  { id: 's05', text: 'Lográ que alguien te ponga un apodo espontáneo y que otra persona lo use.', tag: 'social', reward: 3 },
  { id: 's06', text: 'Conseguí que alguien te pida que le expliques las reglas de un juego.', tag: 'social', reward: 1 },
  { id: 's07', text: 'Presentá a dos personas que casi no se habían hablado en la noche.', tag: 'social', reward: 2 },
  { id: 's08', text: 'Iniciá una charla que NO sea sobre juegos y sumá a tres personas.', tag: 'social', reward: 2 },
  { id: 's09', text: 'Conseguí que alguien te agradezca en voz alta por algo que hiciste.', tag: 'social', reward: 2 },
  { id: 's10', text: 'Lográ que alguien repita una frase tuya sin darse cuenta.', tag: 'stealth', reward: 1 },
  { id: 's11', text: 'Conseguí que dos personas se pongan de acuerdo en qué picar o tomar.', tag: 'social', reward: 2 },
  { id: 's12', text: 'Hacé que alguien muy metido/serio en una partida se ría.', tag: 'social', reward: 2 },

  // ---------- TRADE / NEGOCIACIÓN (12) ----------
  { id: 't01', text: 'Cerrá un pacto de "no atacarnos" con alguien y respetalo una partida entera.', tag: 'trade', reward: 2 },
  { id: 't02', text: 'Lográ que alguien te "deba una" y cobrátela más tarde en la noche.', tag: 'trade', reward: 3 },
  { id: 't03', text: 'Convencé a dos personas de cerrar un trato entre ellas.', tag: 'trade', reward: 3 },
  { id: 't04', text: 'Negociá un intercambio de asientos con alguien y que acepte.', tag: 'trade', reward: 1 },
  { id: 't05', text: 'Convencé al grupo de jugar el próximo juego que proponés vos.', tag: 'trade', reward: 3 },
  { id: 't06', text: 'Conseguí que alguien acepte un trato que lo perjudica un poco.', tag: 'risk', reward: 3 },
  { id: 't07', text: 'Prestá o intercambiá un objeto (lapicera, vaso, ficha) con dos personas.', tag: 'trade', reward: 2 },
  { id: 't08', text: 'Hacé de mediador/a en una discusión y que se resuelva por tu intervención.', tag: 'trade', reward: 3 },
  { id: 't09', text: 'Negociá quién reparte o arranca explicando el próximo juego.', tag: 'trade', reward: 2 },
  { id: 't10', text: 'Cerrá un trato donde vos y otra persona salgan ganando algo cada uno.', tag: 'trade', reward: 2 },
  { id: 't11', text: 'Conseguí que alguien cambie de opinión sobre a qué jugar.', tag: 'trade', reward: 2 },
  { id: 't12', text: 'Ofrecé un trato tan malo que te digan que no dos veces seguidas.', tag: 'stealth', reward: 2 },

  // ---------- COOP / ALIANZAS (12) ----------
  { id: 'c01', text: 'Formá una alianza de palabra con alguien y que dure un juego entero.', tag: 'coop', reward: 2 },
  { id: 'c02', text: 'Ayudá a alguien despistado a entender un juego y que te lo agradezca.', tag: 'coop', reward: 2 },
  { id: 'c03', text: 'Coordiná con alguien para votar o elegir lo mismo dos veces seguidas.', tag: 'coop', reward: 2 },
  { id: 'c04', text: 'Ganá o perdé una ronda en equipo con alguien con quien nunca jugaste.', tag: 'coop', reward: 2 },
  { id: 'c05', text: 'Regalá esta misión a alguien. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },
  { id: 'c06', text: 'Chocá los cinco con alguien justo después de una buena jugada suya.', tag: 'coop', reward: 1 },
  { id: 'c07', text: 'Armá un dúo y defiendan juntos la misma postura en una discusión de juego.', tag: 'coop', reward: 3 },
  { id: 'c08', text: 'Compartí algo tuyo (bebida, comida, tu asiento) con dos personas.', tag: 'coop', reward: 2 },
  { id: 'c09', text: 'Prometé lealtad a alguien en un juego y cumplila hasta el final.', tag: 'coop', reward: 2 },
  { id: 'c10', text: 'Lográ que dos personas te agradezcan por ayudarlas en la misma partida.', tag: 'coop', reward: 3 },
  { id: 'c11', text: 'Cedele tu turno o una ventaja a alguien en algún juego.', tag: 'coop', reward: 2 },
  { id: 'c12', text: 'Hacé que dos personas que no se conocían terminen jugando en el mismo equipo.', tag: 'coop', reward: 3 },

  // ---------- MOVEMENT (12) — mezclar el grupo grande ----------
  { id: 'm01', text: 'Jugá tu próxima partida en una mesa o grupo distinto al anterior.', tag: 'movement', reward: 2 },
  { id: 'm02', text: 'Sentate al lado de alguien con quien todavía no compartiste mesa.', tag: 'movement', reward: 1 },
  { id: 'm03', text: 'Terminá la noche habiendo jugado con al menos 6 personas distintas.', tag: 'movement', reward: 3 },
  { id: 'm04', text: 'Armá vos las mesas o los equipos de la próxima ronda.', tag: 'movement', reward: 2 },
  { id: 'm05', text: 'Sumá a alguien que estaba solo mirando a una partida.', tag: 'movement', reward: 2 },
  { id: 'm06', text: 'Cambiate de mesa apenas termine un juego, sin que nadie te lo pida.', tag: 'movement', reward: 1 },
  { id: 'm07', text: 'Uní a dos grupitos separados en una sola mesa para un juego.', tag: 'movement', reward: 3 },
  { id: 'm08', text: 'Estrená un juego que todavía no jugó nadie esta noche.', tag: 'movement', reward: 3 },
  { id: 'm09', text: 'Lográ que dos personas intercambien de mesa o de lugar.', tag: 'movement', reward: 2 },
  { id: 'm10', text: 'Jugá dos juegos seguidos en equipos totalmente distintos.', tag: 'movement', reward: 1 },
  { id: 'm11', text: 'Quedá en el equipo opuesto al de tu mejor amigo/a en un juego.', tag: 'movement', reward: 2 },
  { id: 'm12', text: 'Sentate en la cabecera y marcá el ritmo de una partida.', tag: 'movement', reward: 2 },

  // ---------- STEALTH (12) — faroleo y disimulo (roles ocultos = solo una parte) ----------
  { id: 'x01', text: 'Meté una palabra rara en tus pistas o comentarios sin que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'x02', text: 'Lográ que alguien use una palabra inventada por vos.', tag: 'stealth', reward: 3 },
  { id: 'x03', text: 'Copiá disimuladamente un gesto de alguien tres veces sin que se dé cuenta.', tag: 'stealth', reward: 2 },
  { id: 'x04', text: 'Deslizá una teoría y lográ que alguien la repita como si fuera suya.', tag: 'stealth', reward: 3 },
  { id: 'x05', text: 'Mentí sobre tu rol en un juego oculto y que te crean.', tag: 'stealth', reward: 3 },
  { id: 'x06', text: 'Pasá un juego entero sin que nadie te acuse ni una vez.', tag: 'stealth', reward: 2 },
  { id: 'x07', text: 'Ganá un juego de roles ocultos sin que sospechen de vos hasta el final.', tag: 'stealth', reward: 4 },
  { id: 'x08', text: 'Introducí un tema de conversación sin que se note que empezaste vos.', tag: 'stealth', reward: 2 },
  { id: 'x09', text: 'Convencé a alguien de que vas perdiendo cuando en realidad vas ganando.', tag: 'stealth', reward: 2 },
  { id: 'x10', text: 'Sacá una foto grupal sin decir la palabra "foto".', tag: 'stealth', reward: 3 },
  { id: 'x11', text: 'Lográ que alguien adopte una muletilla tuya durante la noche.', tag: 'stealth', reward: 3 },
  { id: 'x12', text: 'Hacé que sospechen en broma de otra persona por algo que hiciste vos.', tag: 'stealth', reward: 3 },

  // ---------- RISK / OSADAS (12) ----------
  { id: 'r01', text: 'Proponé una regla casera nueva para un juego y que el grupo la adopte.', tag: 'risk', reward: 3 },
  { id: 'r02', text: 'Hacé un anuncio dramático de 15 segundos y que todos te presten atención.', tag: 'risk', reward: 3 },
  { id: 'r03', text: 'Predecí en voz alta quién gana el próximo juego y acertá.', tag: 'risk', reward: 3 },
  { id: 'r04', text: 'Conseguí que el grupo entero vote algo a mano alzada.', tag: 'risk', reward: 3 },
  { id: 'r05', text: 'Sé quien explica las reglas del próximo juego a toda la mesa.', tag: 'risk', reward: 2 },
  { id: 'r06', text: 'Organizá un mini-torneo relámpago de algún juego y que se dispute.', tag: 'risk', reward: 4 },
  { id: 'r07', text: 'Lográ que cinco personas brinden con vos en diez minutos.', tag: 'risk', reward: 3 },
  { id: 'r08', text: 'Proponé un "castigo" divertido para quien pierda y que se aplique.', tag: 'risk', reward: 3 },
  { id: 'r09', text: 'Hacé reír a toda una mesa con un comentario en menos de 30 segundos.', tag: 'risk', reward: 2 },
  { id: 'r10', text: 'Salí primero o segundo en la próxima partida que juegues.', tag: 'risk', reward: 3 },
  { id: 'r11', text: 'Lográ que el grupo cante o tararee algo, aunque sean cinco segundos.', tag: 'risk', reward: 3 },
  { id: 'r12', text: 'Guardá esta misión al menos 30 minutos antes de reclamarla.', tag: 'risk', reward: 4 },
];

// ============================================================
//  🌐  SIDEQUESTS A DISTANCIA  (30) — videollamada / chat
// ============================================================
export const REMOTE_SIDEQUESTS = [
  // ---------- SOCIAL (7) ----------
  { id: 'rs01', text: 'Conseguí que alguien te salude por privado en el chat.', tag: 'social', reward: 1 },
  { id: 'rs02', text: 'Hacé reír a alguien en la llamada y que se le note en cámara.', tag: 'social', reward: 2 },
  { id: 'rs03', text: 'Lográ que alguien que tenía la cámara apagada la prenda.', tag: 'social', reward: 2 },
  { id: 'rs04', text: 'Conseguí que dos personas se saluden entre sí por el chat.', tag: 'social', reward: 2 },
  { id: 'rs05', text: 'Preguntá y averiguá qué hay detrás de alguien en su cámara.', tag: 'social', reward: 1 },
  { id: 'rs06', text: 'Conseguí que alguien mande un mensaje de voz al grupo.', tag: 'social', reward: 2 },
  { id: 'rs07', text: 'Descubrí algo que no sabías de alguien preguntándoselo en la llamada.', tag: 'social', reward: 1 },

  // ---------- STEALTH (5) ----------
  { id: 'rx01', text: 'Cambiá algo de tu entorno en cámara y que nadie lo note por cinco minutos.', tag: 'stealth', reward: 3 },
  { id: 'rx02', text: 'Meté una palabra rara en la llamada sin que nadie la note.', tag: 'stealth', reward: 2 },
  { id: 'rx03', text: 'Lográ que alguien use un emoji que usaste vos primero en el chat.', tag: 'stealth', reward: 2 },
  { id: 'rx04', text: 'Poné un fondo virtual distinto y que pasen cinco minutos sin que lo mencionen.', tag: 'stealth', reward: 2 },
  { id: 'rx05', text: 'Deslizá una mentira inofensiva en la llamada y que nadie la cuestione.', tag: 'stealth', reward: 2 },

  // ---------- RISK (6) ----------
  { id: 'rr01', text: 'Mostrá una mascota o un peluche en cámara.', tag: 'risk', reward: 2 },
  { id: 'rr02', text: 'Hacé un brindis virtual y que al menos dos personas se sumen en cámara.', tag: 'risk', reward: 3 },
  { id: 'rr03', text: 'Cantá o tarareá algo en la llamada.', tag: 'risk', reward: 3 },
  { id: 'rr04', text: 'Contá un chiste en voz alta y que alguien se ría.', tag: 'risk', reward: 2 },
  { id: 'rr05', text: 'Mostrá en cámara el objeto más cercano a tu mano izquierda.', tag: 'risk', reward: 2 },
  { id: 'rr06', text: 'Hacé un anuncio dramático de diez segundos y que todos te presten atención.', tag: 'risk', reward: 3 },

  // ---------- COOP (4) ----------
  { id: 'rc01', text: 'Coordiná con alguien para aparecer con el mismo gesto en cámara.', tag: 'coop', reward: 2 },
  { id: 'rc02', text: 'Pónganse de acuerdo con alguien para decir la misma palabra a la vez.', tag: 'coop', reward: 2 },
  { id: 'rc03', text: 'Armá un dúo con alguien y ganen (o pierdan) juntos una ronda.', tag: 'coop', reward: 2 },
  { id: 'rc04', text: 'Regalá esta misión a alguien por privado. Si la completa, ganan los dos.', tag: 'coop', reward: 2 },

  // ---------- TRADE (3) ----------
  { id: 'rt01', text: 'Conseguí que alguien te comparta un link (canción, meme) en el chat.', tag: 'trade', reward: 1 },
  { id: 'rt02', text: 'Intercambiá una recomendación (serie, música) con alguien en la llamada.', tag: 'trade', reward: 2 },
  { id: 'rt03', text: 'Lográ que alguien cambie su nombre de la llamada por un rato.', tag: 'trade', reward: 2 },

  // ---------- FOTO (5) — evidencia natural ----------
  { id: 'rp01', text: 'Sacá una captura de pantalla de la videollamada con todos.', tag: 'stealth', reward: 3 },
  { id: 'rp02', text: 'Mostrá y fotografiá tu bebida de la noche.', tag: 'social', reward: 1 },
  { id: 'rp03', text: 'Sacá una foto de tu setup o del rincón desde donde jugás.', tag: 'social', reward: 1 },
  { id: 'rp04', text: 'Sacate una selfie con tu mejor cara de villano.', tag: 'risk', reward: 2 },
  { id: 'rp05', text: 'Sacá una foto de tu mascota o de algo tierno de tu casa.', tag: 'social', reward: 2 },
];

// ============================================================
//  ✨ DORADAS PRESENCIALES  (id gNN, reward 5 o 6)
//  Épicas, grupales y memorables. Variadas en tema: no solo
//  roles ocultos. Se desbloquean encadenando misiones normales.
// ============================================================
export const GOLDEN_SIDEQUESTS = [
  { id: 'g01', text: 'Conseguí que, sin proponerlo directamente, el grupo arme una foto grupal.', tag: 'stealth', reward: 6 },
  { id: 'g02', text: 'Lográ que tres personas usen, cada una, una palabra inventada por vos.', tag: 'stealth', reward: 6 },
  { id: 'g03', text: 'Cerrá un trato a tres bandas: tres personas que hagan algo juntas por tu idea.', tag: 'trade', reward: 6 },
  { id: 'g04', text: 'Organizá una partida entera de un juego nuevo, de la explicación al ganador.', tag: 'risk', reward: 6 },
  { id: 'g05', text: 'Lográ que todo el grupo se cambie de mesa o de lugar al menos una vez.', tag: 'movement', reward: 6 },
  { id: 'g06', text: 'Proponé una regla casera y conseguí que se use el resto de la noche.', tag: 'risk', reward: 6 },
  { id: 'g07', text: 'Armá un torneo relámpago de un juego y que se dispute hasta coronar un ganador.', tag: 'risk', reward: 6 },
  { id: 'g08', text: 'Conseguí que el grupo entero brinde exactamente al mismo tiempo.', tag: 'coop', reward: 6 },
  { id: 'g09', text: 'Convencé a todo el grupo de jugar un juego que propongas vos.', tag: 'trade', reward: 6 },
  { id: 'g10', text: 'Formá una alianza de tres personas y ganen juntos un juego de deducción.', tag: 'coop', reward: 6 },
  { id: 'g11', text: 'Sobreviví como impostor o traidor hasta el final de un juego oculto y ganá.', tag: 'stealth', reward: 6 },
  { id: 'g12', text: 'Conseguí que el grupo te elija MVP (mejor jugador) de una partida.', tag: 'risk', reward: 5 },
  { id: 'g13', text: 'Jugá al menos un juego con diez personas distintas a lo largo de la noche.', tag: 'movement', reward: 6 },
  { id: 'g14', text: 'Lográ que el grupo entero te aplauda por algo que hiciste.', tag: 'risk', reward: 5 },
  { id: 'g15', text: 'Conseguí que otra persona invente una sidequest y la carguen en la app.', tag: 'social', reward: 5 },
  { id: 'g16', text: 'Salvá a alguien de perder o de ser acusado y que reconozca que lo salvaste.', tag: 'coop', reward: 5 },
];

// ============================================================
//  ✨ DORADAS A DISTANCIA  (id rgNN, reward 5 o 6)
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

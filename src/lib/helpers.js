// Utilidades chiquitas y reutilizables.

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin caracteres confusos (I, O, 0, 1)

export function makeRoomCode(len = 4) {
  let code = '';
  for (let i = 0; i < len; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

export function makeId(len = 8) {
  return Math.random().toString(36).slice(2, 2 + len);
}

// Catálogo de avatares para que cada jugador ELIJA el suyo.
// Mezcla de bichos, caras y cositas "nerd/geek" para dar personalidad.
export const AVATARS = [
  '🦊', '🐼', '🐸', '🦄', '🐙', '🦉', '🐢', '🦁',
  '🐝', '🦖', '🐧', '🦩', '🐳', '🦇', '🐨', '🐺',
  '👑', '🎲', '🃏', '⚔️', '🛡️', '🔮', '💀', '👾',
  '🐲', '🦂', '🍷', '🔥', '⭐', '🎭', '🧙', '🥷',
];

// Colores de "party" de RPG retro para el marco pixelado del avatar.
const COLORS = ['#ffd23f', '#ff6b5e', '#5fc84d', '#6c8cff', '#f6a5c0', '#57d6c4', '#f7a23d', '#c3b5d6'];

export function avatarFor(index) {
  return AVATARS[index % AVATARS.length];
}

export function colorFor(index) {
  return COLORS[index % COLORS.length];
}

// Persistencia de sesión ligera (para sobrevivir un refresh).
export function saveSession(session) {
  localStorage.setItem('sq_session', JSON.stringify(session));
}

export function loadSession() {
  try {
    return JSON.parse(localStorage.getItem('sq_session')) || null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem('sq_session');
}

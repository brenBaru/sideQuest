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

// Avatares simpáticos para identificar jugadores de un vistazo.
const AVATARS = ['🦊', '🐼', '🐸', '🦄', '🐙', '🦉', '🐢', '🦁', '🐝', '🦖', '🐧', '🦩', '🐳', '🦇', '🐨'];
const COLORS = ['#ff8906', '#e53170', '#7f5af0', '#2cb67d', '#f25f4c', '#3da9fc', '#f9bc60', '#8bd3dd'];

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

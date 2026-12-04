// ============================================================
//  SIDEQUEST - Genera los SVG de los íconos de la app
//  Uso:  node scripts/make-icons.mjs
//  Escribe public/favicon.svg y public/icons/*.svg.
//  Los PNG se sacan de esos SVG (ej: rsvg-convert -w 512 icon.svg > icon-512.png).
// ============================================================
import { mkdirSync, writeFileSync } from 'node:fs';
import { EMBLEM_H, EMBLEM_W, pixelRuns } from '../src/lib/pixelArt.js';

const runs = pixelRuns();
const rects = (ox, oy) =>
  runs.map((r) => `<rect x="${ox + r.x}" y="${oy + r.y}" width="${r.w}" height="1" fill="${r.c}"/>`).join('');

// Ícono cuadrado: el emblema sobre madera, con margen (pad = celdas libres alrededor).
function icon(pad, { round = false } = {}) {
  const size = Math.max(EMBLEM_W, EMBLEM_H) + pad * 2;
  const ox = Math.floor((size - EMBLEM_W) / 2);
  const oy = Math.floor((size - EMBLEM_H) / 2);
  const planks = [];
  for (let y = 0; y < size; y += 4) {
    planks.push(`<rect x="0" y="${y}" width="${size}" height="4" fill="${(y / 4) % 2 ? '#5e3b22' : '#6b4428'}"/>`);
    planks.push(`<rect x="0" y="${y + 3}" width="${size}" height="1" fill="#3d2615"/>`);
  }
  const bg = round
    ? `<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#6b4428"/>`
    : planks.join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${bg}${rects(ox, oy)}</svg>\n`;
}

mkdirSync('public/icons', { recursive: true });
writeFileSync('public/favicon.svg', icon(2, { round: true }));
writeFileSync('public/icons/icon.svg', icon(3));
writeFileSync('public/icons/icon-maskable.svg', icon(9));
console.log('Íconos SVG generados.');

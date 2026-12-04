// ============================================================
//  SIDEQUEST - Pixel art del emblema
//  UBICACIÓN EN EL PROYECTO:  src/lib/pixelArt.js
// ------------------------------------------------------------
//  El "!" de quien da misiones flotando sobre un cartel del
//  tablón con su sello de lacre. Cada letra es un píxel:
//   K contorno · Y/y amarillo de misión · P/p pergamino
//   L renglones de tinta · R/r lacre · . vacío
//  Lo usan el emblema del inicio (BrandMark) y el script que
//  genera los íconos de la app (scripts/make-icons.mjs).
// ============================================================

export const EMBLEM_PALETTE = {
  K: '#2a1a0e',
  Y: '#ffd23f',
  y: '#e09a12',
  W: '#fff3b0',
  P: '#f3e6c8',
  p: '#d2b27a',
  L: '#8a6a45',
  R: '#c0392b',
  r: '#7a1c18',
};

export const EMBLEM = [
  '.........KKKKKK.........',
  '.........KWYYYK.........',
  '.........KYYYyK.........',
  '.........KYYYyK.........',
  '.........KYYYyK.........',
  '..........KYyK..........',
  '..........KYyK..........',
  '..........KYyK..........',
  '...........KK...........',
  '..........KKKK..........',
  '..........KYyK..........',
  '..........KKKK..........',
  '........................',
  '..KKKKKKKKKKKKKKKKKKKK..',
  '.KpPPPPPPPPPPPPPPPPPPpK.',
  '..KKKKKKKKKKKKKKKKKKKK..',
  '...KPPPPPPPPPPPPPPPPK...',
  '...KPPLLLLLLLLLLLLPPK...',
  '...KPPPPPPPPPPPPPPPPK...',
  '...KPPLLLLLLLLLPPPPPK...',
  '...KPPPPPPPPPPPPRRPPK...',
  '...KPPLLLLLLPPPRRRRPK...',
  '...KPPPPPPPPPPPRrRRPK...',
  '..KKKKKKKKKKKKKKKKKKKK..',
  '.KpPPPPPPPPPPPPPPPPPPpK.',
  '..KKKKKKKKKKKKKKKKKKKK..',
];

// Convierte el mapa en una lista de rectángulos { x, y, w, c }
// (agrupa píxeles iguales seguidos para que el SVG sea liviano).
export function pixelRuns(map = EMBLEM, palette = EMBLEM_PALETTE) {
  const runs = [];
  map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      if (palette[ch]) runs.push({ x, y, w, c: palette[ch] });
      x += w;
    }
  });
  return runs;
}

export const EMBLEM_W = EMBLEM[0].length;
export const EMBLEM_H = EMBLEM.length;

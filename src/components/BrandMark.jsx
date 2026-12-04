// ============================================================
//  SIDEQUEST - BrandMark (emblema pixel art del inicio)
//  UBICACIÓN EN EL PROYECTO:  src/components/BrandMark.jsx
// ------------------------------------------------------------
//  El "!" de misión flotando sobre un cartel del tablón.
//  Es SVG dibujado con rectángulos: escala sin perder los
//  píxeles nítidos (shape-rendering="crispEdges").
// ============================================================
import { EMBLEM_H, EMBLEM_W, pixelRuns } from '../lib/pixelArt.js';

const RUNS = pixelRuns();

export default function BrandMark({ size = 120 }) {
  const h = Math.round((size * EMBLEM_H) / EMBLEM_W);
  return (
    <div className="brand-mark" style={{ width: size, height: h }}>
      <svg
        width={size}
        height={h}
        viewBox={`0 0 ${EMBLEM_W} ${EMBLEM_H}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Emblema de Sidequest"
        xmlns="http://www.w3.org/2000/svg"
      >
        {RUNS.map((r, i) => (
          <rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.w}
            height={1}
            fill={r.c}
            className={r.y < 12 ? 'bm-mark' : undefined}
          />
        ))}
      </svg>
    </div>
  );
}

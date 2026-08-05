// ============================================================
//  SIDEQUEST - BrandMark (emblema SVG del home)
//  UBICACIÓN EN EL PROYECTO:  src/components/BrandMark.jsx
// ------------------------------------------------------------
//  Es un SVG dibujado en código (no una imagen), así:
//   - se funde perfecto con el fondo (transparencia real),
//   - escala sin pixelarse,
//   - usa los colores de la paleta.
//  Un escudo heráldico con una estrella de prestigio (✨) al centro.
// ============================================================
export default function BrandMark({ size = 132 }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size * 1.07}
      viewBox="0 0 120 128"
      fill="none"
      role="img"
      aria-label="Emblema de Sidequest"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sq-shield" x1="60" y1="6" x2="60" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6a0f1f" />
          <stop offset="0.55" stopColor="#3a0a12" />
          <stop offset="1" stopColor="#12060a" />
        </linearGradient>
        <linearGradient id="sq-gold" x1="30" y1="30" x2="90" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="0.5" stopColor="#d4a24e" />
          <stop offset="1" stopColor="#9c6f2c" />
        </linearGradient>
        <radialGradient id="sq-glow" cx="60" cy="60" r="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff5a4d" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ff5a4d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Escudo */}
      <path
        d="M60 6 L106 24 L106 66 C106 98 84 116 60 124 C36 116 14 98 14 66 L14 24 Z"
        fill="url(#sq-shield)"
        stroke="url(#sq-gold)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Filo interior sutil */}
      <path
        d="M60 15 L98 30 L98 65 C98 91 80 106 60 113 C40 106 22 91 22 65 L22 30 Z"
        fill="none"
        stroke="url(#sq-gold)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Resplandor detrás de la estrella */}
      <circle cx="60" cy="60" r="34" fill="url(#sq-glow)" />

      {/* Estrella de prestigio (sparkle de 4 puntas) */}
      <path
        d="M60 30 C61.6 49 71 58.4 90 60 C71 61.6 61.6 71 60 90 C58.4 71 49 61.6 30 60 C49 58.4 58.4 49 60 30 Z"
        fill="url(#sq-gold)"
      />
      {/* Destellos chicos */}
      <path
        d="M91 40 C91.7 45.6 92.4 46.3 98 47 C92.4 47.7 91.7 48.4 91 54 C90.3 48.4 89.6 47.7 84 47 C89.6 46.3 90.3 45.6 91 40 Z"
        fill="url(#sq-gold)"
        opacity="0.9"
      />
      <path
        d="M32 82 C32.6 87 33.2 87.6 38 88 C33.2 88.4 32.6 89 32 94 C31.4 89 30.8 88.4 26 88 C30.8 87.6 31.4 87 32 82 Z"
        fill="url(#sq-gold)"
        opacity="0.8"
      />
    </svg>
  );
}

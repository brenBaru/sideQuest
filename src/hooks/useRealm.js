// ============================================================
//  SIDEQUEST - useRealm (cambia el "mundo" visual de la app)
//  UBICACIÓN EN EL PROYECTO:  src/hooks/useRealm.js
// ------------------------------------------------------------
//  'tablon'   → el tablón de misiones (madera, pergamino, pixel)
//  'cofradia' → La Trama (velas, terciopelo, tarot)
//  Pone <body data-realm="..."> y ajusta el color de la barra
//  del navegador en el celu. El CSS hace el fundido entre ambos.
// ============================================================
import { useEffect } from 'react';

const THEME = { tablon: '#3a2313', cofradia: '#0f0b16' };

export function useRealm(realm = 'tablon') {
  useEffect(() => {
    const body = document.body;
    const meta = document.querySelector('meta[name="theme-color"]');
    body.dataset.realm = realm;
    meta?.setAttribute('content', THEME[realm] || THEME.tablon);
    return () => {
      body.dataset.realm = 'tablon';
      meta?.setAttribute('content', THEME.tablon);
    };
  }, [realm]);
}

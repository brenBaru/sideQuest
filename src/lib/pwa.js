// ============================================================
//  SIDEQUEST - App instalable (PWA)
//  UBICACIÓN EN EL PROYECTO:  src/lib/pwa.js
// ------------------------------------------------------------
//  - registerServiceWorker(): registra /sw.js solo en la versión
//    publicada (no al desarrollar con `npm run dev`).
//  - useInstall(): dice si se puede ofrecer "Instalar la app" y
//    abre el aviso del navegador (Android / Chrome / Edge).
//    En iPhone no existe ese aviso: se muestra cómo hacerlo a mano.
// ============================================================
import { useEffect, useState } from 'react';

let deferred = null;
const listeners = new Set();
const notify = () => listeners.forEach((l) => l());

// El navegador lanza este aviso una sola vez y muy temprano: lo escuchamos desde que carga.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    notify();
  });
}

export function registerServiceWorker() {
  if (!import.meta.env.PROD || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

export const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);

export const isIOS = () =>
  typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);

export function useInstall() {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => listeners.delete(l);
  }, []);

  const standalone = isStandalone();
  return {
    canPrompt: !!deferred && !standalone,
    showIOSHelp: isIOS() && !standalone,
    async prompt() {
      if (!deferred) return;
      deferred.prompt();
      try { await deferred.userChoice; } catch { /* nada */ }
      deferred = null;
      notify();
    },
  };
}

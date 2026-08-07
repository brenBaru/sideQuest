// ============================================================
//  SIDEQUEST - photo (comprimir imagen a dataURL)
//  UBICACIÓN EN EL PROYECTO:  src/lib/photo.js
// ------------------------------------------------------------
//  Toma el archivo de <input type="file"> y devuelve un dataURL
//  JPEG chico (redimensionado + comprimido), para que la evidencia
//  entre cómoda en Firestore y viaje rápido.
// ============================================================
import { PHOTO_MAX_DIM, PHOTO_QUALITY } from './constants.js';

export function fileToCompressedDataUrl(file, maxDim = PHOTO_MAX_DIM, quality = PHOTO_QUALITY) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('El archivo no es una imagen.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('No se pudo cargar la imagen.'));
      img.onload = () => {
        let { width, height } = img;

        // Redimensionar manteniendo proporción, con el lado mayor = maxDim.
        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height >= width && height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        try {
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch (err) {
          reject(err);
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

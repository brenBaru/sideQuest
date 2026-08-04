# 🎮 SIDEQUEST — Iteración 1 (esqueleto funcional)

El metajuego secreto para game nights de **8–15 personas**. Corre en el celu de cada jugador como un **árbitro invisible**: reparte misiones, valida y lleva el prestigio en tiempo real. **El anfitrión es un jugador más.**

---

## ✅ Qué incluye esta iteración

- **Sala con código** de 4 letras (crear / unirse desde el celu).
- **Multi-dispositivo en tiempo real** (Firebase Firestore).
- **3 sidequests activas** por jugador, con **robo automático** al completar.
- **Prestigio** en vivo + **ranking**.
- **Dos modos de validación** (se eligen al crear la sala):
  - 🤝 **Por confianza:** tocás *Completar* y listo.
  - 👀 **Por testigo:** elegís a alguien de la mesa que confirma con un toque.
- **Cambiar (descartar) una sidequest** por otra.
- **Pantalla final** con ganador y premios.

## 🔜 Para la iteración 2 (ya dejado preparado en el código)

- **La Trama** (aliados y rivales ocultos) → `GLOBAL_EVENTS`, `GOLDEN_SIDEQUESTS` y el reveal final ya están esbozados.
- **Eventos globales** (3–5 por noche).
- **Sidequests publicadas por jugadores** (gastando prestigio).

---

## 🚀 Puesta en marcha (paso a paso)

### 1) Instalar dependencias
```bash
npm install
```

### 2) Crear el proyecto en Firebase (5 min)
1. Entrá a <https://console.firebase.google.com> → **Agregar proyecto**.
2. Dentro del proyecto: **Compilación → Firestore Database → Crear base de datos** (modo *producción* o *prueba*, da igual por ahora).
3. Pegá el contenido de `firestore.rules` en la pestaña **Reglas** y publicá.
4. **Configuración del proyecto → Tus apps → Web (`</>`)**: registrá una app y copiá los datos del `firebaseConfig`.

### 3) Conectar tus credenciales
```bash
cp .env.example .env
```
Completá `.env` con los datos que copiaste de Firebase.

### 4) Correr en local
```bash
npm run dev
```
Abrí la URL que aparece (ej. `http://localhost:5173`).

> 💡 **Probar solo/a:** abrí la app en **varias pestañas** (o en la compu + el celu en la misma red). Creá una sala en una y unite con el código desde las otras. Como es tiempo real, vas a ver todo sincronizado. Para probar el modo testigo necesitás al menos 2 jugadores.

### 5) Deploy a Vercel
1. Subí el repo a GitHub.
2. En Vercel: **New Project → Import** el repo.
3. En **Settings → Environment Variables** cargá las mismas variables del `.env`.
4. Deploy. ¡Listo para la noche de juegos! 🎉

---

## 🗂️ Estructura del proyecto

```
src/
├── firebase.js            # init de Firebase (lee las variables de .env)
├── data/
│   └── sidequests.js      # catálogo de misiones + eventos (contenido)
├── lib/
│   ├── roomService.js     # TODA la lógica de sala (crear, unirse, completar, testigo)
│   └── helpers.js         # códigos, avatares, sesión local
├── screens/
│   ├── Landing.jsx        # crear / unirse
│   ├── Lobby.jsx          # sala de espera + iniciar
│   ├── Game.jsx           # las 3 sidequests + validación + ranking
│   └── Results.jsx        # ganador + premios
├── components/
│   └── ConfigWarning.jsx  # aviso si falta el .env
├── App.jsx                # orquesta qué pantalla mostrar según el estado
├── main.jsx
└── index.css              # tema oscuro mobile-first
```

## 🧩 Modelo de datos (Firestore)

```
rooms/{CODE}
  ├── status: 'lobby' | 'playing' | 'ended'
  ├── validationMode: 'trust' | 'witness'
  ├── playerCount: number
  ├── players/{playerId}
  │     ├── name, avatar, color, isHost
  │     ├── prestige, completed
  │     └── sidequests: [{ id, text, tag, reward } x3]
  └── pending/{id}   (solo en modo testigo)
        ├── requesterId, requesterName
        ├── witnessId, witnessName
        └── questId, questText, reward
```

## 🎨 Personalizar el contenido

¿Querés sumar o editar misiones? Todo está en **`src/data/sidequests.js`**.
Cada sidequest es un objeto simple:

```js
{ id: 's08', text: 'Tu misión acá…', tag: 'social', reward: 2 }
```

`tag` puede ser: `social`, `trade`, `coop`, `movement`, `stealth`, `risk`.
`reward` es el prestigio que otorga (1–4; las doradas 5–6).

---

Hecho con 💜 para la próxima game night.

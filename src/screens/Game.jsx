// ============================================================
//  SIDEQUEST - Game (orquestador de la pantalla de juego)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Game.jsx
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  completeSidequest, completeSidequestWithPhoto, swapSidequest,
  requestWitness, confirmWitness, rejectWitness,
  triggerRandomEvent, clearEvent, setAutoEvents, cycleEvents,
  sendEncargo, completeEncargo, declineEncargo,
  completeGolden, discardGolden, submitTramaGuess, kickPlayer,
  endGame, subscribeEvidence,
} from '../lib/roomService.js';
import { ENCARGO_COST, SWAP_COST, GOLDEN_THRESHOLD } from '../lib/constants.js';
import { rewardWithEvent, isFreeSwap } from '../data/sidequests.js';
import { useCountUp, useOnIncrease, vibrate } from '../hooks/useGameFeel.js';
import { useGameData } from '../hooks/useGameData.js';
import { useToasts } from '../hooks/useToasts.js';
import { useRealm } from '../hooks/useRealm.js';

import QuestCard from '../components/game/QuestCard.jsx';
import GoldenCard from '../components/game/GoldenCard.jsx';
import EncargoCard from '../components/game/EncargoCard.jsx';
import EventBanner from '../components/game/EventBanner.jsx';
import TramaBanner from '../components/game/TramaBanner.jsx';
import WitnessAlert from '../components/game/WitnessAlert.jsx';
import Ranking from '../components/game/Ranking.jsx';
import WitnessModal from '../components/game/WitnessModal.jsx';
import SendEncargoModal from '../components/game/SendEncargoModal.jsx';
import PhotoEvidenceModal from '../components/game/PhotoEvidenceModal.jsx';
import EvidenceGallery from '../components/game/EvidenceGallery.jsx';
import TramaGuess from '../components/game/TramaGuess.jsx';
import Toast from '../components/game/Toast.jsx';

export default function Game({ session, room }) {
  const { code, playerId, name } = session;

  const { me, players, pendingForMe, pendingByMe, encargosForMe, encargosByMe } = useGameData(code, playerId);
  const { toast, floats, showToast, dismissToast, spawnFloat } = useToasts();

  const [tab, setTab] = useState('quests');
  const [witnessPick, setWitnessPick] = useState(null);
  const [photoQuest, setPhotoQuest] = useState(null);
  const [encOpen, setEncOpen] = useState(false);
  const [evidence, setEvidence] = useState([]);
  const [now, setNow] = useState(Date.now());

  const bannerKey = `sq_trama_seen_${code}`;
  const [showTramaBanner, setShowTramaBanner] = useState(false);

  const witnessMode = room?.validationMode === 'witness';
  const photoMode = room?.validationMode === 'photo';
  const tramaOn = room?.tramaEnabled;
  const activeEvent = room?.activeEvent || null;
  const autoEvents = room?.autoEvents;
  const swapFree = isFreeSwap(activeEvent);

  // En la pestaña de La Trama, toda la pantalla pasa a La Cofradía.
  useRealm(tab === 'trama' ? 'cofradia' : 'tablon');

  useEffect(() => {
    if (!photoMode) return;
    return subscribeEvidence(code, setEvidence);
  }, [code, photoMode]);

  useEffect(() => {
    if (tramaOn && !localStorage.getItem(bannerKey)) setShowTramaBanner(true);
  }, [tramaOn, bannerKey]);

  function dismissBanner() {
    localStorage.setItem(bannerKey, '1');
    setShowTramaBanner(false);
  }

  const shownPrestige = useCountUp(me?.prestige || 0);

  // Testigo con delay: solo mostramos los avisos que ya "vencieron".
  const visiblePending = useMemo(
    () => pendingForMe.filter((p) => !p.visibleAt || now >= p.visibleAt),
    [pendingForMe, now]
  );
  const hasDelayedPending = pendingForMe.some((p) => p.visibleAt && Date.now() < p.visibleAt);
  const isHost = me?.isHost;

  // Tick: revela avisos demorados, auto-aprueba testigos vencidos y mueve el reloj.
  useEffect(() => {
    const hostCycling = isHost && autoEvents && room?.status === 'playing';
    const needTick = hasDelayedPending || hostCycling || pendingByMe.length > 0;
    if (!needTick) return;
    const t = setInterval(() => setNow(Date.now()), 3000);
    return () => clearInterval(t);
  }, [hasDelayedPending, isHost, autoEvents, room?.status, pendingByMe.length]);

  // Motor de eventos automáticos (host).
  const cyclingRef = useRef(false);
  useEffect(() => {
    if (!(isHost && autoEvents && room?.status === 'playing')) return;
    if (cyclingRef.current) return;
    cyclingRef.current = true;
    cycleEvents(code).finally(() => { cyclingRef.current = false; });
  }, [now, isHost, autoEvents, room?.status, code]);

  // ⏳ Auto-aprobar mis testigos que nadie validó a tiempo.
  const autoApprovedRef = useRef(new Set());
  useEffect(() => {
    pendingByMe.forEach((p) => {
      if (p.autoApproveAt && now >= p.autoApproveAt && !autoApprovedRef.current.has(p.id)) {
        autoApprovedRef.current.add(p.id);
        confirmWitness(code, p).catch(() => {});
        spawnFloat(`+${p.reward || 1}`, 'gain');
        showToast('⏳ Nadie validó a tiempo: se aprobó automáticamente. ✅', 5000);
        vibrate(15);
      }
    });
  }, [now, pendingByMe, code]);

  // 🤝 Aliado sumó: mostramos SOLO los puntos de ese aporte (no el acumulado).
  useOnIncrease(me?.allyEventSeq || 0, () => {
    const g = me?.allyLastGain || 1;
    showToast(`🤝 Tu aliado secreto cumplió una sidequest: +${g} ✨ · ¿Quién será? 🕵️`);
    spawnFloat(`+${g}`, 'ally');
    vibrate(10);
  });

  useOnIncrease(encargosForMe.length, () => {
    const last = encargosForMe[encargosForMe.length - 1];
    showToast(`📜 ${last?.emisorName || 'Alguien'} te mandó un encargo · +${last?.reward || 2} ✨`, 6000);
    vibrate([10, 40, 10]);
  });

  // Aviso cuando aparece un testigo demorado.
  useOnIncrease(visiblePending.length, () => {
    showToast('👀 Te pidieron validar una sidequest como testigo.', 6000);
    vibrate([10, 40, 10]);
  });

  const prevGoldenId = useRef(null);
  useEffect(() => {
    const id = me?.goldenQuest?.id || null;
    if (prevGoldenId.current === null) { prevGoldenId.current = id; return; }
    if (id && id !== prevGoldenId.current) {
      showToast('✨ ¡Desbloqueaste una Sidequest DORADA! Una misión épica te espera.', 6500);
      vibrate([15, 50, 15]);
    }
    prevGoldenId.current = id;
  }, [me?.goldenQuest?.id]);

  const prevEventId = useRef(null);
  useEffect(() => {
    const id = activeEvent?.id || null;
    if (prevEventId.current === null) { prevEventId.current = id; return; }
    if (id && id !== prevEventId.current) {
      showToast(`${activeEvent.emoji} ¡EVENTO! ${activeEvent.title} — ${activeEvent.text}`, 7000);
      vibrate([20, 60, 20]);
    }
    prevEventId.current = id;
  }, [activeEvent?.id]);

  const others = useMemo(() => players.filter((p) => p.id !== playerId), [players, playerId]);
  const pendingQuestIds = useMemo(() => pendingByMe.map((p) => p.questId), [pendingByMe]);

  // -------- Handlers --------
  async function handleComplete(quest) {
    if (photoMode) setPhotoQuest(quest);
    else if (witnessMode) setWitnessPick(quest);
    else {
      spawnFloat(`+${rewardWithEvent(quest, activeEvent)}`, 'gain');
      vibrate(15);
      await completeSidequest(code, playerId, quest.id);
    }
  }
  async function handleSubmitPhoto(dataUrl) {
    spawnFloat(`+${rewardWithEvent(photoQuest, activeEvent)}`, 'gain');
    vibrate(15);
    await completeSidequestWithPhoto(code, playerId, name, photoQuest, dataUrl);
  }
  async function handleSwap(questId) {
    const ok = await swapSidequest(code, playerId, questId);
    if (!ok) showToast(`🔄 Cambiar cuesta ${SWAP_COST} ✨ y no te alcanza.`, 3500);
    else vibrate(8);
  }
  async function handlePickWitness(witness) {
    await requestWitness(code, { id: playerId, name }, witness, witnessPick);
    setWitnessPick(null);
    showToast('👀 Enviado. El testigo recibirá el aviso en unos segundos.', 4000);
  }
  async function handleCompleteGolden() {
    spawnFloat(`+${me.goldenQuest.reward}`, 'gold');
    vibrate([15, 40, 15]);
    await completeGolden(code, playerId);
  }
  async function handleCompleteEncargo(enc) {
    spawnFloat(`+${enc.reward}`, 'gain');
    vibrate(15);
    await completeEncargo(code, enc);
  }
  function handleDeclineEncargo(enc) { return declineEncargo(code, enc); }
  function handleSendEncargo(targets, text, reward) {
    return sendEncargo(code, { id: playerId, name, avatar: me.avatar }, targets, text, reward);
  }
  async function handleTramaGuess(allyId, rivalId) {
    await submitTramaGuess(code, playerId, allyId, rivalId);
    showToast('🔒 Sospechas confirmadas. Se revelan al final. 👀', 4500);
    vibrate(12);
  }
  async function handleKick(p) {
    const ok = window.confirm(`¿Sacar a ${p.name} de la partida? Se reasignan aliado/rival de los afectados.`);
    if (!ok) return;
    await kickPlayer(code, p.id);
    showToast(`👋 ${p.name} salió de la partida. Vínculos reasignados.`, 4000);
  }

  if (!me) return <div className="screen center"><p className="muted">Cargando…</p></div>;

  const rank = players.findIndex((p) => p.id === playerId) + 1;
  const canAffordEncargo = (me.prestige || 0) >= ENCARGO_COST;
  const toNextGolden = GOLDEN_THRESHOLD - ((me.completed || 0) % GOLDEN_THRESHOLD);
  const xpFilled = GOLDEN_THRESHOLD - toNextGolden;
  const swapLabel = swapFree ? '🔄 Cambiar (gratis)' : '🔄 Cambiar';
  const swapTitle = swapFree ? 'Gratis con Reparto libre' : `Cuesta ${SWAP_COST} ✨`;
  const completeLabel = photoMode ? '📸 Con foto' : witnessMode ? '👀 Reclamar' : '✅ Completar';

  return (
    <div className="screen">
      <header className="topbar hud">
        <div className="hud-row">
          <div className="me-badge">
            <span className="avatar-frame" style={{ '--pc': me.color }}>
              <span className="avatar">{me.avatar}</span>
            </span>
            <div className="me-info">
              <strong className="me-name">{me.name}</strong>
              <span className="hud-rank">Puesto {rank} de {players.length}</span>
            </div>
          </div>
          <div className="prestige">
            <span className="hud-label">Prestigio</span>
            <strong className="coin-count" key={me.prestige || 0}>{shownPrestige} ✨</strong>
            <div className="float-layer">
              {floats.map((f) => (<span key={f.id} className={`float-num float-${f.kind}`}>{f.text} ✨</span>))}
            </div>
          </div>
        </div>
        {me.goldenQuest ? (
          <div className="xp ready">
            <span className="xp-label">✦ ¡Dorada en juego!</span>
            <div className="xp-track" aria-hidden="true">
              {Array.from({ length: GOLDEN_THRESHOLD }, (_, i) => <span key={i} className="xp-seg on" />)}
            </div>
          </div>
        ) : (
          <div
            className="xp"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={GOLDEN_THRESHOLD}
            aria-valuenow={xpFilled}
            aria-label={`Faltan ${toNextGolden} misiones para la Dorada`}
          >
            <span className="xp-label">Dorada en {toNextGolden}</span>
            <div className="xp-track">
              {Array.from({ length: GOLDEN_THRESHOLD }, (_, i) => (
                <span key={i} className={`xp-seg ${i < xpFilled ? 'on' : ''}`} />
              ))}
            </div>
          </div>
        )}
      </header>

      {activeEvent && <EventBanner event={activeEvent} isHost={isHost} onClear={() => clearEvent(code)} />}
      {showTramaBanner && <TramaBanner onDismiss={dismissBanner} />}

      {encargosForMe.map((enc) => (
        <EncargoCard key={enc.id} encargo={enc} onComplete={handleCompleteEncargo} onDecline={handleDeclineEncargo} />
      ))}

      {visiblePending.map((pend) => (
        <WitnessAlert key={pend.id} pending={pend}
          onConfirm={(p) => confirmWitness(code, p)} onReject={(id) => rejectWitness(code, id)} />
      ))}

      <nav className="tabs">
        <button className={tab === 'quests' ? 'on' : ''} onClick={() => setTab('quests')}>Misiones</button>
        <button className={tab === 'ranking' ? 'on' : ''} onClick={() => setTab('ranking')}>Ranking</button>
        {tramaOn && <button className={`tab-trama ${tab === 'trama' ? 'on' : ''}`} onClick={() => setTab('trama')}>🕯️ La Trama</button>}
        {photoMode && <button className={tab === 'gallery' ? 'on' : ''} onClick={() => setTab('gallery')}>📸 Fotos</button>}
      </nav>

      {tab === 'quests' && (
        <div className="quest-list">
          {me.goldenQuest && (
            <GoldenCard golden={me.goldenQuest} onComplete={handleCompleteGolden}
              onDiscard={() => discardGolden(code, playerId)} />
          )}

          {(me.sidequests || []).map((q, idx) => (
            <QuestCard key={q.id} quest={q} index={idx} activeEvent={activeEvent}
              waiting={pendingQuestIds.includes(q.id)} completeLabel={completeLabel}
              swapLabel={swapLabel} swapTitle={swapTitle}
              stampOnComplete={!photoMode && !witnessMode}
              onComplete={handleComplete} onSwap={handleSwap} />
          ))}

          <button className="btn ghost send-encargo" onClick={() => setEncOpen(true)}
            disabled={!canAffordEncargo} title={canAffordEncargo ? '' : `Necesitás ${ENCARGO_COST} ✨`}>
            📜 Enviar un encargo {canAffordEncargo ? `(${ENCARGO_COST} ✨ c/u)` : `(te faltan ✨)`}
          </button>

          {encargosByMe.length > 0 && (
            <div className="sent-list">
              <p className="muted small">Encargos que enviaste:</p>
              {encargosByMe.map((enc) => (
                <div className="sent-item" key={enc.id}>
                  <span className="sent-text">→ {enc.targetName}: “{enc.text}”</span>
                  <span className="muted small">⏳ +{enc.reward} ✨</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'ranking' && (
        <Ranking players={players} meId={playerId} isHost={isHost} onKick={handleKick} />
      )}

      {tab === 'trama' && tramaOn && (
        <TramaGuess code={code} me={me} others={others} question={room?.tramaQuestion} onSubmit={handleTramaGuess} />
      )}

      {tab === 'gallery' && photoMode && <EvidenceGallery items={evidence} />}

      {witnessPick && (
        <WitnessModal quest={witnessPick} others={others} onPick={handlePickWitness} onClose={() => setWitnessPick(null)} />
      )}
      {photoQuest && (
        <PhotoEvidenceModal quest={photoQuest} onSubmit={handleSubmitPhoto} onClose={() => setPhotoQuest(null)} />
      )}
      {encOpen && (
        <SendEncargoModal others={others} budget={me.prestige || 0} onSend={handleSendEncargo} onClose={() => setEncOpen(false)} />
      )}

      {toast && <Toast text={toast.text} onClick={dismissToast} />}

      {isHost && (
        <footer className="host-footer">
          <div className="row gap host-controls">
            <button className="btn ghost small" onClick={() => setAutoEvents(code, !autoEvents)}>
              ⏱️ Auto-eventos: {autoEvents ? 'ON' : 'OFF'}
            </button>
            {!activeEvent && (
              <button className="btn ghost small" onClick={() => triggerRandomEvent(code)}>⚡ Evento ahora</button>
            )}
          </div>
          <button className="btn danger-ghost" onClick={() => endGame(code)}>🏁 Terminar la noche</button>
        </footer>
      )}
    </div>
  );
}

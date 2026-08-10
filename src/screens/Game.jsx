// ============================================================
//  SIDEQUEST - Game (orquestador de la pantalla de juego)
//  UBICACIÓN EN EL PROYECTO:  src/screens/Game.jsx
// ------------------------------------------------------------
//  Coordina hooks (datos + feedback) y delega el render a
//  componentes de components/game/. Soporta modo a distancia
//  (foto + galería) y encargos a uno o varios destinatarios.
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  completeSidequest,
  completeSidequestWithPhoto,
  swapSidequest,
  requestWitness,
  confirmWitness,
  rejectWitness,
  triggerRandomEvent,
  clearEvent,
  sendEncargo,
  completeEncargo,
  declineEncargo,
  completeGolden,
  discardGolden,
  endGame,
  subscribeEvidence,
} from '../lib/roomService.js';
import { ENCARGO_COST, SWAP_COST, GOLDEN_THRESHOLD } from '../lib/constants.js';
import { rewardWithEvent, isFreeSwap } from '../data/sidequests.js';
import { useCountUp, useOnIncrease, vibrate } from '../hooks/useGameFeel.js';
import { useGameData } from '../hooks/useGameData.js';
import { useToasts } from '../hooks/useToasts.js';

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
import Toast from '../components/game/Toast.jsx';

export default function Game({ session, room }) {
  const { code, playerId, name } = session;

  const { me, players, pendingForMe, pendingByMe, encargosForMe, encargosByMe } = useGameData(code, playerId);
  const { toast, floats, showToast, dismissToast, spawnFloat } = useToasts();

  const [tab, setTab] = useState('quests');       // quests | ranking | gallery
  const [witnessPick, setWitnessPick] = useState(null);
  const [photoQuest, setPhotoQuest] = useState(null);
  const [encOpen, setEncOpen] = useState(false);
  const [evidence, setEvidence] = useState([]);

  const bannerKey = `sq_trama_seen_${code}`;
  const [showTramaBanner, setShowTramaBanner] = useState(false);

  const witnessMode = room?.validationMode === 'witness';
  const photoMode = room?.validationMode === 'photo';
  const tramaOn = room?.tramaEnabled;
  const activeEvent = room?.activeEvent || null;
  const swapFree = isFreeSwap(activeEvent);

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

  useOnIncrease(me?.allyBonus || 0, (delta) => {
    showToast(`🤝 Tu aliado secreto te sumó +${delta} ✨ · ¿Quién habrá sido? 🕵️`);
    spawnFloat(`+${delta}`, 'ally');
    vibrate(10);
  });

  useOnIncrease(encargosForMe.length, () => {
    const last = encargosForMe[encargosForMe.length - 1];
    showToast(`📜 ${last?.emisorName || 'Alguien'} te mandó un encargo · +${last?.reward || 2} ✨`, 6000);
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
    if (photoMode) {
      setPhotoQuest(quest);
    } else if (witnessMode) {
      setWitnessPick(quest);
    } else {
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

  async function handleDeclineEncargo(enc) {
    await declineEncargo(code, enc);
  }

  // Envío de encargo a UNO o VARIOS destinatarios.
  function handleSendEncargo(targets, text, reward) {
    return sendEncargo(code, { id: playerId, name, avatar: me.avatar }, targets, text, reward);
  }

  if (!me) return <div className="screen center"><p className="muted">Cargando…</p></div>;

  const isHost = me.isHost;
  const rank = players.findIndex((p) => p.id === playerId) + 1;
  const canAffordEncargo = (me.prestige || 0) >= ENCARGO_COST;
  const toNextGolden = GOLDEN_THRESHOLD - ((me.completed || 0) % GOLDEN_THRESHOLD);
  const swapLabel = swapFree ? '🔄 Cambiar (gratis)' : '🔄 Cambiar';
  const swapTitle = swapFree ? 'Gratis con Reparto libre' : `Cuesta ${SWAP_COST} ✨`;
  const completeLabel = photoMode ? '📸 Con foto' : witnessMode ? '👀 Reclamar' : '✅ Completar';

  return (
    <div className="screen">
      <header className="topbar">
        <div className="me-badge">
          <span className="avatar">{me.avatar}</span>
          <div>
            <strong>{me.name}</strong>
            <span className="muted small"> · #{rank} de {players.length}</span>
          </div>
        </div>
        <div className="prestige">
          <span className="muted small">Prestigio</span>
          <strong>{shownPrestige} ✨</strong>
          <div className="float-layer">
            {floats.map((f) => (
              <span key={f.id} className={`float-num float-${f.kind}`}>{f.text} ✨</span>
            ))}
          </div>
        </div>
      </header>

      {activeEvent && <EventBanner event={activeEvent} isHost={isHost} onClear={() => clearEvent(code)} />}
      {showTramaBanner && <TramaBanner onDismiss={dismissBanner} />}

      {encargosForMe.map((enc) => (
        <EncargoCard
          key={enc.id}
          encargo={enc}
          onComplete={handleCompleteEncargo}
          onDecline={handleDeclineEncargo}
        />
      ))}

      {pendingForMe.map((pend) => (
        <WitnessAlert
          key={pend.id}
          pending={pend}
          onConfirm={(p) => confirmWitness(code, p)}
          onReject={(id) => rejectWitness(code, id)}
        />
      ))}

      <nav className="tabs">
        <button className={tab === 'quests' ? 'on' : ''} onClick={() => setTab('quests')}>Mis sidequests</button>
        <button className={tab === 'ranking' ? 'on' : ''} onClick={() => setTab('ranking')}>Ranking</button>
        {photoMode && (
          <button className={tab === 'gallery' ? 'on' : ''} onClick={() => setTab('gallery')}>📸 Galería</button>
        )}
      </nav>

      {tab === 'quests' && (
        <div className="quest-list">
          {me.goldenQuest && (
            <GoldenCard
              golden={me.goldenQuest}
              onComplete={handleCompleteGolden}
              onDiscard={() => discardGolden(code, playerId)}
            />
          )}

          {(me.sidequests || []).map((q, idx) => (
            <QuestCard
              key={q.id}
              quest={q}
              index={idx}
              activeEvent={activeEvent}
              waiting={pendingQuestIds.includes(q.id)}
              completeLabel={completeLabel}
              swapLabel={swapLabel}
              swapTitle={swapTitle}
              onComplete={handleComplete}
              onSwap={handleSwap}
            />
          ))}

          {!me.goldenQuest && (
            <p className="golden-hint">
              ✨ Faltan {toNextGolden} misión{toNextGolden === 1 ? '' : 'es'} para desbloquear una Dorada
            </p>
          )}

          <button
            className="btn ghost send-encargo"
            onClick={() => setEncOpen(true)}
            disabled={!canAffordEncargo}
            title={canAffordEncargo ? '' : `Necesitás ${ENCARGO_COST} ✨`}
          >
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

      {tab === 'ranking' && <Ranking players={players} meId={playerId} />}
      {tab === 'gallery' && photoMode && <EvidenceGallery items={evidence} />}

      {witnessPick && (
        <WitnessModal
          quest={witnessPick}
          others={others}
          onPick={handlePickWitness}
          onClose={() => setWitnessPick(null)}
        />
      )}

      {photoQuest && (
        <PhotoEvidenceModal
          quest={photoQuest}
          onSubmit={handleSubmitPhoto}
          onClose={() => setPhotoQuest(null)}
        />
      )}

      {encOpen && (
        <SendEncargoModal
          others={others}
          budget={me.prestige || 0}
          onSend={handleSendEncargo}
          onClose={() => setEncOpen(false)}
        />
      )}

      {toast && <Toast text={toast.text} onClick={dismissToast} />}

      {isHost && (
        <footer className="host-footer">
          {!activeEvent && (
            <button className="btn ghost" onClick={() => triggerRandomEvent(code)}>🌩️ Lanzar evento</button>
          )}
          <button className="btn danger-ghost" onClick={() => endGame(code)}>🏁 Terminar la noche</button>
        </footer>
      )}
    </div>
  );
}

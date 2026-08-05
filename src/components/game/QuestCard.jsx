// ============================================================
//  SIDEQUEST - QuestCard (una sidequest normal)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/QuestCard.jsx
// ============================================================
import { rewardWithEvent } from '../../data/sidequests.js';

export default function QuestCard({
  quest,
  index,
  activeEvent,
  waiting,
  witnessMode,
  swapLabel,
  swapTitle,
  onComplete,
  onSwap,
}) {
  const effective = rewardWithEvent(quest, activeEvent);
  const boosted = effective !== (quest.reward || 1);

  return (
    <div className="card quest" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="quest-head">
        <span className={`tag tag-${quest.tag}`}>
          {quest.tag}{quest.custom ? ' ✍️' : ''}
        </span>
        <span className="reward">
          {boosted && <span className="reward-old">+{quest.reward}</span>}
          +{effective} ✨
        </span>
      </div>
      <p className="quest-text">{quest.text}</p>
      {waiting ? (
        <p className="waiting">⏳ Esperando confirmación…</p>
      ) : (
        <div className="row gap">
          <button className="btn primary" onClick={() => onComplete(quest)}>
            {witnessMode ? '👀 Reclamar' : '✅ Completar'}
          </button>
          <button className="btn ghost small" onClick={() => onSwap(quest.id)} title={swapTitle}>
            {swapLabel}
          </button>
        </div>
      )}
    </div>
  );
}

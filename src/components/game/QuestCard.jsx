// ============================================================
//  SIDEQUEST - QuestCard (cartel de una sidequest en el tablón)
//  UBICACIÓN EN EL PROYECTO:  src/components/game/QuestCard.jsx
// ============================================================
import { rewardWithEvent } from '../../data/sidequests.js';
import { Stamp, useStampThen, useTearThen } from './Stamp.jsx';

export default function QuestCard({
  quest,
  index,
  activeEvent,
  waiting,
  completeLabel = '✅ Completar',
  swapLabel,
  swapTitle,
  stampOnComplete = true,
  onComplete,
  onSwap,
}) {
  const effective = rewardWithEvent(quest, activeEvent);
  const boosted = effective !== (quest.reward || 1);
  const [stamp, runStamp] = useStampThen();
  const [tearing, runTear] = useTearThen();

  function handleComplete() {
    // Con testigo o foto se abre un paso extra: el sello va recién cuando se valida.
    if (stampOnComplete) runStamp('¡CUMPLIDA!', () => onComplete(quest));
    else onComplete(quest);
  }

  const busy = !!stamp || tearing;

  return (
    <div
      className={`card quest notice ${stamp ? 'is-stamped' : ''} ${tearing ? 'is-torn' : ''}`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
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
        <p className="waiting">⏳ Esperando al testigo…</p>
      ) : (
        <div className="row gap">
          <button className="btn primary" onClick={handleComplete} disabled={busy}>
            {completeLabel}
          </button>
          <button
            className="btn ghost small"
            onClick={() => runTear(() => onSwap(quest.id))}
            title={swapTitle}
            disabled={busy}
          >
            {swapLabel}
          </button>
        </div>
      )}
      <Stamp text={stamp} />
    </div>
  );
}

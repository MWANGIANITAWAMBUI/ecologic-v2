// ============================================================
// MatchGame.jsx — Drag-and-drop matching game
// Now receives `pairs` prop (already selected subset) instead of full level
// ============================================================
import { useState, useEffect } from 'react';
import { POINTS_PER_MATCH } from '../data/gameData.js';
import './MatchGame.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MatchGame({ pairs, onComplete }) {
  const [draggingId, setDraggingId] = useState(null);
  const [matched, setMatched] = useState(new Set());
  const [errorZone, setErrorZone] = useState(null);
  const [successId, setSuccessId] = useState(null);
  const [score, setScore] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [shuffledRight, setShuffledRight] = useState([]);
  const [touchDragging, setTouchDragging] = useState(null);

  useEffect(() => {
    setShuffledRight(shuffle(pairs));
    setMatched(new Set());
    setScore(0);
    setWrongAttempts(0);
    setDraggingId(null);
  }, [pairs]);

  useEffect(() => {
    if (matched.size > 0 && matched.size === pairs.length) {
      const timer = setTimeout(() => onComplete(score, wrongAttempts), 700);
      return () => clearTimeout(timer);
    }
  }, [matched, pairs.length, score, wrongAttempts, onComplete]);

  function handleDragStart(e, pairId) {
    setDraggingId(pairId);
    e.dataTransfer.setData('pairId', String(pairId));
    e.dataTransfer.effectAllowed = 'move';
  }
  function handleDragEnd() { setDraggingId(null); }
  function handleDragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }

  function handleDrop(e, targetPairId) {
    e.preventDefault();
    const draggedId = parseInt(e.dataTransfer.getData('pairId'), 10);
    if (matched.has(targetPairId)) return;
    if (draggedId === targetPairId) {
      setMatched(prev => new Set([...prev, draggedId]));
      setScore(prev => prev + POINTS_PER_MATCH);
      setSuccessId(draggedId);
      setTimeout(() => setSuccessId(null), 400);
    } else {
      setWrongAttempts(prev => prev + 1);
      setErrorZone(targetPairId);
      setTimeout(() => setErrorZone(null), 500);
    }
    setDraggingId(null);
  }

  function handleTouchStart(e, pairId) { setTouchDragging(pairId); }
  function handleTouchEnd(e, targetPairId) {
    if (touchDragging === null) return;
    if (matched.has(targetPairId)) { setTouchDragging(null); return; }
    if (touchDragging === targetPairId) {
      setMatched(prev => new Set([...prev, touchDragging]));
      setScore(prev => prev + POINTS_PER_MATCH);
      setSuccessId(touchDragging);
      setTimeout(() => setSuccessId(null), 400);
    } else {
      setWrongAttempts(prev => prev + 1);
      setErrorZone(targetPairId);
      setTimeout(() => setErrorZone(null), 500);
    }
    setTouchDragging(null);
  }

  return (
    <div className="match-game">
      <div className="match-game__score">
        <span className="match-game__score-label">Score</span>
        <span className="match-game__score-value">{score}</span>
        <span className="match-game__progress">{matched.size}/{pairs.length} matched</span>
      </div>

      <div className="match-game__grid">
        <div className="match-game__col match-game__col--left">
          <p className="match-game__col-label">Drag from here</p>
          {pairs.map(pair => {
            const isMatched  = matched.has(pair.id);
            const isDragging = draggingId === pair.id;
            const isSuccess  = successId === pair.id;
            return (
              <div
                key={pair.id}
                className={['match-item','match-item--draggable',
                  isMatched  ? 'match-item--matched'  : '',
                  isDragging ? 'match-item--dragging'  : '',
                  isSuccess  ? 'animate-pop'           : '',
                ].join(' ')}
                draggable={!isMatched}
                onDragStart={e => !isMatched && handleDragStart(e, pair.id)}
                onDragEnd={handleDragEnd}
                onTouchStart={e => !isMatched && handleTouchStart(e, pair.id)}
                aria-label={`Drag ${pair.left.label}`}
                role="button"
                tabIndex={isMatched ? -1 : 0}
              >
                <span className="match-item__emoji" aria-hidden="true">{pair.left.emoji}</span>
                <span className="match-item__label">{pair.left.label}</span>
                {isMatched && <span className="match-item__check" aria-label="matched">✓</span>}
              </div>
            );
          })}
        </div>

        <div className="match-game__col match-game__col--right">
          <p className="match-game__col-label">Drop here</p>
          {shuffledRight.map(pair => {
            const isMatched     = matched.has(pair.id);
            const isError       = errorZone === pair.id;
            const isTouchTarget = touchDragging !== null;
            return (
              <div
                key={pair.id}
                className={['match-item','match-item--dropzone',
                  isMatched   ? 'match-item--matched'               : '',
                  isError     ? 'match-item--error animate-shake'   : '',
                  isTouchTarget && !isMatched ? 'match-item--touch-target' : '',
                ].join(' ')}
                onDragOver={handleDragOver}
                onDrop={e => handleDrop(e, pair.id)}
                onTouchEnd={e => handleTouchEnd(e, pair.id)}
                aria-label={`Drop zone for ${pair.right.label}`}
                role="region"
              >
                <span className="match-item__emoji" aria-hidden="true">{pair.right.emoji}</span>
                <span className="match-item__label">{pair.right.label}</span>
                {isMatched && <span className="match-item__check" aria-label="matched">✓</span>}
              </div>
            );
          })}
        </div>
      </div>

      <p className="match-game__hint">💡 Drag each item on the left to its matching pair on the right</p>
    </div>
  );
}

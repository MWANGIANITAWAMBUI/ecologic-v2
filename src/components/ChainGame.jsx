// ============================================================
// ChainGame.jsx — Food Chain ordering game
// Now receives `chainSet` prop { id, name, chain }
// ============================================================
import { useState, useEffect } from 'react';
import './ChainGame.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ChainGame({ chainSet, onComplete }) {
  const [order, setOrder] = useState([]);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showHints, setShowHints] = useState(false);

  useEffect(() => {
    setOrder(shuffle(chainSet.chain));
    setIsChecked(false);
    setIsCorrect(false);
    setWrongAttempts(0);
  }, [chainSet]);

  function handleDragStart(e, index) {
    setDraggingIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  }
  function handleDragOver(e, index) {
    e.preventDefault();
    setDragOverIndex(index);
  }
  function handleDrop(e, dropIndex) {
    e.preventDefault();
    if (draggingIndex === null || draggingIndex === dropIndex) {
      setDraggingIndex(null); setDragOverIndex(null); return;
    }
    const newOrder = [...order];
    const [dragged] = newOrder.splice(draggingIndex, 1);
    newOrder.splice(dropIndex, 0, dragged);
    setOrder(newOrder);
    setIsChecked(false);
    setDraggingIndex(null); setDragOverIndex(null);
  }
  function handleDragEnd() { setDraggingIndex(null); setDragOverIndex(null); }

  function handleCheck() {
    const correct = order.every((item, i) => item.id === chainSet.chain[i].id);
    setIsChecked(true);
    setIsCorrect(correct);
    if (correct) {
      const score = Math.max(200, 600 - wrongAttempts * 50);
      setTimeout(() => onComplete(score, wrongAttempts), 900);
    } else {
      setWrongAttempts(w => w + 1);
      setTimeout(() => setIsChecked(false), 1200);
    }
  }

  const correctCount = isChecked
    ? order.filter((item, i) => item.id === chainSet.chain[i].id).length
    : 0;

  return (
    <div className="chain-game">
      <div className="chain-game__chain-name">📍 {chainSet.name}</div>

      <div className="chain-game__instruction">
        <p>Arrange the food chain from <strong>bottom to top</strong>.</p>
        <p className="chain-game__sub">Producers (plants) go first, apex predators go last.</p>
      </div>

      <div className="chain-game__axis">
        <span>🌱 Start (Producer)</span>
        <span>🦅 End (Apex)</span>
      </div>

      <div className="chain-game__list">
        {order.map((item, index) => {
          const isDragging = draggingIndex === index;
          const isOver     = dragOverIndex === index;
          const isRight    = isChecked && item.id === chainSet.chain[index].id;
          const isWrong    = isChecked && !isRight;
          return (
            <div
              key={item.id}
              className={['chain-item',
                isDragging ? 'chain-item--dragging' : '',
                isOver && !isDragging ? 'chain-item--over' : '',
                isRight ? 'chain-item--correct' : '',
                isWrong ? 'chain-item--wrong' : '',
              ].join(' ')}
              draggable
              onDragStart={e => handleDragStart(e, index)}
              onDragOver={e => handleDragOver(e, index)}
              onDrop={e => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              aria-label={`${index + 1}. ${item.label}`}
              role="listitem"
            >
              <span className="chain-item__num">{index + 1}</span>
              <span className="chain-item__emoji" aria-hidden="true">{item.emoji}</span>
              <span className="chain-item__label">{item.label}</span>
              <span className="chain-item__drag-handle" aria-hidden="true">⠿</span>
              {isRight && <span className="chain-item__badge chain-item__badge--right" aria-label="correct">✓</span>}
              {isWrong && <span className="chain-item__badge chain-item__badge--wrong" aria-label="wrong">✗</span>}
            </div>
          );
        })}
      </div>

      {isChecked && (
        <div className={`chain-game__feedback ${isCorrect ? 'chain-game__feedback--correct' : 'chain-game__feedback--wrong'}`}>
          {isCorrect
            ? '🎉 Perfect! That is the correct food chain!'
            : `Not quite — ${correctCount} of ${chainSet.chain.length} are in the right spot. Try again!`}
        </div>
      )}

      <button className="chain-game__hint-btn" onClick={() => setShowHints(h => !h)} aria-expanded={showHints}>
        {showHints ? '🔼 Hide hints' : '💡 Show hints'}
      </button>

      {showHints && (
        <div className="chain-game__hints">
          {chainSet.chain.map(item => (
            <div key={item.id} className="chain-hint">
              <span>{item.emoji}</span>
              <span className="chain-hint__text">{item.hint}</span>
            </div>
          ))}
        </div>
      )}

      <button className="btn btn-primary chain-game__check-btn" onClick={handleCheck} disabled={isCorrect}>
        ✅ Check My Answer
      </button>

      {wrongAttempts > 0 && <p className="chain-game__attempts">Attempts: {wrongAttempts}</p>}
    </div>
  );
}

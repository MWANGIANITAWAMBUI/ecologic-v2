// ============================================================
// ResultModal.jsx — Now shows difficulty label
// ============================================================
import { useEffect, useState } from 'react';
import StarRating from './StarRating.jsx';
import './ResultModal.css';

export default function ResultModal({ score, stars, totalPairs, difficulty, onReplay, onGoHome }) {
  const [visibleStars, setVisibleStars] = useState(0);

  useEffect(() => {
    const timers = [];
    for (let i = 1; i <= stars; i++) {
      timers.push(setTimeout(() => setVisibleStars(i), i * 400));
    }
    return () => timers.forEach(clearTimeout);
  }, [stars]);

  const maxScore   = totalPairs * 100;
  const percentage = Math.round((score / maxScore) * 100);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Level Complete">
      <div className="modal animate-slide-up">
        <div className="modal__header">
          <span className="modal__trophy" role="img" aria-label="trophy">🏆</span>
          <h2 className="modal__title">
            {stars === 3 ? 'Perfect!' : stars === 2 ? 'Well Done!' : 'Level Complete!'}
          </h2>
        </div>

        {difficulty && (
          <div className="modal__difficulty">
            {difficulty === 'Easy' ? '🌱' : difficulty === 'Intermediate' ? '🌿' : '🔥'} {difficulty} Mode
          </div>
        )}

        <div className="modal__stars">
          <StarRating filled={visibleStars} total={3} size={36} />
        </div>

        <div className="modal__score-section">
          <div className="modal__score-label">Your Score</div>
          <div className="modal__score-value">{score.toLocaleString()}</div>
          <div className="modal__score-sub">{percentage}% of max ({maxScore.toLocaleString()} pts possible)</div>
        </div>

        <div className="modal__actions">
          <button className="btn btn-primary modal__btn-replay" onClick={onReplay}>🔄 Play Again</button>
          <button className="btn btn-primary modal__btn-home" onClick={onGoHome}>🏠 Home</button>
        </div>

        <p className="modal__message">
          {stars === 3
            ? 'Amazing! You matched everything perfectly!'
            : stars === 2
            ? 'Great job! Try again to earn 3 stars!'
            : 'Good effort! Keep practising to improve your score.'}
        </p>
      </div>
    </div>
  );
}

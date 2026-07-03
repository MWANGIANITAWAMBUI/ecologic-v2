// ============================================================
// LevelCard.jsx — A single level card on the home screen
// Shows level name, stars earned, and play/locked button
// ============================================================
import StarRating from './StarRating.jsx';
import './LevelCard.css';

export default function LevelCard({ level, stars = 0, onPlay }) {
  const colorClass = `level-card--${level.color}`;

  return (
    <div className={`level-card ${colorClass} ${level.locked ? 'level-card--locked' : ''}`}>
      {/* Level badge */}
      <div className="level-card__badge">LEVEL {level.id}</div>

      {/* Icon */}
      <div className="level-card__icon" aria-hidden="true">{level.icon}</div>

      {/* Name & subtitle */}
      <h3 className="level-card__name">{level.name}</h3>
      <p className="level-card__subtitle">{level.subtitle}</p>

      {/* Stars */}
      <div className="level-card__stars">
        <StarRating filled={stars} total={3} size={18} />
      </div>

      {/* Button */}
      {level.locked ? (
        <button className="btn btn-disabled level-card__btn" disabled aria-label="Level locked">
          🔒 Locked
        </button>
      ) : (
        <button
          className="btn btn-primary level-card__btn"
          onClick={() => onPlay(level.id)}
          aria-label={`Play ${level.name}`}
        >
          Play Now!
        </button>
      )}
    </div>
  );
}

// ============================================================
// GameScreen.jsx — In-game screen with difficulty selector
// ============================================================
import { useState, useCallback } from 'react';
import { LEVELS, DIFFICULTY } from '../data/gameData.js';
import { calculateStars }     from '../utils/scoring.js';
import {
  saveLevelScore, saveLevelStars, addToTotalScore, addToDailyProgress,
  updateStreak, addToCollection, addLeaderboardEntry, incrementGamesPlayed,
  markLevelCompleted, markHardCompleted, markPerfectRound, updateBestSingleScore,
  getEarnedAchievements, saveEarnedAchievements, getAchievementStats,
} from '../utils/storage.js';
import { ACHIEVEMENTS } from '../data/gameData.js';
import MatchGame   from '../components/MatchGame.jsx';
import ChainGame   from '../components/ChainGame.jsx';
import ResultModal from '../components/ResultModal.jsx';
import StarRating  from '../components/StarRating.jsx';
import './GameScreen.css';

// Fisher-Yates shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pick N random items from array
function pickRandom(arr, n) {
  return shuffle(arr).slice(0, n);
}

// Check and award new achievements
function checkAchievements() {
  const stats = getAchievementStats();
  const earned = new Set(getEarnedAchievements());
  const newOnes = [];
  ACHIEVEMENTS.forEach(a => {
    if (!earned.has(a.id) && a.check(stats)) {
      earned.add(a.id);
      newOnes.push(a);
    }
  });
  if (newOnes.length) saveEarnedAchievements([...earned]);
  return newOnes;
}

export default function GameScreen({ levelId, onGoHome }) {
  const level = LEVELS[levelId];

  // null = show difficulty picker; 'easy'|'medium'|'hard' = in game
  const [difficulty, setDifficulty] = useState(null);

  // The randomly-selected pairs/chain for this round
  const [activePairs, setActivePairs] = useState(null);

  const [result, setResult] = useState(null);
  const [gameKey, setGameKey] = useState(0);
  const [newAchievements, setNewAchievements] = useState([]);

  function startGame(diff) {
    setDifficulty(diff);
    if (level.type === 'match') {
      const count = DIFFICULTY[diff].pairsCount;
      setActivePairs(pickRandom(level.allPairs, count));
    } else {
      // Chain: pick a random chain set for this difficulty
      const sets = level.chainSets[diff];
      const chosen = sets[Math.floor(Math.random() * sets.length)];
      setActivePairs(chosen); // { id, name, chain }
    }
    setResult(null);
    setGameKey(k => k + 1);
  }

  const handleComplete = useCallback((score, wrongAttempts) => {
    const pairCount = level.type === 'match' ? activePairs.length : activePairs.chain.length;
    const stars = calculateStars(score, pairCount);

    // Persist
    saveLevelScore(levelId, score);
    saveLevelStars(levelId, stars);
    addToTotalScore(score);
    addToDailyProgress(score);
    updateStreak();
    incrementGamesPlayed();
    markLevelCompleted(levelId);
    updateBestSingleScore(score);
    addLeaderboardEntry(levelId, level.name, score, stars, DIFFICULTY[difficulty].label);

    if (difficulty === 'hard') markHardCompleted();
    if (wrongAttempts === 0) markPerfectRound();

    // Collection: record which items were seen
    if (level.type === 'match') {
      addToCollection(levelId, activePairs.map(p => p.id));
    } else {
      addToCollection(levelId, activePairs.chain.map(c => c.id));
    }

    const earned = checkAchievements();
    setNewAchievements(earned);
    setResult({ score, stars });
  }, [levelId, level, activePairs, difficulty]);

  function handleReplay() {
    setResult(null);
    setNewAchievements([]);
    startGame(difficulty); // re-randomize
  }

  if (!level) {
    return (
      <div className="game-screen game-screen--error">
        <p>Level not found.</p>
        <button className="btn btn-primary" onClick={onGoHome}>Go Home</button>
      </div>
    );
  }

  // ── Difficulty picker ──────────────────────────────────
  if (!difficulty) {
    return (
      <div className="game-screen">
        <header className="game-screen__header">
          <button className="game-screen__back" onClick={onGoHome} aria-label="Back to home">← Home</button>
          <div className="game-screen__logo">
            <span className="game-screen__logo-eco">Eco</span>
            <span className="game-screen__logo-logic">Logic</span>
          </div>
          <div className="game-screen__level-badge">Level {level.id}</div>
        </header>

        <main className="game-screen__body diff-picker">
          <div className="diff-picker__icon">{level.icon}</div>
          <h2 className="diff-picker__title">{level.name}</h2>
          <p className="diff-picker__sub">{level.subtitle}</p>
          <p className="diff-picker__choose">Choose your difficulty:</p>
          <div className="diff-picker__options">
            {Object.entries(DIFFICULTY).map(([key, d]) => (
              <button
                key={key}
                className={`diff-btn diff-btn--${key}`}
                onClick={() => startGame(key)}
                style={{ '--diff-color': d.color }}
              >
                <span className="diff-btn__emoji">{d.emoji}</span>
                <span className="diff-btn__label">{d.label}</span>
                <span className="diff-btn__pairs">
                  {level.type === 'match'
                    ? `${d.pairsCount} pairs`
                    : key === 'easy' ? '4 items' : key === 'medium' ? '5 items' : '6 items'}
                </span>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const totalPairs = level.type === 'match' ? activePairs.length : activePairs.chain.length;

  return (
    <div className="game-screen">
      <header className="game-screen__header">
        <button className="game-screen__back" onClick={onGoHome} aria-label="Back">← Home</button>
        <div className="game-screen__logo">
          <span className="game-screen__logo-eco">Eco</span>
          <span className="game-screen__logo-logic">Logic</span>
        </div>
        <div className="game-screen__level-badge">Level {level.id}</div>
      </header>

      <div className="game-screen__tabs">
        <div className="game-screen__tab game-screen__tab--active-left">
          {level.id === 1 ? '🐾 Animal → Food' : level.id === 2 ? '🌿 Plant → Region' : '🔗 Food Chain'}
        </div>
        <div className="game-screen__diff-badge" style={{ background: DIFFICULTY[difficulty].color }}>
          {DIFFICULTY[difficulty].emoji} {DIFFICULTY[difficulty].label}
        </div>
        <div className="game-screen__stars-bar">
          <StarRating filled={0} total={3} size={16} />
        </div>
      </div>

      <main className="game-screen__body">
        {level.type === 'match' && (
          <MatchGame key={gameKey} pairs={activePairs} onComplete={handleComplete} />
        )}
        {level.type === 'chain' && (
          <ChainGame key={gameKey} chainSet={activePairs} onComplete={handleComplete} />
        )}
      </main>

      {result && (
        <>
          {newAchievements.length > 0 && (
            <div className="achievement-toast">
              {newAchievements.map(a => (
                <div key={a.id} className="achievement-toast__item">
                  <span>{a.emoji}</span>
                  <div>
                    <div className="achievement-toast__name">Achievement Unlocked!</div>
                    <div className="achievement-toast__title">{a.name}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <ResultModal
            score={result.score}
            stars={result.stars}
            totalPairs={totalPairs}
            difficulty={DIFFICULTY[difficulty].label}
            onReplay={handleReplay}
            onGoHome={onGoHome}
          />
        </>
      )}
    </div>
  );
}

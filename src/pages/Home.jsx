// ============================================================
// Home.jsx — Main home screen with working NavBar navigation
// ============================================================
import { useState, useEffect } from 'react';
import { LEVELS, DAILY_CHALLENGE } from '../data/gameData.js';
import {
  getLevelStars, getLevelScore, getTotalScore,
  getStreak, getDailyProgress, getPlayerName,
} from '../utils/storage.js';
import LevelCard from '../components/LevelCard.jsx';
import NavBar    from '../components/NavBar.jsx';
import './Home.css';

export default function Home({ onPlayLevel, onNavigate }) {
  const [totalScore, setTotalScore]       = useState(0);
  const [streak, setStreak]               = useState({ count: 0 });
  const [dailyProgress, setDailyProgress] = useState({ score: 0 });
  const [levelStars, setLevelStars]       = useState({});
  const [playerName, setPlayerName]       = useState('Eco Explorer');

  useEffect(() => {
    setTotalScore(getTotalScore());
    setStreak(getStreak());
    setDailyProgress(getDailyProgress());
    setPlayerName(getPlayerName());
    setLevelStars({ 1: getLevelStars(1), 2: getLevelStars(2), 3: getLevelStars(3) });
  }, []);

  const levelsWithLock = Object.values(LEVELS).map(level => {
    if (level.id === 3) {
      const canUnlock = getLevelStars(1) >= 1 && getLevelStars(2) >= 1;
      return { ...level, locked: !canUnlock };
    }
    return level;
  });

  const dailyPercent = Math.min(100, Math.round((dailyProgress.score / DAILY_CHALLENGE.targetScore) * 100));
  const bestScore    = Math.max(getLevelScore(1), getLevelScore(2), getLevelScore(3));
  const leaves       = Math.floor(totalScore / 100);

  return (
    <div className="home">

      {/* ── Header ─────────────────────────────── */}
      <header className="home__header">
        <div className="home__player">
          <div className="home__avatar" aria-label="Player avatar">🧒</div>
          <div>
            <div className="home__player-name">{playerName}</div>
            <div className="home__xp-bar-wrap">
              <div className="home__xp-bar">
                <div className="home__xp-fill" style={{ width: `${Math.min(100, (totalScore % 1000) / 10)}%` }} />
              </div>
              <span className="home__xp-label">{totalScore % 1000} / 1000 XP</span>
            </div>
          </div>
        </div>

        <div className="home__logo">
          <span className="home__logo-eco">Eco</span>
          <span className="home__logo-logic">Logic</span>
          <div className="home__logo-tagline">Think. Sort. Thrive!</div>
        </div>

        <div className="home__counters">
          <div className="home__counter">
            <span aria-hidden="true">⭐</span>
            <span>{totalScore.toLocaleString()}</span>
          </div>
          <div className="home__counter home__counter--leaf">
            <span aria-hidden="true">🍃</span>
            <span>{leaves}</span>
          </div>
        </div>
      </header>

      {/* ── Choose Challenge ───────────────────── */}
      <section className="home__section" aria-label="Choose your challenge">
        <h2 className="home__section-title">Choose Your Challenge!</h2>
        <div className="home__levels">
          {levelsWithLock.map(level => (
            <LevelCard
              key={level.id}
              level={level}
              stars={levelStars[level.id] || 0}
              onPlay={onPlayLevel}
            />
          ))}
        </div>
      </section>

      {/* ── Bottom Panels ─────────────────────── */}
      <section className="home__panels" aria-label="Progress panels">

        <div className="panel home__panel home__panel--daily">
          <div className="home__panel-header">
            <span aria-hidden="true">📅</span>
            <span className="home__panel-title">Daily Challenge</span>
          </div>
          <div className="home__daily-fox" aria-hidden="true">🦊</div>
          <p className="home__daily-goal">Score {DAILY_CHALLENGE.targetScore.toLocaleString()} points today!</p>
          <div className="home__daily-bar-wrap">
            <div className="home__daily-bar">
              <div
                className="home__daily-fill"
                style={{ width: `${dailyPercent}%` }}
                role="progressbar"
                aria-valuenow={dailyProgress.score}
                aria-valuemax={DAILY_CHALLENGE.targetScore}
              />
            </div>
            <span className="home__daily-label">{dailyProgress.score} / {DAILY_CHALLENGE.targetScore} ✨</span>
          </div>
          {dailyPercent >= 100 && (
            <div className="home__daily-complete">🎉 Daily challenge complete!</div>
          )}
          <div className="home__daily-reward">Reward <span aria-hidden="true">⭐</span> +{DAILY_CHALLENGE.reward}</div>
        </div>

        <div className="panel home__panel home__panel--stats">
          <div className="home__panel-header">
            <span className="home__panel-title">Your Stats</span>
          </div>
          <div className="home__stat">
            <span aria-hidden="true">🏆</span>
            <div>
              <div className="home__stat-label">Best Score</div>
              <div className="home__stat-value">{bestScore.toLocaleString()}</div>
            </div>
          </div>
          <div className="home__stat">
            <span aria-hidden="true">🔥</span>
            <div>
              <div className="home__stat-label">Longest Streak</div>
              <div className="home__stat-value">{streak.count} Days</div>
            </div>
          </div>
          <div className="home__stat">
            <span aria-hidden="true">🧠</span>
            <div>
              <div className="home__stat-label">Brain Boost</div>
              <div className="home__stat-value home__stat-value--green">+{Math.min(50, streak.count * 2)}% Focus!</div>
            </div>
          </div>
        </div>

        <div className="panel home__panel home__panel--streak">
          <div className="home__streak-header">
            <span className="home__panel-title" style={{ color: '#f4c542' }}>
              Streak: {streak.count} Days!
            </span>
          </div>
          <div className="home__streak-brain" aria-hidden="true">🧠</div>
          <p className="home__streak-msg">
            {streak.count >= 7
              ? "You're on fire! Keep it going! 🔥"
              : streak.count >= 3
              ? "You're getting smarter every day!"
              : "Play every day to build your streak!"}
          </p>
          <div className="home__streak-turtle" aria-hidden="true">🐢</div>
        </div>
      </section>

      <NavBar active="home" onNavigate={onNavigate} />
    </div>
  );
}

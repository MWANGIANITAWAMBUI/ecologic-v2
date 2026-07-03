import { useState, useEffect } from 'react';
import { getEarnedAchievements, getAchievementStats } from '../utils/storage.js';
import { ACHIEVEMENTS } from '../data/gameData.js';
import NavBar from '../components/NavBar.jsx';
import './Achievements.css';

export default function Achievements({ onNavigate }) {
  const [earned, setEarned]   = useState(new Set());
  const [stats, setStats]     = useState({});

  useEffect(() => {
    setEarned(new Set(getEarnedAchievements()));
    setStats(getAchievementStats());
  }, []);

  const earnedCount = ACHIEVEMENTS.filter(a => earned.has(a.id)).length;

  return (
    <div className="ach-page">
      <header className="ach-header">
        <h1 className="ach-title">⭐ Achievements</h1>
        <p className="ach-sub">{earnedCount} / {ACHIEVEMENTS.length} unlocked</p>
        <div className="ach-progress">
          <div className="ach-progress-bar">
            <div className="ach-progress-fill" style={{ width: `${(earnedCount / ACHIEVEMENTS.length) * 100}%` }} />
          </div>
        </div>
      </header>

      <div className="ach-list">
        {ACHIEVEMENTS.map(a => {
          const isEarned = earned.has(a.id);
          return (
            <div key={a.id} className={`ach-card ${isEarned ? 'ach-card--earned' : ''}`}>
              <div className="ach-card__emoji">{isEarned ? a.emoji : '🔒'}</div>
              <div className="ach-card__info">
                <div className="ach-card__name">{isEarned ? a.name : '???'}</div>
                <div className="ach-card__desc">{isEarned ? a.description : 'Keep playing to unlock!'}</div>
              </div>
              {isEarned && <div className="ach-card__check">✓</div>}
            </div>
          );
        })}
      </div>

      <NavBar active="achievements" onNavigate={onNavigate} />
    </div>
  );
}

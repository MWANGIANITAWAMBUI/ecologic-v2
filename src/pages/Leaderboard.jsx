import { useState, useEffect } from 'react';
import { getLeaderboard } from '../utils/storage.js';
import NavBar from '../components/NavBar.jsx';
import './Leaderboard.css';

const LEVEL_COLORS = { 1: '#1a4a7a', 2: '#1a5a2a', 3: '#3a1a6a' };
const LEVEL_ICONS  = { 1: '🐰', 2: '🌻', 3: '🦅' };

export default function Leaderboard({ onNavigate }) {
  const [entries, setEntries] = useState([]);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    const board = getLeaderboard();
    setEntries(board);
  }, []);

  const filtered = filter === 'all'
    ? entries
    : entries.filter(e => String(e.levelId) === filter);

  return (
    <div className="lb-page">
      <header className="lb-header">
        <h1 className="lb-title">🏆 Leaderboard</h1>
        <p className="lb-sub">Your personal best scores</p>
      </header>

      <div className="lb-filters">
        {['all', '1', '2', '3'].map(f => (
          <button
            key={f}
            className={`lb-filter-btn ${filter === f ? 'lb-filter-btn--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '🌍 All' : `${LEVEL_ICONS[Number(f)]} L${f}`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="lb-empty">
          <div className="lb-empty__icon">🌱</div>
          <p className="lb-empty__msg">No scores yet! Play a level to get on the board.</p>
        </div>
      ) : (
        <div className="lb-list">
          {filtered.map((entry, i) => (
            <div key={i} className="lb-entry" style={{ borderLeftColor: LEVEL_COLORS[entry.levelId] }}>
              <div className="lb-entry__rank">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
              </div>
              <div className="lb-entry__info">
                <div className="lb-entry__level">
                  {LEVEL_ICONS[entry.levelId]} {entry.levelName}
                  <span className="lb-entry__diff">{entry.difficulty}</span>
                </div>
                <div className="lb-entry__date">{entry.date}</div>
              </div>
              <div className="lb-entry__right">
                <div className="lb-entry__score">{entry.score.toLocaleString()}</div>
                <div className="lb-entry__stars">{'⭐'.repeat(entry.stars)}{'☆'.repeat(3 - entry.stars)}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <NavBar active="leaderboard" onNavigate={onNavigate} />
    </div>
  );
}

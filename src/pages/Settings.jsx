import { useState, useEffect } from 'react';
import { getPlayerName, savePlayerName, resetAllData, getTotalScore, getGamesPlayed, getLevelsCompleted } from '../utils/storage.js';
import NavBar from '../components/NavBar.jsx';
import './Settings.css';

export default function Settings({ onNavigate }) {
  const [name, setName]           = useState('');
  const [saved, setSaved]         = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    setName(getPlayerName());
  }, []);

  function handleSaveName() {
    savePlayerName(name);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleReset() {
    if (!confirmReset) { setConfirmReset(true); return; }
    resetAllData();
    setResetDone(true);
    setConfirmReset(false);
    setName('Eco Explorer');
    setTimeout(() => setResetDone(false), 3000);
  }

  const totalScore   = getTotalScore();
  const gamesPlayed  = getGamesPlayed();
  const levelsCompleted = getLevelsCompleted().length;

  return (
    <div className="settings-page">
      <header className="settings-header">
        <h1 className="settings-title">⚙️ Settings</h1>
        <p className="settings-sub">Manage your EcoLogic profile</p>
      </header>

      <div className="settings-sections">

        {/* Profile */}
        <section className="settings-card">
          <h2 className="settings-card__title">👤 Player Profile</h2>
          <div className="settings-field">
            <label className="settings-label">Your Name</label>
            <div className="settings-input-row">
              <input
                className="settings-input"
                value={name}
                onChange={e => setName(e.target.value)}
                maxLength={20}
                placeholder="Eco Explorer"
              />
              <button className="settings-btn settings-btn--green" onClick={handleSaveName}>
                {saved ? '✓ Saved!' : 'Save'}
              </button>
            </div>
          </div>
        </section>

        {/* Stats summary */}
        <section className="settings-card">
          <h2 className="settings-card__title">📊 Your Progress</h2>
          <div className="settings-stats">
            <div className="settings-stat">
              <span className="settings-stat__emoji">⭐</span>
              <div>
                <div className="settings-stat__value">{totalScore.toLocaleString()}</div>
                <div className="settings-stat__label">Total Score</div>
              </div>
            </div>
            <div className="settings-stat">
              <span className="settings-stat__emoji">🎮</span>
              <div>
                <div className="settings-stat__value">{gamesPlayed}</div>
                <div className="settings-stat__label">Games Played</div>
              </div>
            </div>
            <div className="settings-stat">
              <span className="settings-stat__emoji">🌍</span>
              <div>
                <div className="settings-stat__value">{levelsCompleted}/3</div>
                <div className="settings-stat__label">Levels Done</div>
              </div>
            </div>
          </div>
        </section>

        {/* How to play */}
        <section className="settings-card">
          <h2 className="settings-card__title">📖 How to Play</h2>
          <div className="settings-howto">
            <div className="settings-howto__item">
              <span>🐰</span>
              <p><strong>Animal Feed (Level 1)</strong> — Drag each animal to its correct food.</p>
            </div>
            <div className="settings-howto__item">
              <span>🌻</span>
              <p><strong>Plant & Place (Level 2)</strong> — Match each plant to its natural region.</p>
            </div>
            <div className="settings-howto__item">
              <span>🦅</span>
              <p><strong>Food Chain (Level 3)</strong> — Sort creatures from producer to apex predator.</p>
            </div>
            <div className="settings-howto__item">
              <span>🌱</span>
              <p><strong>Easy</strong> = fewer pairs, <strong>🌿 Intermediate</strong> = more pairs, <strong>🔥 Hard</strong> = maximum pairs!</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="settings-card">
          <h2 className="settings-card__title">🌍 About EcoLogic</h2>
          <p className="settings-about">
            EcoLogic is an educational nature game designed to help you learn about animals, plants,
            and ecosystems in a fun, interactive way. Think. Sort. Thrive!
          </p>
          <div className="settings-version">Version 2.0.0</div>
        </section>

        {/* Danger zone */}
        <section className="settings-card settings-card--danger">
          <h2 className="settings-card__title">⚠️ Reset Data</h2>
          <p className="settings-danger-text">
            This will permanently delete all your scores, stars, achievements, and collection. This cannot be undone.
          </p>
          {resetDone && (
            <div className="settings-reset-done">✓ All data has been reset.</div>
          )}
          <button
            className={`settings-btn ${confirmReset ? 'settings-btn--confirm' : 'settings-btn--danger'}`}
            onClick={handleReset}
          >
            {confirmReset ? '⚠️ Tap again to confirm reset' : '🗑️ Reset All Data'}
          </button>
          {confirmReset && (
            <button className="settings-btn settings-btn--cancel" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          )}
        </section>
      </div>

      <NavBar active="settings" onNavigate={onNavigate} />
    </div>
  );
}

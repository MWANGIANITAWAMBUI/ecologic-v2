import { useState, useEffect } from 'react';
import { getCollection } from '../utils/storage.js';
import { LEVELS } from '../data/gameData.js';
import NavBar from '../components/NavBar.jsx';
import './Collection.css';

export default function Collection({ onNavigate }) {
  const [discovered, setDiscovered] = useState(new Set());

  useEffect(() => {
    setDiscovered(new Set(getCollection()));
  }, []);

  // Build a flat list of all collectible items
  const allItems = [];
  Object.values(LEVELS).forEach(level => {
    if (level.type === 'match') {
      level.allPairs.forEach(pair => {
        allItems.push({
          key: `${level.id}:${pair.id}`,
          levelId: level.id,
          levelName: level.name,
          emoji: pair.left.emoji,
          label: pair.left.label,
          color: level.color,
        });
        // Right side items too
        allItems.push({
          key: `${level.id}:r${pair.id}`,
          levelId: level.id,
          levelName: level.name,
          emoji: pair.right.emoji,
          label: pair.right.label,
          color: level.color,
        });
      });
    } else {
      // Chain items — use the easy chains as reference
      const allChainItems = new Map();
      Object.values(level.chainSets).flat().forEach(set => {
        set.chain.forEach(item => allChainItems.set(item.label, { ...item, levelId: level.id }));
      });
      allChainItems.forEach((item) => {
        allItems.push({
          key: `${level.id}:${item.id}`,
          levelId: level.id,
          levelName: level.name,
          emoji: item.emoji,
          label: item.label,
          color: level.color,
        });
      });
    }
  });

  const discoveredCount = allItems.filter(item => discovered.has(item.key)).length;

  const LEVEL_LABELS = { blue: 'Animal Feed', green: 'Plant & Place', purple: 'Food Chain' };
  const byColor = {};
  allItems.forEach(item => {
    if (!byColor[item.color]) byColor[item.color] = [];
    byColor[item.color].push(item);
  });

  return (
    <div className="col-page">
      <header className="col-header">
        <h1 className="col-title">📖 Collection</h1>
        <p className="col-sub">Discover species by playing levels</p>
        <div className="col-progress">
          <div className="col-progress-bar">
            <div className="col-progress-fill" style={{ width: `${(discoveredCount / allItems.length) * 100}%` }} />
          </div>
          <span className="col-progress-label">{discoveredCount} / {allItems.length} discovered</span>
        </div>
      </header>

      <div className="col-sections">
        {Object.entries(byColor).map(([color, items]) => (
          <section key={color} className="col-section">
            <h2 className="col-section-title">{LEVEL_LABELS[color] || color}</h2>
            <div className="col-grid">
              {items.map(item => {
                const found = discovered.has(item.key);
                return (
                  <div key={item.key} className={`col-card ${found ? 'col-card--found' : 'col-card--hidden'}`}>
                    <span className="col-card__emoji">{found ? item.emoji : '❓'}</span>
                    <span className="col-card__label">{found ? item.label : '???'}</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <NavBar active="collection" onNavigate={onNavigate} />
    </div>
  );
}

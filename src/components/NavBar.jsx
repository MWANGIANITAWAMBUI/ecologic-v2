// ============================================================
// NavBar.jsx — Bottom navigation bar
// ============================================================
import './NavBar.css';

const NAV_ITEMS = [
  { id: 'home',         emoji: '🏠', label: 'Home' },
  { id: 'leaderboard', emoji: '🏆', label: 'Leaderboard' },
  { id: 'collection',  emoji: '📖', label: 'Collection' },
  { id: 'achievements',emoji: '⭐', label: 'Achievements' },
  { id: 'settings',    emoji: '⚙️', label: 'Settings' },
];

export default function NavBar({ active = 'home', onNavigate }) {
  return (
    <nav className="navbar">
      {NAV_ITEMS.map(item => (
        <button
          key={item.id}
          className={`navbar__item ${active === item.id ? 'navbar__item--active' : ''}`}
          onClick={() => onNavigate?.(item.id)}
          aria-label={item.label}
          aria-current={active === item.id ? 'page' : undefined}
        >
          <span className="navbar__emoji" role="img" aria-hidden="true">{item.emoji}</span>
          <span className="navbar__label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

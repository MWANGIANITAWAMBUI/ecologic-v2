// ============================================================
// App.jsx — Root component with full navigation
// Pages: home | game | leaderboard | collection | achievements | settings
// ============================================================
import { useState } from 'react';
import Home         from './pages/Home.jsx';
import GameScreen   from './pages/GameScreen.jsx';
import Leaderboard  from './pages/Leaderboard.jsx';
import Collection   from './pages/Collection.jsx';
import Achievements from './pages/Achievements.jsx';
import Settings     from './pages/Settings.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState(null);

  function goToGame(levelId) {
    setSelectedLevel(levelId);
    setCurrentPage('game');
  }

  function navigate(pageId) {
    setCurrentPage(pageId);
  }

  function goHome() {
    setCurrentPage('home');
    setSelectedLevel(null);
  }

  return (
    <>
      {currentPage === 'home'         && <Home onPlayLevel={goToGame} onNavigate={navigate} />}
      {currentPage === 'game'         && <GameScreen levelId={selectedLevel} onGoHome={goHome} />}
      {currentPage === 'leaderboard'  && <Leaderboard onNavigate={navigate} />}
      {currentPage === 'collection'   && <Collection onNavigate={navigate} />}
      {currentPage === 'achievements' && <Achievements onNavigate={navigate} />}
      {currentPage === 'settings'     && <Settings onNavigate={navigate} />}
    </>
  );
}

export default App;

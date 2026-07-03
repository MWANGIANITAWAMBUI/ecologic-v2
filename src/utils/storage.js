// ============================================================
// storage.js — All localStorage interactions
// ============================================================

const KEYS = {
  scores:       'ecologic_level_scores',
  stars:        'ecologic_level_stars',
  streak:       'ecologic_streak',
  totalScore:   'ecologic_total_score',
  dailyProgress:'ecologic_daily',
  collection:   'ecologic_collection',
  achievements: 'ecologic_achievements',
  leaderboard:  'ecologic_leaderboard',
  playerName:   'ecologic_player_name',
  gamesPlayed:  'ecologic_games_played',
  levelsCompleted: 'ecologic_levels_completed',
  hardCompleted:'ecologic_hard_completed',
  perfectRound: 'ecologic_perfect_round',
  bestSingle:   'ecologic_best_single',
};

// ── Scores ────────────────────────────────────────────────
export function saveLevelScore(levelId, score) {
  const current = getLevelScores();
  if (!current[levelId] || score > current[levelId]) {
    current[levelId] = score;
    localStorage.setItem(KEYS.scores, JSON.stringify(current));
  }
}
export function getLevelScores() {
  try { return JSON.parse(localStorage.getItem(KEYS.scores)) || {}; } catch { return {}; }
}
export function getLevelScore(levelId) { return getLevelScores()[levelId] || 0; }

// ── Stars ────────────────────────────────────────────────
export function saveLevelStars(levelId, stars) {
  const current = getLevelStarsAll();
  if (!current[levelId] || stars > current[levelId]) {
    current[levelId] = stars;
    localStorage.setItem(KEYS.stars, JSON.stringify(current));
  }
}
export function getLevelStarsAll() {
  try { return JSON.parse(localStorage.getItem(KEYS.stars)) || {}; } catch { return {}; }
}
export function getLevelStars(levelId) { return getLevelStarsAll()[levelId] || 0; }

// ── Total Score ──────────────────────────────────────────
export function addToTotalScore(points) {
  const current = getTotalScore();
  localStorage.setItem(KEYS.totalScore, String(current + points));
}
export function getTotalScore() {
  return parseInt(localStorage.getItem(KEYS.totalScore) || '0', 10);
}

// ── Best Single Score ────────────────────────────────────
export function updateBestSingleScore(score) {
  const current = getBestSingleScore();
  if (score > current) localStorage.setItem(KEYS.bestSingle, String(score));
}
export function getBestSingleScore() {
  return parseInt(localStorage.getItem(KEYS.bestSingle) || '0', 10);
}

// ── Games Played ─────────────────────────────────────────
export function incrementGamesPlayed() {
  const n = getGamesPlayed() + 1;
  localStorage.setItem(KEYS.gamesPlayed, String(n));
  return n;
}
export function getGamesPlayed() {
  return parseInt(localStorage.getItem(KEYS.gamesPlayed) || '0', 10);
}

// ── Levels Completed ─────────────────────────────────────
export function markLevelCompleted(levelId) {
  const set = getLevelsCompleted();
  if (!set.includes(levelId)) {
    set.push(levelId);
    localStorage.setItem(KEYS.levelsCompleted, JSON.stringify(set));
  }
}
export function getLevelsCompleted() {
  try { return JSON.parse(localStorage.getItem(KEYS.levelsCompleted)) || []; } catch { return []; }
}

// ── Hard Mode Completed ───────────────────────────────────
export function markHardCompleted() {
  localStorage.setItem(KEYS.hardCompleted, '1');
}
export function getHardCompleted() {
  return localStorage.getItem(KEYS.hardCompleted) === '1';
}

// ── Perfect Round ─────────────────────────────────────────
export function markPerfectRound() {
  localStorage.setItem(KEYS.perfectRound, '1');
}
export function getPerfectRound() {
  return localStorage.getItem(KEYS.perfectRound) === '1';
}

// ── Daily Streak ─────────────────────────────────────────
export function getStreak() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.streak)) || { count: 0, lastPlayedDate: null };
  } catch { return { count: 0, lastPlayedDate: null }; }
}
export function updateStreak() {
  const streak = getStreak();
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  if (streak.lastPlayedDate === today) return streak;
  if (streak.lastPlayedDate === yesterday) {
    const updated = { count: streak.count + 1, lastPlayedDate: today };
    localStorage.setItem(KEYS.streak, JSON.stringify(updated));
    return updated;
  }
  const updated = { count: 1, lastPlayedDate: today };
  localStorage.setItem(KEYS.streak, JSON.stringify(updated));
  return updated;
}

// ── Daily Challenge ──────────────────────────────────────
export function getDailyProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(KEYS.dailyProgress));
    const today = new Date().toDateString();
    if (!data || data.date !== today) return { date: today, score: 0 };
    return data;
  } catch { return { date: new Date().toDateString(), score: 0 }; }
}
export function addToDailyProgress(points) {
  const current = getDailyProgress();
  const updated = { ...current, score: current.score + points };
  localStorage.setItem(KEYS.dailyProgress, JSON.stringify(updated));
  return updated;
}

// ── Collection ───────────────────────────────────────────
// Tracks which item IDs (as "levelId:itemId") the player has matched
export function getCollection() {
  try { return JSON.parse(localStorage.getItem(KEYS.collection)) || []; } catch { return []; }
}
export function addToCollection(levelId, itemIds) {
  const col = new Set(getCollection());
  itemIds.forEach(id => col.add(`${levelId}:${id}`));
  localStorage.setItem(KEYS.collection, JSON.stringify([...col]));
}

// ── Achievements ─────────────────────────────────────────
export function getEarnedAchievements() {
  try { return JSON.parse(localStorage.getItem(KEYS.achievements)) || []; } catch { return []; }
}
export function saveEarnedAchievements(ids) {
  localStorage.setItem(KEYS.achievements, JSON.stringify(ids));
}

// ── Leaderboard ──────────────────────────────────────────
export function getLeaderboard() {
  try { return JSON.parse(localStorage.getItem(KEYS.leaderboard)) || []; } catch { return []; }
}
export function addLeaderboardEntry(levelId, levelName, score, stars, difficulty) {
  const board = getLeaderboard();
  board.push({
    levelId, levelName, score, stars, difficulty,
    date: new Date().toLocaleDateString(),
  });
  // Keep only the top 20 entries sorted by score
  board.sort((a, b) => b.score - a.score);
  const trimmed = board.slice(0, 20);
  localStorage.setItem(KEYS.leaderboard, JSON.stringify(trimmed));
}

// ── Player Name ───────────────────────────────────────────
export function getPlayerName() {
  return localStorage.getItem(KEYS.playerName) || 'Eco Explorer';
}
export function savePlayerName(name) {
  localStorage.setItem(KEYS.playerName, name.trim() || 'Eco Explorer');
}

// ── Reset ─────────────────────────────────────────────────
export function resetAllData() {
  Object.values(KEYS).forEach(key => localStorage.removeItem(key));
}

// ── Achievement stats helper ──────────────────────────────
// Gathers all stats needed to evaluate achievement checks
export function getAchievementStats() {
  return {
    totalGamesPlayed: getGamesPlayed(),
    levelStars: getLevelStarsAll(),
    levelsCompleted: getLevelsCompleted(),
    streakCount: getStreak().count,
    totalScore: getTotalScore(),
    bestSingleScore: getBestSingleScore(),
    hardModeCompleted: getHardCompleted(),
    collectionSize: getCollection().length,
    perfectRound: getPerfectRound(),
  };
}

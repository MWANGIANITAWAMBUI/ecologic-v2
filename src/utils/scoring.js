// ============================================================
// scoring.js — Score and star calculation logic
// ============================================================

import { POINTS_PER_MATCH, STAR_THRESHOLDS } from '../data/gameData.js';

/**
 * Calculate how many stars (1–3) a player earned.
 * Based on percentage of the maximum possible score.
 *
 * @param {number} score - Points earned this session
 * @param {number} totalPairs - Total number of pairs in the level
 * @returns {number} 0–3 stars
 */
export function calculateStars(score, totalPairs) {
  const maxScore = totalPairs * POINTS_PER_MATCH;
  const ratio = score / maxScore;

  if (ratio >= STAR_THRESHOLDS[2]) return 3;
  if (ratio >= STAR_THRESHOLDS[1]) return 2;
  if (ratio >= STAR_THRESHOLDS[0]) return 1;
  return 0;
}

/**
 * Calculate score with a time bonus.
 * Faster completion = more points per correct match.
 *
 * @param {number} correctMatches - Number of correct matches made
 * @param {number} wrongAttempts - Number of wrong attempts made
 * @returns {number} Final score
 */
export function calculateScore(correctMatches, wrongAttempts) {
  const base = correctMatches * POINTS_PER_MATCH;
  // Deduct 20 points per wrong attempt (minimum 0)
  const penalty = wrongAttempts * 20;
  return Math.max(0, base - penalty);
}

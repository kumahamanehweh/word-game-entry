// Sound Scramble — scoring: fast answers pay more, streaks pay extra,
// a hint costs points. All numbers live here so the rules are one place.

export const SECONDS_PER_CARD = 30;
export const CARDS_PER_GAME = 10;
export const BASE_POINTS = 100;
export const POINTS_PER_SECOND_LEFT = 5;
export const STREAK_BONUS_EACH = 10;
export const STREAK_BONUS_MAX = 50;
export const HINT_COST = 25;
export const SKIPS_PER_GAME = 2;

// The most one card can ever pay: base + a full 30 seconds + the full streak bonus.
export const MAX_POINTS_PER_CARD =
  BASE_POINTS + SECONDS_PER_CARD * POINTS_PER_SECOND_LEFT + STREAK_BONUS_MAX;

// Points for a correct guess with `secondsLeft` on the clock and the streak
// the guess reaches (1 on the first correct answer in a row).
export function pointsForCorrect(secondsLeft, streakAfter) {
  const speed = Math.max(0, Math.round(secondsLeft)) * POINTS_PER_SECOND_LEFT;
  const streakBonus = Math.min(
    STREAK_BONUS_MAX,
    Math.max(0, streakAfter - 1) * STREAK_BONUS_EACH,
  );
  return BASE_POINTS + speed + streakBonus;
}

// A short line that says what the score is for, shown on the game-over screen.
export function praiseFor(correct, bestStreak) {
  if (correct === CARDS_PER_GAME) return "A perfect game — every phrase heard!";
  if (correct >= 8) return "Sharp ears! Nearly every phrase heard.";
  if (correct >= 5) return "Good listening — half the board heard.";
  if (correct >= 3) return "A solid start — say them slower next time.";
  if (bestStreak >= 2) return "You had a streak going — keep it rolling!";
  return "Tricky, right? Read them out loud — that is the whole trick.";
}

// Sound Scramble — the game itself: screens, rounds, timer, feedback.
// One job: run a game from the title screen to game over. Cards come from
// cards.js, points from scoring.js; this file only moves between states.

import { CARDS, drawDeck, firstWord, isCorrect } from "./cards.js";
import {
  CARDS_PER_GAME,
  HINT_COST,
  SECONDS_PER_CARD,
  SKIPS_PER_GAME,
  pointsForCorrect,
  praiseFor,
} from "./scoring.js";

const $ = (id) => document.getElementById(id);

const screens = {
  title: $("screen-title"),
  play: $("screen-play"),
  over: $("screen-over"),
};

const state = {
  deck: [],
  cardIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correct: 0,
  hintsUsed: 0,
  skipsLeft: SKIPS_PER_GAME,
  hintShown: false,
  secondsLeft: SECONDS_PER_CARD,
  timerId: null,
  locked: false, // true while feedback is showing, so no more guesses land
};

function show(name) {
  for (const [key, el] of Object.entries(screens)) {
    el.classList.toggle("hidden", key !== name);
  }
}

function currentCard() {
  return state.deck[state.cardIndex];
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function paintTimer() {
  const bar = $("timer-bar");
  const pct = Math.max(0, (state.secondsLeft / SECONDS_PER_CARD) * 100);
  bar.style.width = `${pct}%`;
  bar.classList.toggle("low", state.secondsLeft <= 5);
  $("timer-text").textContent = String(Math.ceil(state.secondsLeft));
}

function paintHud() {
  $("hud-score").textContent = String(state.score);
  $("hud-streak").textContent = `🔥 ${state.streak}`;
  $("hud-card").textContent = `${Math.min(state.cardIndex + 1, CARDS_PER_GAME)} / ${CARDS_PER_GAME}`;
  $("hud-skips").textContent = `${state.skipsLeft} left`;
  $("btn-skip").textContent = `Skip card (${state.skipsLeft} left)`;
  $("btn-skip").disabled = state.skipsLeft <= 0 || state.locked;
  $("btn-hint").disabled = state.hintShown || state.locked;
}

function setFeedback(text, kind) {
  const el = $("feedback");
  el.textContent = text;
  el.className = `feedback ${kind}`;
}

function startCard() {
  const card = currentCard();
  state.secondsLeft = SECONDS_PER_CARD;
  state.hintShown = false;
  state.locked = false;
  $("clue").textContent = card.clue;
  $("hint-line").classList.add("hidden");
  $("guess-input").value = "";
  $("guess-input").disabled = false;
  $("btn-guess").disabled = false;
  $("btn-next").classList.add("hidden");
  setFeedback("", "info");
  paintHud();
  paintTimer();
  $("guess-input").focus();
  stopTimer();
  state.timerId = setInterval(() => {
    state.secondsLeft = Math.max(0, state.secondsLeft - 0.1);
    paintTimer();
    if (state.secondsLeft <= 0) timeUp();
  }, 100);
}

function lockCard() {
  state.locked = true;
  stopTimer();
  $("guess-input").disabled = true;
  $("btn-guess").disabled = true;
  $("btn-next").classList.remove("hidden");
  $("btn-next").focus();
  paintHud();
}

function nextCard() {
  state.cardIndex += 1;
  if (state.cardIndex >= state.deck.length) return endGame();
  startCard();
}

function onGuess(event) {
  event.preventDefault();
  if (state.locked) return;
  const guess = $("guess-input").value;
  const card = currentCard();
  if (!guess.trim()) {
    setFeedback("Type a guess first — say the silly words out loud!", "info");
    return;
  }
  if (isCorrect(guess, card.answer)) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correct += 1;
    const earned = pointsForCorrect(state.secondsLeft, state.streak);
    state.score += earned;
    const bonus =
      state.streak > 1 ? ` (streak ×${state.streak}!)` : "";
    setFeedback(
      `✅ Yes! “${card.answer}” — +${earned} points${bonus}`,
      "good",
    );
    lockCard();
  } else {
    state.streak = 0;
    setFeedback(
      "❌ Not quite — read it out loud, slowly. Try again!",
      "bad",
    );
    paintHud();
    $("guess-input").select();
  }
}

function onHint() {
  if (state.locked || state.hintShown) return;
  state.hintShown = true;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_COST);
  $("hint-word").textContent = firstWord(currentCard().answer);
  $("hint-line").classList.remove("hidden");
  setFeedback(`Hint used (−${HINT_COST} pts). Say the rest out loud!`, "info");
  paintHud();
}

function onSkip() {
  if (state.locked || state.skipsLeft <= 0) return;
  state.skipsLeft -= 1;
  state.streak = 0;
  setFeedback(
    `⏭️ Skipped — it was “${currentCard().answer}”.`,
    "info",
  );
  lockCard();
}

function timeUp() {
  if (state.locked) return;
  state.streak = 0;
  setFeedback(
    `⏰ Time up! It was “${currentCard().answer}” — say it out loud once.`,
    "bad",
  );
  lockCard();
}

function startGame() {
  state.deck = drawDeck(CARDS_PER_GAME);
  state.cardIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correct = 0;
  state.hintsUsed = 0;
  state.skipsLeft = SKIPS_PER_GAME;
  show("play");
  startCard();
}

function endGame() {
  stopTimer();
  $("final-score").textContent = String(state.score);
  $("final-correct").textContent = `${state.correct} / ${CARDS_PER_GAME}`;
  $("final-streak").textContent = String(state.bestStreak);
  $("final-hints").textContent = String(state.hintsUsed);
  $("final-message").textContent = praiseFor(state.correct, state.bestStreak);
  show("over");
}

// ---- screenshot mode: ?shot=start|play|correct|end&seed=N ----
// Renders one frozen state of a real game so the screenshots are stable
// and reproducible. The timer is stopped; nothing else about the game changes.
function applyShotMode() {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  if (!shot) return;
  const seed = Number(params.get("seed") || "1");
  // A seeded pick so the same shot always shows the same card.
  const deck = [...CARDS].sort((a, b) => {
    const ha = (a.clue.length * 31 + seed) % 97;
    const hb = (b.clue.length * 31 + seed) % 97;
    return ha - hb || a.clue.localeCompare(b.clue);
  });
  state.deck = deck.slice(0, CARDS_PER_GAME);
  state.cardIndex = 0;

  if (shot === "start") {
    show("title");
    return;
  }
  if (shot === "play") {
    show("play");
    state.secondsLeft = 24;
    state.score = 150;
    state.streak = 1;
    $("clue").textContent = currentCard().clue;
    // A half-typed guess: the player has sounded out the first word so far.
    $("guess-input").value = firstWord(currentCard().answer);
    paintHud();
    paintTimer();
    return;
  }
  if (shot === "correct") {
    show("play");
    // 25 seconds left: 100 base + 25×5 speed + 10 streak bonus = +235.
    state.secondsLeft = 25;
    state.score = 385;
    state.streak = 2;
    state.bestStreak = 2;
    state.correct = 2;
    const card = currentCard();
    $("clue").textContent = card.clue;
    setFeedback(`✅ Yes! “${card.answer}” — +235 points (streak ×2!)`, "good");
    lockCard();
    paintTimer();
    return;
  }
  if (shot === "end") {
    state.score = 2140;
    state.correct = 8;
    state.bestStreak = 5;
    state.hintsUsed = 2;
    endGame();
  }
}

$("btn-start").addEventListener("click", startGame);
$("btn-again").addEventListener("click", startGame);
$("guess-form").addEventListener("submit", onGuess);
$("btn-hint").addEventListener("click", onHint);
$("btn-skip").addEventListener("click", onSkip);
$("btn-next").addEventListener("click", nextCard);

// Keyboard shortcuts while a card is live: H for a hint, S to skip.
// (Enter submits the guess through the form; typing in the input is untouched.)
document.addEventListener("keydown", (event) => {
  if (screens.play.classList.contains("hidden") || state.locked) return;
  if (event.target === $("guess-input")) return;
  if (event.key === "h" || event.key === "H") onHint();
  if (event.key === "s" || event.key === "S") onSkip();
});

applyShotMode();

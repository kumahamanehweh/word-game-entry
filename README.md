# Sound Scramble

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kumahamanehweh/word-game-entry/rank.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kumahamanehweh/word-game-entry/reward.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game about **sound**: the words on the card look like nonsense, but read
them out loud and they sound like a real phrase. Guess the phrase before the
timer runs out.

> **Choke Late Die Scream** — say it out loud… *chocolate ice cream!*

Entry for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## How to play

1. Read the silly words on the card **out loud**. What real phrase do they sound like?
2. Type your guess and press **Enter** (or click **Guess**) before the 30-second timer runs out.
3. **10 cards per game.** Faster answers score more points; streaks earn bonuses.
4. Stuck? A **hint** reveals the first word (−25 pts). You get **2 skips** per game.

## Play it

Serve `game/` with any static server and open `index.html` in desktop Chrome —
no install, no network, keyboard + mouse:

```sh
node serve.ts
# then open http://localhost:8080
```

## Files

| File | Job |
| --- | --- |
| `game/index.html` | The page: title, play and game-over screens |
| `game/styles.css` | All the look |
| `game/cards.js` | The 48 original cards (nonsense spelling → real phrase) |
| `game/scoring.js` | Points, streak bonuses, hint cost |
| `game/game.js` | Screens, rounds, timer, feedback |
| `main.ts` | Hands the game in: copies `game/` + `screenshots/`, writes `dossier.json` |

Screenshots in `screenshots/` are real renders of the game in a browser. Each
one is taken from a frozen game state via `?shot=start|play|correct|end`
(see `game.js` `applyShotMode`), so the same shot always shows the same card.

All 48 cards were written for this game. The game name, the words and the
look are original.

// Sound Scramble — the card deck.
// Every card is an original nonsense spelling written for this game: read the
// `clue` out loud and it sounds like the `answer`. The hint is always the
// answer's first word, worked out by the game, so it is not stored here.
// Categories: food, animals, places & things, everyday sayings.

export const CARDS = [
  // ---- food ----
  { clue: "Choke Late Die Scream", answer: "chocolate ice cream" },
  { clue: "Bah Nan A Split", answer: "banana split" },
  { clue: "Pea Nut Butter", answer: "peanut butter" },
  { clue: "Straw Berry Jam", answer: "strawberry jam" },
  { clue: "Mashed Puh Tay Toe", answer: "mashed potato" },
  { clue: "A Pull Pie", answer: "apple pie" },
  { clue: "Hot Dawg", answer: "hot dog" },
  { clue: "Spag Hetty", answer: "spaghetti" },
  { clue: "Pawp Corn", answer: "popcorn" },
  { clue: "Franch Frys", answer: "french fries" },
  { clue: "I Scream Cake", answer: "ice cream cake" },
  { clue: "Lem On Cake", answer: "lemon cake" },

  // ---- animals ----
  { clue: "But Her Fly", answer: "butterfly" },
  { clue: "Lay Dee Bug", answer: "ladybug" },
  { clue: "Fy Er Fly", answer: "firefly" },
  { clue: "See Horse", answer: "seahorse" },
  { clue: "Starr Fish", answer: "starfish" },
  { clue: "Jell E Fish", answer: "jellyfish" },
  { clue: "Bull Frogg", answer: "bullfrog" },
  { clue: "Grownd Hogg", answer: "groundhog" },
  { clue: "Hun E Bee", answer: "honeybee" },
  { clue: "Kat Fish", answer: "catfish" },
  { clue: "See Gull", answer: "seagull" },
  { clue: "Blak Burd", answer: "blackbird" },

  // ---- places & things ----
  { clue: "Book Stor", answer: "bookstore" },
  { clue: "Err Port", answer: "airport" },
  { clue: "Son Shine", answer: "sunshine" },
  { clue: "Rane Bo", answer: "rainbow" },
  { clue: "Moon Lite", answer: "moonlight" },
  { clue: "Star Lite", answer: "starlight" },
  { clue: "Kamp Fy Er", answer: "campfire" },
  { clue: "Watt Er Fall", answer: "waterfall" },
  { clue: "Sno Man", answer: "snowman" },
  { clue: "Sand Boks", answer: "sandbox" },
  { clue: "Lite House", answer: "lighthouse" },
  { clue: "Fy Er Works", answer: "fireworks" },

  // ---- everyday sayings & actions ----
  { clue: "Good Mourning", answer: "good morning" },
  { clue: "Tank Yoo", answer: "thank you" },
  { clue: "Brake Fast", answer: "breakfast" },
  { clue: "Berth Day", answer: "birthday" },
  { clue: "Wed Ding Cake", answer: "wedding cake" },
  { clue: "Home Wurk", answer: "homework" },
  { clue: "Foot Bawl", answer: "football" },
  { clue: "Bass Bawl", answer: "baseball" },
  { clue: "Bas Ket Ball", answer: "basketball" },
  { clue: "Tuth Brush", answer: "toothbrush" },
  { clue: "Hare Cut", answer: "haircut" },
  { clue: "Son Glasses", answer: "sunglasses" },
];

// How many cards the deck holds — the game draws 10 of these per game.
export const CARD_COUNT = CARDS.length;

// Pick `count` different cards at random, in play order.
export function drawDeck(count) {
  const pool = [...CARDS];
  const deck = [];
  while (deck.length < count && pool.length > 0) {
    const i = Math.floor(Math.random() * pool.length);
    deck.push(pool.splice(i, 1)[0]);
  }
  return deck;
}

// The first word of the answer — what a hint reveals.
export function firstWord(answer) {
  return answer.split(" ")[0];
}

// Guesses match when they say the same thing: case, punctuation and extra
// spaces do not matter.
export function normalise(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isCorrect(guess, answer) {
  return normalise(guess) === normalise(answer);
}

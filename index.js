const STORAGE_KEY = "blackjack_player_v1";
const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = [
  { label: "A", value: 11 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
  { label: "10", value: 10 },
  { label: "J", value: 10 },
  { label: "Q", value: 10 },
  { label: "K", value: 10 },
];

let cards = [];
let hasBlackJack = false;
let isAlive = false;
let isStanding = false;
let message = "Want to play a round?";

const messageEl = document.getElementById("message-el");
const sumEl = document.getElementById("sum-el");
const cardsEl = document.getElementById("cards-el");
const playerEl = document.getElementById("player-el");

const startBtn = document.getElementById("start-btn");
const hitBtn = document.getElementById("hit-btn");
const standBtn = document.getElementById("stand-btn");

function loadPlayer() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.name === "string" && saved.name.trim() && typeof saved.chips === "number") {
      return { name: saved.name.trim(), chips: saved.chips };
    }
  } catch {
    // Fallback to redirect
  }
  return null;
}

function savePlayer() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
}

function drawCard() {
  const rank = RANKS[Math.floor(Math.random() * RANKS.length)];
  const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
  return {
    label: rank.label,
    suit,
    value: rank.value,
    isRed: suit === "♥" || suit === "♦",
  };
}

function calculateScore(hand) {
  let total = 0;
  let acesAsEleven = 0;

  for (const card of hand) {
    total += card.value;
    if (card.value === 11) acesAsEleven += 1;
  }

  while (total > 21 && acesAsEleven > 0) {
    total -= 10;
    acesAsEleven -= 1;
  }

  return total;
}

function renderPlayer() {
  playerEl.textContent = `${player.name}: $${player.chips}`;
}

function renderGame() {
  renderPlayer();

  cardsEl.innerHTML = "";
  for (const card of cards) {
    const el = document.createElement("div");
    el.className = `card${card.isRed ? " red" : ""}`;
    el.textContent = `${card.label}${card.suit}`;
    cardsEl.appendChild(el);
  }

  const score = calculateScore(cards);
  sumEl.textContent = `Sum: ${score}`;

  if (cards.length === 0) {
    messageEl.textContent = message;
  } else if (isStanding) {
    messageEl.textContent = `You stood at ${score}.`;
  } else if (score < 21) {
    message = "Do you want to draw a new card?";
    messageEl.textContent = message;
  } else if (score === 21) {
    hasBlackJack = true;
    isAlive = false;
    messageEl.textContent = "You've got Blackjack!";
  } else {
    isAlive = false;
    messageEl.textContent = "You're out of the game!";
  }

  const canAct = isAlive && !hasBlackJack && !isStanding;
  hitBtn.disabled = !canAct;
  standBtn.disabled = !canAct;
}

function startGame() {
  hasBlackJack = false;
  isStanding = false;
  isAlive = true;
  cards = [drawCard(), drawCard()];
  renderGame();
}

function newCard() {
  if (!isAlive || hasBlackJack || isStanding) return;
  cards.push(drawCard());
  renderGame();
}

function standTurn() {
  if (!isAlive || hasBlackJack || isStanding) return;
  isStanding = true;
  isAlive = false;
  renderGame();
}

let player = loadPlayer();
if (!player) {
  window.location.replace("./index.html");
} else {
  startBtn.addEventListener("click", startGame);
  hitBtn.addEventListener("click", newCard);
  standBtn.addEventListener("click", standTurn);
  renderGame();
}
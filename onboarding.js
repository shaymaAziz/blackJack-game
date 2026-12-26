const STORAGE_KEY = "blackjack_player_v1";
const DEFAULT_CHIPS = 1000;

const formEl = document.getElementById("player-form");
const nameInputEl = document.getElementById("player-name-input");

function loadExistingPlayer() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.chips === "number") {
      return saved;
    }
  } catch {
    // Fallback if storage is empty or corrupted
  }
  return { name: "", chips: DEFAULT_CHIPS };
}

const existingPlayer = loadExistingPlayer();
if (existingPlayer.name) {
  nameInputEl.value = existingPlayer.name;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const cleanedName = nameInputEl.value.trim().slice(0, 24) || "Guest";
  const updatedPlayer = {
    name: cleanedName,
    chips: existingPlayer.chips,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlayer));
  window.location.href = "./game.html";
});
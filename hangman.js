const heartsDiv = document.getElementById("hearts");
const wordDisplay = document.getElementById("wordDisplay");
const wrongLettersSpan = document.getElementById("wrongLetters");
const message = document.getElementById("message");
const letterInput = document.getElementById("letterInput");
const guessBtn = document.getElementById("guessBtn");
const playAgainBtn = document.getElementById("playAgain");

// words
const words = ["broadsheet", "capricious", "chivalrous", "emblazon", "eudaemonia", "halcyon", "phantasy", "pollyannaish", "timberland", "whimsical", "confluence", "efficacious", "granular", "idiosyncratic", "dystopian"];

let selectedWords = "";
let correctLeters = [];
let wrongLetters = [];
let totalLives = 0;
let remainingLives = 0;
function chooseWordAndSetupReveal() {
  // pick a random word
  selectedWord = words[Math.floor(Math.random() * words.length)].toLowerCase();

  const len = selectedWord.length;
  totalLives = len + 2;
  remainingLives = totalLives;

  // determine positions to reveal (use a Set to keep indices unique)
  const revealIndices = new Set();

  // always reveal the 2nd letter if it exists (index 1)
  if (len >= 2) revealIndices.add(1);

  if (len <= 8) {
    // reveal 3rd last letter (index len-3) if it exists and is different
    if (len - 3 >= 0) revealIndices.add(len - 3);
  } else if (len <= 16) {
    // reveal middle letter and second-last letter
    const middle = Math.floor(len / 2); // zero-based middle
    revealIndices.add(middle);
    if (len - 2 >= 0) revealIndices.add(len - 2); // second last
  } else {
    // len > 16: reveal (middle-3), (middle+2) and last letter
    const middle = Math.floor(len / 2);
    if (middle - 3 >= 0) revealIndices.add(middle - 3);
    if (middle + 2 < len) revealIndices.add(middle + 2);
    revealIndices.add(len - 1); // last letter
  }

  // Build correctLetters from revealed indices (unique)
  correctLetters = [];
  for (let idx of revealIndices) {
    const ch = selectedWord[idx];
    if (ch && !correctLetters.includes(ch)) correctLetters.push(ch);
  }

  // clear wrong letters for a fresh game
  wrongLetters = [];

  // UI placeholders will be updated in later steps (displayWord, displayHearts...)
}
wrongLetters = [];
  displayWord();
  displayHearts();
  updateMessage("Guess the word!");

// ---- STEP 2: Display the word (underscores + correct letters) ----
function displayWord() {
  let display = "";
  for (let ch of selectedWord) {
    if (correctLetters.includes(ch)) {
      display += ch.toUpperCase() + " ";
    } else {
      display += "_ ";
    }
  }
  wordDisplay.textContent = display.trim();
}

// ---- STEP 3: Display hearts based on lives ----
function displayHearts() {
  heartsDiv.innerHTML = "";
  for (let i = 0; i < totalLives; i++) {
    const heart = document.createElement("span");
    heart.textContent = "❤️";
    heart.style.fontSize = "24px";
    heart.style.margin = "3px";
    if (i >= remainingLives) {
      heart.style.color = "white";
      heart.style.webkitTextStroke = "1px red"; // outline white hearts
    }
    heartsDiv.appendChild(heart);
  }
}

// ---- STEP 4: Guess handling ----
function handleGuess() {
  const guess = letterInput.value.toLowerCase();
  letterInput.value = "";

  if (!guess || guess.length !== 1 || !/[a-z]/.test(guess)) {
    updateMessage("Enter a valid single letter!");
    return;
  }

  if (correctLetters.includes(guess) || wrongLetters.includes(guess)) {
    updateMessage("You already guessed that letter!");
    return;
  }

  if (selectedWord.includes(guess)) {
    correctLetters.push(guess);
    updateMessage("Good job!");
  } else {
    wrongLetters.push(guess);
    remainingLives--;
    updateMessage("Wrong guess!");
  }

  displayWord();
  displayHearts();
  wrongLettersSpan.textContent = wrongLetters.join(" ").toUpperCase();

  checkGameStatus();
}

// ---- STEP 5: Check win or loss ----
function checkGameStatus() {
  let allRevealed = true;
  for (let ch of selectedWord) {
    if (!correctLetters.includes(ch)) {
      allRevealed = false;
      break;
    }
  }

  if (allRevealed) {
    updateMessage(`🎉 You won! The word was "${selectedWord.toUpperCase()}"`);
    endGame();
  } else if (remainingLives <= 0) {
    updateMessage(`💔 You lost! The word was "${selectedWord.toUpperCase()}"`);
    endGame();
  }
}

// ---- STEP 6: Helper functions ----
function updateMessage(msg) {
  message.textContent = msg;
}

function endGame() {
  letterInput.disabled = true;
  guessBtn.disabled = true;
}

// ---- STEP 7: Restart game ----
function restartGame() {
  letterInput.disabled = false;
  guessBtn.disabled = false;
  chooseWordAndSetupReveal();
  wrongLettersSpan.textContent = "";
}

// ---- STEP 8: Event listeners ----
guessBtn.addEventListener("click", handleGuess);
letterInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleGuess();
});
playAgainBtn.addEventListener("click", restartGame);

// ---- STEP 9: Initialize game ----
chooseWordAndSetupReveal();
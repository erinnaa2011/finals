const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

// const scoreText = document.getElementById("scoreText");
// const questionNumber = document.getElementById("questionNumber");
// const triesText = document.getElementById("triesText");

const targetNumberText = document.getElementById("targetNumberText");
const bitValueRow = document.getElementById("bitValueRow");
const bitButtonRow = document.getElementById("bitButtonRow");
const binaryText = document.getElementById("binaryText");
const decimalValueText = document.getElementById("decimalValueText");

const clearBitsBtn = document.getElementById("clearBitsBtn");
const checkAnswerBtn = document.getElementById("checkAnswerBtn");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let tries = 3;
let currentQuestion = 1;
let totalQuestions = 10;

let bitLength = 4;
let targetNumber = 0;
let bits = [];

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
clearBitsBtn.addEventListener("click", clearBits);
checkAnswerBtn.addEventListener("click", checkAnswer);

function setGameMessage(text, variant = "") {
  if (!gameMessage) {
    return;
  }

  gameMessage.textContent = text;
  gameMessage.className = variant ? `game-message ${variant}` : "game-message";
}

function startGame() {
  score = 0;
  tries = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    bitLength = 4;
  } else if (levelSelect.value === "medium") {
    bitLength = 6;
  } else {
    bitLength = 8;
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  bits = Array(bitLength).fill(0);

  const maxNumber = Math.pow(2, bitLength) - 1;
  targetNumber = randomNumber(1, maxNumber);

  targetNumberText.textContent = targetNumber;

  renderBits();
  updateBinaryOutput();

  setGameMessage("Turn bits on or off, then check your answer.");
}

function renderBits() {
  bitValueRow.innerHTML = "";
  bitButtonRow.innerHTML = "";

  bitValueRow.style.gridTemplateColumns = `repeat(${bitLength}, 1fr)`;
  bitButtonRow.style.gridTemplateColumns = `repeat(${bitLength}, 1fr)`;

  for (let i = 0; i < bitLength; i++) {
    const bitValue = Math.pow(2, bitLength - 1 - i);

    const valueBox = document.createElement("div");
    valueBox.className = "bit-value";
    valueBox.textContent = bitValue;
    bitValueRow.appendChild(valueBox);

    const bitButton = document.createElement("button");
    bitButton.className = "bit-button";
    bitButton.textContent = "0";
    bitButton.dataset.index = i;

    bitButton.addEventListener("click", function() {
      toggleBit(i);
    });

    bitButtonRow.appendChild(bitButton);
  }
}

function toggleBit(index) {
  bits[index] = bits[index] === 0 ? 1 : 0;

  const button = document.querySelector(`.bit-button[data-index="${index}"]`);
  button.textContent = bits[index];

  if (bits[index] === 1) {
    button.classList.add("active");
  } else {
    button.classList.remove("active");
  }

  updateBinaryOutput();
}

function clearBits() {
  bits = Array(bitLength).fill(0);

  document.querySelectorAll(".bit-button").forEach(function(button) {
    button.textContent = "0";
    button.classList.remove("active");
  });

  updateBinaryOutput();

  setGameMessage("Bits cleared. Try building the number again.");
}

function updateBinaryOutput() {
  const binary = bits.join("");
  const decimal = binaryToDecimal(bits);

  binaryText.textContent = binary;
  decimalValueText.textContent = decimal;
}

function binaryToDecimal(bitArray) {
  let total = 0;

  for (let i = 0; i < bitArray.length; i++) {
    if (bitArray[i] === 1) {
      total += Math.pow(2, bitArray.length - 1 - i);
    }
  }

  return total;
}

function checkAnswer() {
  const currentValue = binaryToDecimal(bits);

  if (currentValue === targetNumber) {
    score++;

    setGameMessage("Correct! You built the binary number.", "correct");

    updateStats();

    setTimeout(nextQuestion, 900);
  } else {
    tries--;

    const correctBinary = targetNumber.toString(2).padStart(bitLength, "0");

    setGameMessage(`Not yet. The correct binary was ${correctBinary}.`, "incorrect");

    updateStats();

    setTimeout(function() {
      if (tries <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1300);
  }
}

function nextQuestion() {
  if (currentQuestion >= totalQuestions) {
    showResult();
    return;
  }

  currentQuestion++;
  updateStats();
  createQuestion();
}

function showResult() {
  gameBoardSection.style.display = "none";
  resultSection.style.display = "block";

  finalScore.textContent = `Score: ${score}/${totalQuestions}`;

  if (score >= 9) {
    finalTitle.textContent = "Binary master!";
    finalText.textContent = "Amazing work. You converted almost every decimal number into binary correctly.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great building!";
    finalText.textContent = "You did well. Keep practicing binary place values and it will become easier.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Binary takes practice. Remember that each bit represents a value, and the 1s are added together.";
  }

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function updateStats() {
  // Stats are hidden, but the score, question, and tries still work internally.
}
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

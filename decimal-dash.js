const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const boostsText = document.getElementById("boostsText");

const runner = document.getElementById("runner");
const questionText = document.getElementById("questionText");
const meterLabel = document.getElementById("meterLabel");
const decimalGrid = document.getElementById("decimalGrid");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let boosts = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctDecimal = null;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  boosts = 3;
  currentQuestion = 1;

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  updateRunner();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";
  decimalGrid.innerHTML = "";

  gameMessage.textContent = "Choose the matching decimal.";
  gameMessage.className = "game-message";

  correctDecimal = createDecimalTarget();

  questionText.textContent = "What decimal is shaded?";
  meterLabel.textContent = correctDecimal.denominator === 10 ? "Tenths meter" : "Hundredths meter";

  renderDecimalGrid(correctDecimal);
  createAnswerOptions(correctDecimal).forEach(function(option) {
    const button = document.createElement("button");

    button.className = "decimal-answer";
    button.textContent = option.display;

    button.addEventListener("click", function() {
      checkAnswer(button, option);
    });

    answerOptions.appendChild(button);
  });
}

function createDecimalTarget() {
  let denominator;

  if (levelSelect.value === "easy") {
    denominator = 10;
  } else if (levelSelect.value === "medium") {
    denominator = 100;
  } else {
    denominator = Math.random() > 0.5 ? 10 : 100;
  }

  const numerator = randomNumber(1, denominator - 1);
  const value = numerator / denominator;

  return {
    numerator: numerator,
    denominator: denominator,
    value: value,
    display: formatDecimal(value, denominator)
  };
}

function renderDecimalGrid(decimal) {
  decimalGrid.className = "decimal-grid";

  if (decimal.denominator === 100) {
    decimalGrid.classList.add("hundred-grid");
  }

  for (let i = 1; i <= decimal.denominator; i++) {
    const cell = document.createElement("div");
    cell.className = "decimal-cell";

    if (i <= decimal.numerator) {
      cell.classList.add("filled");
    }

    decimalGrid.appendChild(cell);
  }
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    let wrongNumerator = correct.numerator + randomNumber(-8, 8);

    if (wrongNumerator <= 0) {
      wrongNumerator = randomNumber(1, correct.denominator - 1);
    }

    if (wrongNumerator >= correct.denominator) {
      wrongNumerator = randomNumber(1, correct.denominator - 1);
    }

    const wrongValue = wrongNumerator / correct.denominator;
    const wrongDisplay = formatDecimal(wrongValue, correct.denominator);

    const alreadyExists = answers.some(function(item) {
      return item.display === wrongDisplay;
    });

    if (!alreadyExists) {
      answers.push({
        numerator: wrongNumerator,
        denominator: correct.denominator,
        value: wrongValue,
        display: wrongDisplay
      });
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, option) {
  const allButtons = document.querySelectorAll(".decimal-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (option.display === correctDecimal.display) {
    score++;
    button.classList.add("correct");

    gameMessage.textContent = "Correct! You dashed forward.";
    gameMessage.className = "game-message correct";

    updateStats();
    updateRunner();

    setTimeout(nextQuestion, 850);
  } else {
    boosts--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct decimal was ${correctDecimal.display}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (boosts <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1100);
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
    finalTitle.textContent = "Decimal champion!";
    finalText.textContent = "Amazing work. You read almost every decimal meter correctly.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great dash!";
    finalText.textContent = "You did well. Keep practicing tenths and hundredths to get even faster.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Decimals get easier when you look carefully at the shaded parts. Try again.";
  }

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function updateStats() {
  if (scoreText) {
    scoreText.textContent = score;
  }

  if (questionNumber) {
    questionNumber.textContent = currentQuestion;
  }

  if (boostsText) {
    boostsText.textContent = boosts;
  }
}

function updateRunner() {
  const progress = score / totalQuestions;
  const maxLeft = 82;
  const newLeft = 25 + progress * maxLeft;

  runner.style.left = `calc(${newLeft}% - 35px)`;
}

function formatDecimal(value, denominator) {
  if (denominator === 10) {
    return value.toFixed(1);
  }

  return value.toFixed(2);
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

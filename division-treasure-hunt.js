const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const keysText = document.getElementById("keysText");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let keys = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctAnswer = 0;
let divisors = [2, 3, 4, 5];

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  keys = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    divisors = [2, 3, 4, 5];
  } else if (levelSelect.value === "medium") {
    divisors = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  } else {
    divisors = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  resetTreasureSteps();
  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the chest with the correct answer.";
  gameMessage.className = "game-message";

  const divisor = divisors[randomNumber(0, divisors.length - 1)];
  const quotient = randomNumber(1, 12);
  const dividend = divisor * quotient;

  correctAnswer = quotient;

  questionText.textContent = `${dividend} ÷ ${divisor} = ?`;

  const answers = createAnswerOptions(correctAnswer);

  answers.forEach(function(answer) {
    const button = document.createElement("button");

    button.className = "chest-answer";

    button.innerHTML = `
      <div class="mini-chest">
        <div class="mini-chest-lid"></div>
        <div class="mini-chest-body"></div>
        <div class="mini-chest-lock"></div>
      </div>

      <h4>${answer}</h4>
    `;

    button.addEventListener("click", function() {
      checkAnswer(button, answer);
    });

    answerOptions.appendChild(button);
  });
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    let wrongAnswer = correct + randomNumber(-5, 5);

    if (wrongAnswer <= 0) {
      wrongAnswer = randomNumber(1, 12);
    }

    if (!answers.includes(wrongAnswer)) {
      answers.push(wrongAnswer);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, answer) {
  const allButtons = document.querySelectorAll(".chest-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (answer === correctAnswer) {
    score++;
    button.classList.add("correct");
    fillTreasureStep(score);

    gameMessage.textContent = "Correct! You found a treasure gem.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 850);
  } else {
    keys--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this chest. The correct answer was ${correctAnswer}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (keys <= 0) {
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
    finalTitle.textContent = "Treasure master!";
    finalText.textContent = "Amazing work. You solved almost every division question and found the hidden treasure.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great treasure hunt!";
    finalText.textContent = "You did well. Keep practicing division and you will unlock even more treasure next time.";
  } else {
    finalTitle.textContent = "Keep hunting!";
    finalText.textContent = "Division gets easier with practice. Try again and collect more gems.";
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

  if (keysText) {
    keysText.textContent = keys;
  }
}

function fillTreasureStep(stepNumber) {
  const step = document.querySelector(`[data-step="${stepNumber}"]`);

  if (step) {
    step.classList.add("filled");
  }
}

function resetTreasureSteps() {
  const steps = document.querySelectorAll(".treasure-step");

  steps.forEach(function(step) {
    step.classList.remove("filled");
  });
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

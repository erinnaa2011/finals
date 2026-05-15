const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const flipsText = document.getElementById("flipsText");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let flips = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctFraction = null;
let allowedDenominators = [2, 3, 4];

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  flips = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    allowedDenominators = [2, 3, 4];
  } else if (levelSelect.value === "medium") {
    allowedDenominators = [2, 3, 4, 5, 6];
  } else {
    allowedDenominators = [2, 3, 4, 5, 6, 8, 10, 12];
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the pancake that matches the fraction.";
  gameMessage.className = "game-message";

  correctFraction = createRandomFraction();

  questionText.textContent = `${correctFraction.numerator}/${correctFraction.denominator}`;

  const answerFractions = createAnswerOptions(correctFraction);

  answerFractions.forEach(function(fraction) {
    const button = document.createElement("button");

    button.className = "pancake-answer";

    const degrees = fractionToDegrees(fraction);

    button.innerHTML = `
      <div class="pancake-visual-wrap">
        <div 
          class="pancake-visual" 
          style="background: conic-gradient(#b76133 0deg ${degrees}deg, #f6b85b ${degrees}deg 360deg);"
        ></div>
      </div>

      <h4>${fraction.numerator}/${fraction.denominator}</h4>
      <p>Flip this pancake</p>
    `;

    button.addEventListener("click", function() {
      checkAnswer(button, fraction);
    });

    answerOptions.appendChild(button);
  });
}

function createRandomFraction() {
  const denominator = allowedDenominators[randomNumber(0, allowedDenominators.length - 1)];
  const numerator = randomNumber(1, denominator - 1);

  return {
    numerator: numerator,
    denominator: denominator,
    value: numerator / denominator
  };
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    const wrong = createRandomFraction();

    const alreadyExists = answers.some(function(item) {
      return item.numerator === wrong.numerator && item.denominator === wrong.denominator;
    });

    const sameValue = answers.some(function(item) {
      return Math.abs(item.value - wrong.value) < 0.001;
    });

    if (!alreadyExists && !sameValue) {
      answers.push(wrong);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, fraction) {
  const allButtons = document.querySelectorAll(".pancake-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (isSameFraction(fraction, correctFraction)) {
    score++;
    button.classList.add("correct");

    gameMessage.textContent = "Correct! You flipped the right pancake.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 850);
  } else {
    flips--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct answer was ${correctFraction.numerator}/${correctFraction.denominator}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (flips <= 0) {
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
    finalTitle.textContent = "Fraction master!";
    finalText.textContent = "Amazing work. You matched almost every fraction with the correct pancake picture.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great flipping!";
    finalText.textContent = "You did well. Keep practicing fractions and you will recognize them even faster.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Fractions get easier when you see them as pictures. Try again and flip more pancakes.";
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

  if (flipsText) {
    flipsText.textContent = flips;
  }
}

function fractionToDegrees(fraction) {
  return Math.round((fraction.numerator / fraction.denominator) * 360);
}

function isSameFraction(first, second) {
  return first.numerator === second.numerator && first.denominator === second.denominator;
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

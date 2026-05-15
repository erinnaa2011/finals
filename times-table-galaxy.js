const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const tableSelect = document.getElementById("tableSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const energyText = document.getElementById("energyText");
const streakText = document.getElementById("streakText");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let energy = 3;
let streak = 0;
let currentQuestion = 1;
let totalQuestions = 10;
let correctAnswer = 0;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  energy = 3;
  streak = 0;
  currentQuestion = 1;

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  resetStars();
  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the correct planet.";
  gameMessage.className = "game-message";

  let firstNumber;

  if (tableSelect.value === "mixed") {
    firstNumber = randomNumber(2, 12);
  } else {
    firstNumber = Number(tableSelect.value);
  }

  const secondNumber = randomNumber(1, 12);

  correctAnswer = firstNumber * secondNumber;
  questionText.textContent = `${firstNumber} × ${secondNumber} = ?`;

  const answers = createAnswerOptions(correctAnswer);

  answers.forEach(function(answer, index) {
    const button = document.createElement("button");

    button.className = `planet-answer planet-color-${index + 1}`;
    button.textContent = answer;

    button.addEventListener("click", function() {
      checkAnswer(button, answer);
    });

    answerOptions.appendChild(button);
  });
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    let wrongAnswer = correct + randomNumber(-15, 15);

    if (wrongAnswer <= 0) {
      wrongAnswer = randomNumber(2, 144);
    }

    if (!answers.includes(wrongAnswer)) {
      answers.push(wrongAnswer);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, answer) {
  const allButtons = document.querySelectorAll(".planet-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (answer === correctAnswer) {
    score++;
    streak++;

    button.classList.add("correct");
    fillStar(score);

    gameMessage.textContent = "Correct! You lit up a galaxy star.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 850);
  } else {
    energy--;
    streak = 0;

    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct answer was ${correctAnswer}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (energy <= 0) {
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

function updateStats() {
  if (scoreText) {
    scoreText.textContent = score;
  }

  if (questionNumber) {
    questionNumber.textContent = currentQuestion;
  }

  if (energyText) {
    energyText.textContent = energy;
  }

  if (streakText) {
    streakText.textContent = streak;
  }
}

function fillStar(starNumber) {
  const star = document.querySelector(`[data-star="${starNumber}"]`);

  if (star) {
    star.classList.add("filled");
  }
}

function resetStars() {
  const stars = document.querySelectorAll(".path-star");

  stars.forEach(function(star) {
    star.classList.remove("filled");
  });
}

function showResult() {
  gameBoardSection.style.display = "none";
  resultSection.style.display = "block";

  finalScore.textContent = `Score: ${score}/${totalQuestions}`;

  if (score >= 9) {
    finalTitle.textContent = "Galaxy master!";
    finalText.textContent = "Amazing work. You solved almost every multiplication question and completed your galaxy mission.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great mission!";
    finalText.textContent = "You did well. Keep practicing your times tables and you will move through the galaxy even faster.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Multiplication gets easier with practice. Try again and light up more stars next time.";
  }

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

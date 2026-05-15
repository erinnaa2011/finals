const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const fuelText = document.getElementById("fuelText");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");
const rocketOnTrack = document.getElementById("rocketOnTrack");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let fuel = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctAnswer = 0;
let maxNumber = 10;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  fuel = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    maxNumber = 10;
  } else if (levelSelect.value === "medium") {
    maxNumber = 20;
  } else {
    maxNumber = 50;
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  updateRocketPosition();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the correct answer to move your rocket.";
  gameMessage.className = "game-message";

  const firstNumber = randomNumber(1, maxNumber);
  const secondNumber = randomNumber(1, maxNumber);

  correctAnswer = firstNumber + secondNumber;
  questionText.textContent = `${firstNumber} + ${secondNumber} = ?`;

  const answers = createAnswerOptions(correctAnswer);

  answers.forEach(function(answer) {
    const button = document.createElement("button");

    button.className = "answer-option";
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
    let wrongAnswer = correct + randomNumber(-7, 7);

    if (wrongAnswer < 0) {
      wrongAnswer = randomNumber(1, maxNumber);
    }

    if (!answers.includes(wrongAnswer)) {
      answers.push(wrongAnswer);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, answer) {
  const allButtons = document.querySelectorAll(".answer-option");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (answer === correctAnswer) {
    score++;
    button.classList.add("correct");

    gameMessage.textContent = "Correct! Your rocket moves forward.";
    gameMessage.className = "game-message correct";

    updateStats();
    updateRocketPosition();

    setTimeout(nextQuestion, 800);
  } else {
    fuel--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct answer was ${correctAnswer}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (fuel <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1000);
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

  if (fuelText) {
    fuelText.textContent = fuel;
  }
}

function updateRocketPosition() {
  const progress = score / totalQuestions;
  const maxLeft = 82;
  const newLeft = 25 + progress * maxLeft;

  rocketOnTrack.style.left = `calc(${newLeft}% - 40px)`;
}

function showResult() {
  gameBoardSection.style.display = "none";
  resultSection.style.display = "block";

  finalScore.textContent = `Score: ${score}/${totalQuestions}`;

  if (score >= 9) {
    finalTitle.textContent = "Rocket champion!";
    finalText.textContent = "Amazing work. You solved almost every addition question and reached the finish line with strong math skills.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great race!";
    finalText.textContent = "You did really well. Keep practicing addition and your rocket will fly even faster next time.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Addition gets easier every time you try. Play again and help your rocket move farther.";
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

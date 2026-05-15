const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const livesText = document.getElementById("livesText");
const questionText = document.getElementById("questionText");
const bubblePlayArea = document.getElementById("bubblePlayArea");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let lives = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctAnswer = 0;
let maxNumber = 10;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  lives = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    maxNumber = 10;
  } else if (levelSelect.value === "medium") {
    maxNumber = 20;
  } else {
    maxNumber = 50;
  }

  updateStats();

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";
  gameBoardSection.scrollIntoView({ behavior: "smooth" });

  createQuestion();
}

function createQuestion() {
  bubblePlayArea.innerHTML = "";

  gameMessage.textContent = "Choose the correct bubble.";
  gameMessage.className = "game-message";

  const operation = Math.random() > 0.45 ? "+" : "-";

  let firstNumber = randomNumber(1, maxNumber);
  let secondNumber = randomNumber(1, maxNumber);

  if (operation === "-") {
    if (secondNumber > firstNumber) {
      const temp = firstNumber;
      firstNumber = secondNumber;
      secondNumber = temp;
    }

    correctAnswer = firstNumber - secondNumber;
  } else {
    correctAnswer = firstNumber + secondNumber;
  }

  questionText.textContent = `${firstNumber} ${operation} ${secondNumber} = ?`;

  const answers = createAnswerOptions(correctAnswer);
  createBubbles(answers);
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 5) {
    let wrongAnswer = correct + randomNumber(-8, 8);

    if (wrongAnswer < 0) {
      wrongAnswer = randomNumber(0, maxNumber);
    }

    if (!answers.includes(wrongAnswer)) {
      answers.push(wrongAnswer);
    }
  }

  return shuffleArray(answers);
}

function createBubbles(answers) {
  answers.forEach(function(answer, index) {
    const bubble = document.createElement("button");

    bubble.className = `answer-bubble bubble-color-${index + 1}`;
    bubble.textContent = answer;

    const position = getBubblePosition(index);

    bubble.style.left = position.left;
    bubble.style.top = position.top;
    bubble.style.animationDelay = `${index * 0.2}s`;

    bubble.addEventListener("click", function() {
      checkAnswer(bubble, answer);
    });

    bubblePlayArea.appendChild(bubble);
  });
}

function getBubblePosition(index) {
  const positions = [
    { left: "8%", top: "45px" },
    { left: "34%", top: "90px" },
    { left: "65%", top: "50px" },
    { left: "20%", top: "215px" },
    { left: "55%", top: "225px" }
  ];

  return positions[index];
}

function checkAnswer(bubble, answer) {
  const allBubbles = document.querySelectorAll(".answer-bubble");

  allBubbles.forEach(function(item) {
    item.disabled = true;
  });

  if (answer === correctAnswer) {
    score++;
    gameMessage.textContent = "Correct! Great job.";
    gameMessage.className = "game-message correct";
    bubble.classList.add("pop");

    setTimeout(nextQuestion, 700);
  } else {
    lives--;
    gameMessage.textContent = `Not this one. The correct answer was ${correctAnswer}.`;
    gameMessage.className = "game-message incorrect";
    bubble.classList.add("wrong");

    setTimeout(function() {
      if (lives <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1000);
  }

  updateStats();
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

  if (score >= 8) {
    finalTitle.textContent = "Excellent work!";
    finalText.textContent = "You solved most of the questions correctly. Your number skills are getting stronger.";
  } else if (score >= 5) {
    finalTitle.textContent = "Good practice!";
    finalText.textContent = "You did well. Keep practicing addition and subtraction to get even faster.";
  } else {
    finalTitle.textContent = "Keep trying!";
    finalText.textContent = "Math gets easier with practice. Try again and pop more correct bubbles.";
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

  if (livesText) {
    livesText.textContent = lives;
  }
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

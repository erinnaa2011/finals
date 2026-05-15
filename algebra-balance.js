const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const triesText = document.getElementById("triesText");

const equationText = document.getElementById("equationText");
const leftPanText = document.getElementById("leftPanText");
const rightPanText = document.getElementById("rightPanText");
const balanceScale = document.getElementById("balanceScale");
const balanceBeam = document.getElementById("balanceBeam");

const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let tries = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctAnswer = 0;
let currentEquation = null;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  tries = 3;
  currentQuestion = 1;

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the value that keeps the scale balanced.";
  gameMessage.className = "game-message";

  resetScale();

  currentEquation = generateEquation(levelSelect.value);
  correctAnswer = currentEquation.answer;

  equationText.textContent = currentEquation.fullEquation;
  leftPanText.textContent = currentEquation.leftSide;
  rightPanText.textContent = currentEquation.rightSide;

  const answers = createAnswerOptions(correctAnswer);

  answers.forEach(function(answer) {
    const button = document.createElement("button");

    button.className = "algebra-answer";
    button.textContent = answer;

    button.addEventListener("click", function() {
      checkAnswer(button, answer);
    });

    answerOptions.appendChild(button);
  });
}

function generateEquation(level) {
  if (level === "easy") {
    return generateEasyEquation();
  }

  if (level === "medium") {
    return generateMediumEquation();
  }

  return generateHardEquation();
}

function generateEasyEquation() {
  const x = randomNumber(1, 12);
  const number = randomNumber(1, 12);
  const type = randomNumber(1, 2);

  if (type === 1) {
    const total = x + number;

    return {
      answer: x,
      leftSide: `x + ${number}`,
      rightSide: `${total}`,
      fullEquation: `x + ${number} = ${total}`
    };
  }

  const total = x - number;

  return {
    answer: x,
    leftSide: `x - ${number}`,
    rightSide: `${total}`,
    fullEquation: `x - ${number} = ${total}`
  };
}

function generateMediumEquation() {
  const x = randomNumber(1, 12);
  const coefficient = randomNumber(2, 10);
  const type = randomNumber(1, 2);

  if (type === 1) {
    const total = coefficient * x;

    return {
      answer: x,
      leftSide: `${coefficient}x`,
      rightSide: `${total}`,
      fullEquation: `${coefficient}x = ${total}`
    };
  }

  const addNumber = randomNumber(1, 10);
  const total = x + addNumber;

  return {
    answer: x,
    leftSide: `x + ${addNumber}`,
    rightSide: `${total}`,
    fullEquation: `x + ${addNumber} = ${total}`
  };
}

function generateHardEquation() {
  const x = randomNumber(1, 10);
  const coefficient = randomNumber(2, 8);
  const addNumber = randomNumber(1, 12);
  const type = randomNumber(1, 2);

  if (type === 1) {
    const total = coefficient * x + addNumber;

    return {
      answer: x,
      leftSide: `${coefficient}x + ${addNumber}`,
      rightSide: `${total}`,
      fullEquation: `${coefficient}x + ${addNumber} = ${total}`
    };
  }

  const total = coefficient * x - addNumber;

  return {
    answer: x,
    leftSide: `${coefficient}x - ${addNumber}`,
    rightSide: `${total}`,
    fullEquation: `${coefficient}x - ${addNumber} = ${total}`
  };
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    let wrongAnswer = correct + randomNumber(-6, 6);

    if (wrongAnswer === correct) {
      wrongAnswer += 2;
    }

    if (wrongAnswer < -20) {
      wrongAnswer = randomNumber(-10, 20);
    }

    if (wrongAnswer > 50) {
      wrongAnswer = randomNumber(1, 50);
    }

    if (!answers.includes(wrongAnswer)) {
      answers.push(wrongAnswer);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, answer) {
  const allButtons = document.querySelectorAll(".algebra-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (answer === correctAnswer) {
    score++;

    button.classList.add("correct");
    balanceScale.classList.add("correct");
    balanceBeam.classList.add("balanced");

    gameMessage.textContent = "Correct! The scale is balanced.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 900);
  } else {
    tries--;

    button.classList.add("wrong");

    if (answer < correctAnswer) {
      balanceBeam.classList.add("tilt-right");
    } else {
      balanceBeam.classList.add("tilt-left");
    }

    gameMessage.textContent = `Not this one. The correct value was ${correctAnswer}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (tries <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1200);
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
    finalTitle.textContent = "Algebra master!";
    finalText.textContent = "Amazing work. You solved almost every equation and kept the balance scale steady.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great balancing!";
    finalText.textContent = "You did well. Keep practicing algebra and solving for x will become easier.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Algebra takes practice. Try again and look carefully at both sides of the equation.";
  }

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function resetScale() {
  balanceScale.classList.remove("correct");
  balanceBeam.classList.remove("tilt-left");
  balanceBeam.classList.remove("tilt-right");
  balanceBeam.classList.remove("balanced");
}

function updateStats() {
  if (scoreText) {
    scoreText.textContent = score;
  }

  if (questionNumber) {
    questionNumber.textContent = currentQuestion;
  }

  if (triesText) {
    triesText.textContent = tries;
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

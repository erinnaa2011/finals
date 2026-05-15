const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const triesText = document.getElementById("triesText");

const targetShapeText = document.getElementById("targetShapeText");
const binLabel = document.getElementById("binLabel");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

const allShapes = [
  { name: "Circle", className: "shape-circle", color: "#14c4c8" },
  { name: "Square", className: "shape-square", color: "#ff9c3d" },
  { name: "Triangle", className: "shape-triangle", color: "#7bd142" },
  { name: "Rectangle", className: "shape-rectangle", color: "#5b74c9" },
  { name: "Oval", className: "shape-oval", color: "#ff7eb3" },
  { name: "Diamond", className: "shape-diamond", color: "#ffd91a" },
  { name: "Pentagon", className: "shape-pentagon", color: "#8e7bff" },
  { name: "Hexagon", className: "shape-hexagon", color: "#13c7b9" },
  { name: "Star", className: "shape-star", color: "#ff735c" }
];

let availableShapes = [];
let score = 0;
let tries = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctShape = null;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  tries = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    availableShapes = allShapes.slice(0, 3);
  } else if (levelSelect.value === "medium") {
    availableShapes = allShapes.slice(0, 6);
  } else {
    availableShapes = allShapes;
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the correct shape.";
  gameMessage.className = "game-message";

  correctShape = availableShapes[randomNumber(0, availableShapes.length - 1)];

  targetShapeText.textContent = correctShape.name;
  binLabel.textContent = correctShape.name;

  const options = createAnswerOptions(correctShape);

  options.forEach(function(shape) {
    const button = document.createElement("button");

    button.className = "shape-answer";

    button.innerHTML = `
      <div class="shape-visual-wrap">
        <div 
          class="shape-visual ${shape.className}" 
          style="--shape-color: ${shape.color};"
        ></div>
      </div>

      <h4>${shape.name}</h4>
    `;

    button.addEventListener("click", function() {
      checkAnswer(button, shape);
    });

    answerOptions.appendChild(button);
  });
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4 && answers.length < availableShapes.length) {
    const randomShape = availableShapes[randomNumber(0, availableShapes.length - 1)];

    const alreadyExists = answers.some(function(item) {
      return item.name === randomShape.name;
    });

    if (!alreadyExists) {
      answers.push(randomShape);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, shape) {
  const allButtons = document.querySelectorAll(".shape-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (shape.name === correctShape.name) {
    score++;
    button.classList.add("correct");

    gameMessage.textContent = "Correct! You sorted the shape.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 850);
  } else {
    tries--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct shape was ${correctShape.name}.`;
    gameMessage.className = "game-message incorrect";

    updateStats();

    setTimeout(function() {
      if (tries <= 0) {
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
    finalTitle.textContent = "Shape master!";
    finalText.textContent = "Amazing work. You recognized almost every shape and sorted them correctly.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great sorting!";
    finalText.textContent = "You did well. Keep practicing shapes and you will recognize them even faster.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Shapes get easier when you look carefully. Try again and sort more correctly.";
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

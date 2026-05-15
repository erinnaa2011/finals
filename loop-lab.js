const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

// const scoreText = document.getElementById("scoreText");
// const questionNumber = document.getElementById("questionNumber");
// const triesText = document.getElementById("triesText");

const targetOutput = document.getElementById("targetOutput");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let tries = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let currentQuestionData = null;

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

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

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  targetOutput.innerHTML = "";
  answerOptions.innerHTML = "";

  currentQuestionData = generateQuestion(levelSelect.value);

  renderTargetOutput(currentQuestionData);
  renderAnswerOptions(currentQuestionData);
  setGameMessage(currentQuestionData.instruction);
}

function generateQuestion(level) {
  if (level === "easy") {
    return generateEasyQuestion();
  }

  if (level === "medium") {
    return generateMediumQuestion();
  }

  return generateHardQuestion();
}

function generateEasyQuestion() {
  const count = randomNumber(3, 7);
  const shapeTypes = ["square", "circle", "block"];
  const shape = shapeTypes[randomNumber(0, shapeTypes.length - 1)];

  const correctCode =
`repeat ${count} times {
  draw ${shape};
}`;

  const options = [
    {
      code: correctCode,
      correct: true
    },
    {
      code:
`repeat ${count + 1} times {
  draw ${shape};
}`,
      correct: false
    },
    {
      code:
`repeat ${Math.max(1, count - 1)} times {
  draw ${shape};
}`,
      correct: false
    },
    {
      code:
`draw ${shape};
draw ${shape};`,
      correct: false
    }
  ];

  return {
    title: `Repeat ${count} ${shape}s`,
    instruction: "Choose the loop that draws the same shape the correct number of times.",
    type: "row",
    count: count,
    shape: shape,
    columns: count,
    options: shuffleArray(options)
  };
}

function generateMediumQuestion() {
  const steps = randomNumber(4, 8);

  const correctCode =
`repeat ${steps} times {
  move forward;
}`;

  const options = [
    {
      code: correctCode,
      correct: true
    },
    {
      code:
`repeat ${steps + 2} times {
  move forward;
}`,
      correct: false
    },
    {
      code:
`repeat ${Math.max(2, steps - 2)} times {
  move forward;
}`,
      correct: false
    },
    {
      code:
`move forward;
turn right;
move forward;`,
      correct: false
    }
  ];

  return {
    title: `Move ${steps} steps`,
    instruction: "Choose the loop that moves the robot forward the correct number of steps.",
    type: "row",
    count: steps,
    shape: "step",
    columns: steps,
    options: shuffleArray(options)
  };
}

function generateHardQuestion() {
  const rows = randomNumber(2, 4);
  const columns = randomNumber(3, 5);

  const correctCode =
`repeat ${rows} times {
  repeat ${columns} times {
    draw tile;
  }
  new line;
}`;

  const options = [
    {
      code: correctCode,
      correct: true
    },
    {
      code:
`repeat ${columns} times {
  repeat ${rows} times {
    draw tile;
  }
  new line;
}`,
      correct: false
    },
    {
      code:
`repeat ${rows + 1} times {
  repeat ${columns} times {
    draw tile;
  }
  new line;
}`,
      correct: false
    },
    {
      code:
`repeat ${rows} times {
  draw tile;
  new line;
}`,
      correct: false
    }
  ];

  return {
    title: `${rows} rows of ${columns}`,
    instruction: "Choose the nested loop that creates the full grid.",
    type: "grid",
    rows: rows,
    columns: columns,
    count: rows * columns,
    shape: "block",
    options: shuffleArray(options)
  };
}

function renderTargetOutput(question) {
  targetOutput.style.gridTemplateColumns = `repeat(${question.columns}, 64px)`;

  if (question.type === "row") {
    for (let i = 0; i < question.count; i++) {
      const tile = document.createElement("div");
      tile.className = `output-tile ${question.shape}`;
      targetOutput.appendChild(tile);
    }
  }

  if (question.type === "grid") {
    for (let i = 0; i < question.count; i++) {
      const tile = document.createElement("div");
      tile.className = `output-tile ${question.shape}`;
      targetOutput.appendChild(tile);
    }
  }
}

function renderAnswerOptions(question) {
  question.options.forEach(function(option) {
    const button = document.createElement("button");

    button.className = "loop-answer";

    button.innerHTML = `
      <span class="code-tag">Loop code</span>
      <pre>${option.code}</pre>
    `;

    button.addEventListener("click", function() {
      checkAnswer(button, option);
    });

    answerOptions.appendChild(button);
  });
}

function checkAnswer(button, option) {
  const allButtons = document.querySelectorAll(".loop-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (option.correct) {
    score++;
    button.classList.add("correct");

    setGameMessage("Correct! The loop matches the output.", "correct");

    updateStats();

    setTimeout(nextQuestion, 900);
  } else {
    tries--;
    button.classList.add("wrong");
    setGameMessage("Not this one. Look carefully at the repeat number.", "incorrect");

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
    finalTitle.textContent = "Loop master!";
    finalText.textContent = "Amazing work. You understood almost every loop and matched the code to the correct output.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great looping!";
    finalText.textContent = "You did well. Keep practicing loops and repeated actions will become easy to read.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Loops take practice. Remember: the repeat number tells you how many times the action happens.";
  }

  resultSection.scrollIntoView({ behavior: "smooth" });
}

function updateStats() {
  // Stats are hidden, but the function stays so the game keeps working.
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

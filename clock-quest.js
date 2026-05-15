const startGameBtn = document.getElementById("startGameBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const levelSelect = document.getElementById("levelSelect");

const gameBoardSection = document.getElementById("gameBoardSection");
const resultSection = document.getElementById("resultSection");

const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNumber");
const triesText = document.getElementById("triesText");

const questionText = document.getElementById("questionText");
const questionHint = document.getElementById("questionHint");
const answerOptions = document.getElementById("answerOptions");
const gameMessage = document.getElementById("gameMessage");

const finalTitle = document.getElementById("finalTitle");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");

let score = 0;
let tries = 3;
let currentQuestion = 1;
let totalQuestions = 10;
let correctTime = null;
let allowedMinutes = [0, 30];

startGameBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

function startGame() {
  score = 0;
  tries = 3;
  currentQuestion = 1;

  if (levelSelect.value === "easy") {
    allowedMinutes = [0, 30];
  } else if (levelSelect.value === "medium") {
    allowedMinutes = [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55];
  } else {
    allowedMinutes = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
  }

  resultSection.style.display = "none";
  gameBoardSection.style.display = "block";

  updateStats();
  createQuestion();

  gameBoardSection.scrollIntoView({ behavior: "smooth" });
}

function createQuestion() {
  answerOptions.innerHTML = "";

  gameMessage.textContent = "Choose the clock that shows the correct time.";
  gameMessage.className = "game-message";

  correctTime = createRandomTime();

  questionText.textContent = formatTime(correctTime.hour, correctTime.minute);
  questionHint.textContent = timeToWords(correctTime.hour, correctTime.minute);

  const answerTimes = createAnswerOptions(correctTime);

  answerTimes.forEach(function(time) {
    const button = document.createElement("button");

    button.className = "clock-answer";

    const angles = getClockAngles(time.hour, time.minute);

    button.innerHTML = `
      <div 
        class="mini-clock" 
        style="--hour-angle: ${angles.hourAngle}deg; --minute-angle: ${angles.minuteAngle}deg;"
      >
        <div class="clock-number n12">12</div>
        <div class="clock-number n3">3</div>
        <div class="clock-number n6">6</div>
        <div class="clock-number n9">9</div>
        <div class="hour-hand"></div>
        <div class="minute-hand"></div>
        <div class="clock-center"></div>
      </div>

      <h4>${formatTime(time.hour, time.minute)}</h4>
    `;

    button.addEventListener("click", function() {
      checkAnswer(button, time);
    });

    answerOptions.appendChild(button);
  });
}

function createRandomTime() {
  const hour = randomNumber(1, 12);
  const minute = allowedMinutes[randomNumber(0, allowedMinutes.length - 1)];

  return {
    hour: hour,
    minute: minute
  };
}

function createAnswerOptions(correct) {
  const answers = [correct];

  while (answers.length < 4) {
    const wrong = createRandomTime();

    const alreadyExists = answers.some(function(item) {
      return item.hour === wrong.hour && item.minute === wrong.minute;
    });

    if (!alreadyExists) {
      answers.push(wrong);
    }
  }

  return shuffleArray(answers);
}

function checkAnswer(button, time) {
  const allButtons = document.querySelectorAll(".clock-answer");

  allButtons.forEach(function(item) {
    item.disabled = true;
  });

  if (isSameTime(time, correctTime)) {
    score++;
    button.classList.add("correct");

    gameMessage.textContent = "Correct! You found the right clock.";
    gameMessage.className = "game-message correct";

    updateStats();

    setTimeout(nextQuestion, 850);
  } else {
    tries--;
    button.classList.add("wrong");

    gameMessage.textContent = `Not this one. The correct time was ${formatTime(correctTime.hour, correctTime.minute)}.`;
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
    finalTitle.textContent = "Time master!";
    finalText.textContent = "Amazing work. You read almost every clock correctly and completed the quest.";
  } else if (score >= 6) {
    finalTitle.textContent = "Great quest!";
    finalText.textContent = "You did well. Keep practicing clocks and telling time will become easier.";
  } else {
    finalTitle.textContent = "Keep practicing!";
    finalText.textContent = "Reading clocks takes practice. Try again and find more correct times.";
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

function getClockAngles(hour, minute) {
  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const minuteAngle = minute * 6;

  return {
    hourAngle: hourAngle,
    minuteAngle: minuteAngle
  };
}

function formatTime(hour, minute) {
  const formattedMinute = minute < 10 ? "0" + minute : minute;
  return `${hour}:${formattedMinute}`;
}

function timeToWords(hour, minute) {
  if (minute === 0) {
    return `${numberToWord(hour)} o’clock`;
  }

  if (minute === 15) {
    return `Quarter past ${numberToWord(hour)}`;
  }

  if (minute === 30) {
    return `Half past ${numberToWord(hour)}`;
  }

  if (minute === 45) {
    const nextHour = hour === 12 ? 1 : hour + 1;
    return `Quarter to ${numberToWord(nextHour)}`;
  }

  return `${minute} minutes past ${numberToWord(hour)}`;
}

function numberToWord(number) {
  const words = {
    1: "one",
    2: "two",
    3: "three",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
    8: "eight",
    9: "nine",
    10: "ten",
    11: "eleven",
    12: "twelve"
  };

  return words[number];
}

function isSameTime(first, second) {
  return first.hour === second.hour && first.minute === second.minute;
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

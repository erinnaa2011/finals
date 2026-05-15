function initializeChallengeGame() {
  const page = document.querySelector(".cs-challenge-page");

  if (!page) {
    return;
  }

  const gameKey = page.dataset.game;

  const startGameBtn = document.getElementById("startGameBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const levelSelect = document.getElementById("levelSelect");

  const gameBoardSection = document.getElementById("gameBoardSection");
  const resultSection = document.getElementById("resultSection");

  const scoreText = document.getElementById("scoreText");
  const questionNumber = document.getElementById("questionNumber");
  const triesText = document.getElementById("triesText");

  const challengeTitle = document.getElementById("challengeTitle");
  const challengePrompt = document.getElementById("challengePrompt");
  const visualStage = document.getElementById("visualStage");
  const answerOptions = document.getElementById("answerOptions");
  const gameMessage = document.getElementById("gameMessage");

  const finalTitle = document.getElementById("finalTitle");
  const finalScore = document.getElementById("finalScore");
  const finalText = document.getElementById("finalText");

  const gameConfig = GAME_CONFIGS[gameKey];

  let score = 0;
  let tries = 3;
  let currentQuestion = 1;
  let totalQuestions = 10;
  let currentQuestionData = null;

  if (gameConfig && startGameBtn && playAgainBtn) {
    startGameBtn.addEventListener("click", startGame);
    playAgainBtn.addEventListener("click", startGame);
  }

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

    if (resultSection) {
      resultSection.style.display = "none";
    }

    if (gameBoardSection) {
      gameBoardSection.style.display = "block";
    }

    updateStats();
    createQuestion();

    if (gameBoardSection) {
      gameBoardSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  function createQuestion() {
    if (!gameConfig) {
      return;
    }

    answerOptions.innerHTML = "";
    visualStage.innerHTML = "";

    currentQuestionData = gameConfig.generateQuestion(levelSelect.value);

    challengeTitle.textContent = currentQuestionData.title;
    challengePrompt.textContent = currentQuestionData.prompt;

    renderVisual(currentQuestionData.visual);
    renderAnswerOptions(currentQuestionData);
    setGameMessage(currentQuestionData.hint || gameConfig.defaultMessage);
  }

  function renderVisual(visual) {
    visualStage.className = "visual-stage";

    if (visual.type === "route") {
      renderRouteVisual(visual);
      return;
    }

    if (visual.type === "code") {
      renderCodeVisual(visual);
      return;
    }

    if (visual.type === "sequence") {
      renderSequenceVisual(visual);
      return;
    }

    if (visual.type === "data") {
      renderDataVisual(visual);
      return;
    }

    if (visual.type === "scenario") {
      renderScenarioVisual(visual);
    }
  }

  function renderRouteVisual(visual) {
    visualStage.classList.add("route-stage");
    visualStage.style.gridTemplateColumns = `repeat(${visual.cols}, 58px)`;

    const pathSet = new Set(visual.path.map(function(cell) {
      return `${cell.row}-${cell.col}`;
    }));

    const blockSet = new Set((visual.blocks || []).map(function(cell) {
      return `${cell.row}-${cell.col}`;
    }));

    const startKey = `${visual.start.row}-${visual.start.col}`;
    const goalKey = `${visual.goal.row}-${visual.goal.col}`;

    for (let row = 0; row < visual.rows; row++) {
      for (let col = 0; col < visual.cols; col++) {
        const cell = document.createElement("div");
        const key = `${row}-${col}`;

        cell.className = "route-cell";

        if (pathSet.has(key)) {
          cell.classList.add("path");
          cell.textContent = ".";
        }

        if (blockSet.has(key)) {
          cell.className = "route-cell block";
          cell.textContent = "X";
        }

        if (key === startKey) {
          cell.className = "route-cell start";
          cell.textContent = "S";
        }

        if (key === goalKey) {
          cell.className = "route-cell goal";
          cell.textContent = "G";
        }

        visualStage.appendChild(cell);
      }
    }
  }

  function renderCodeVisual(visual) {
    visualStage.classList.add("code-stage");

    const card = document.createElement("div");
    card.className = "debug-code-card";

    const caption = document.createElement("div");
    caption.className = "debug-code-caption";
    caption.textContent = visual.caption;
    card.appendChild(caption);

    visual.lines.forEach(function(lineText, index) {
      const row = document.createElement("div");
      row.className = "debug-line";

      if (index === visual.bugLine) {
        row.classList.add("bug");
      }

      const number = document.createElement("div");
      number.className = "line-number";
      number.textContent = index + 1;

      const code = document.createElement("div");
      code.textContent = lineText;

      row.appendChild(number);
      row.appendChild(code);
      card.appendChild(row);
    });

    visualStage.appendChild(card);
  }

  function renderSequenceVisual(visual) {
    visualStage.classList.add("sequence-stage");

    const goal = document.createElement("div");
    goal.className = "sequence-goal";
    goal.textContent = visual.goal;

    const strip = document.createElement("div");
    strip.className = "sequence-strip";

    visual.steps.forEach(function(step) {
      const chip = document.createElement("div");
      chip.className = "sequence-step";
      chip.textContent = step;
      strip.appendChild(chip);
    });

    visualStage.appendChild(goal);
    visualStage.appendChild(strip);
  }

  function renderDataVisual(visual) {
    visualStage.classList.add("data-stage");

    const rule = document.createElement("div");
    rule.className = "sort-rule";
    rule.textContent = visual.rule;

    const chips = document.createElement("div");
    chips.className = "data-chip-list";

    visual.items.forEach(function(item) {
      const chip = document.createElement("div");
      chip.className = "data-chip";
      chip.textContent = item;
      chips.appendChild(chip);
    });

    const bucketGrid = document.createElement("div");
    bucketGrid.className = "data-bucket-grid";

    visual.buckets.forEach(function(bucket) {
      const card = document.createElement("div");
      card.className = "data-bucket";
      card.innerHTML = `<h4>${bucket}</h4><p>${visual.bucketHint}</p>`;
      bucketGrid.appendChild(card);
    });

    visualStage.appendChild(rule);
    visualStage.appendChild(chips);
    visualStage.appendChild(bucketGrid);
  }

  function renderScenarioVisual(visual) {
    visualStage.classList.add("scenario-stage");

    const card = document.createElement("div");
    card.className = "scenario-card";
    card.innerHTML = `<h3>${visual.title}</h3><p>${visual.description}</p>`;

    const tagWrap = document.createElement("div");
    tagWrap.className = "scenario-tags";

    visual.tags.forEach(function(tag) {
      const chip = document.createElement("div");
      chip.className = "scenario-tag";
      chip.textContent = tag;
      tagWrap.appendChild(chip);
    });

    card.appendChild(tagWrap);
    visualStage.appendChild(card);
  }

  function renderAnswerOptions(question) {
    question.options.forEach(function(option) {
      const button = document.createElement("button");
      button.className = "challenge-answer";
      button.dataset.correct = option.correct ? "true" : "false";

      if (question.optionStyle === "code") {
        button.innerHTML = `<span class="answer-tag">${question.answerTag}</span><pre>${escapeHtml(option.label)}</pre>`;
      } else if (question.optionStyle === "sequence") {
        button.innerHTML = `<span class="answer-tag">${question.answerTag}</span><div class="answer-sequence">${escapeHtml(option.label)}</div>`;
      } else {
        button.innerHTML = `<span class="answer-tag">${question.answerTag}</span><p>${escapeHtml(option.label)}</p>`;
      }

      button.addEventListener("click", function() {
        checkAnswer(button, option);
      });

      answerOptions.appendChild(button);
    });
  }

  function checkAnswer(button, option) {
    const allButtons = document.querySelectorAll(".challenge-answer");

    allButtons.forEach(function(item) {
      item.disabled = true;
    });

    if (option.correct) {
      score++;
      button.classList.add("correct");
      setGameMessage(currentQuestionData.successMessage, "correct");
      updateStats();
      setTimeout(nextQuestion, 950);
      return;
    }

    tries--;
    button.classList.add("wrong");

    const correctButton = answerOptions.querySelector('[data-correct="true"]');

    if (correctButton) {
      correctButton.classList.add("show-correct");
    }

    setGameMessage(currentQuestionData.failureMessage, "incorrect");
    updateStats();

    setTimeout(function() {
      if (tries <= 0) {
        showResult();
      } else {
        nextQuestion();
      }
    }, 1350);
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
    if (gameBoardSection) {
      gameBoardSection.style.display = "none";
    }

    if (resultSection) {
      resultSection.style.display = "block";
    }

    finalScore.textContent = `Score: ${score}/${totalQuestions}`;

    if (score >= 9) {
      finalTitle.textContent = gameConfig.resultTitles.top;
      finalText.textContent = gameConfig.resultTexts.top;
    } else if (score >= 6) {
      finalTitle.textContent = gameConfig.resultTitles.mid;
      finalText.textContent = gameConfig.resultTexts.mid;
    } else {
      finalTitle.textContent = gameConfig.resultTitles.low;
      finalText.textContent = gameConfig.resultTexts.low;
    }

    if (resultSection) {
      resultSection.scrollIntoView({ behavior: "smooth" });
    }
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
}

const GAME_CONFIGS = {
  "robot-route-planner": {
    defaultMessage: "Study the map and choose the route plan that reaches the goal.",
    resultTitles: {
      top: "Route master!",
      mid: "Smart routing!",
      low: "Keep planning!"
    },
    resultTexts: {
      top: "Amazing work. You read every path carefully and guided the robot with precise code.",
      mid: "You did well. Keep practicing movement commands and path planning.",
      low: "Route planning takes practice. Read the map slowly and count each move."
    },
    generateQuestion: generateRobotRouteQuestion
  },
  "debug-quest": {
    defaultMessage: "Look for the bug and choose the fix that makes the code work.",
    resultTitles: {
      top: "Debug master!",
      mid: "Nice fixing!",
      low: "Keep debugging!"
    },
    resultTexts: {
      top: "Amazing work. You spotted almost every bug and chose strong fixes.",
      mid: "You did well. Keep checking each line closely and you will debug even faster.",
      low: "Debugging takes practice. Read one line at a time and look for the detail that does not fit."
    },
    generateQuestion: generateDebugQuestQuestion
  },
  "algorithm-adventure": {
    defaultMessage: "Think about the correct order of steps before you choose the algorithm.",
    resultTitles: {
      top: "Algorithm ace!",
      mid: "Great planning!",
      low: "Keep sequencing!"
    },
    resultTexts: {
      top: "Amazing work. You chose strong step-by-step plans and sequenced them clearly.",
      mid: "You did well. Keep practicing order and your algorithms will feel natural.",
      low: "Algorithms are all about order. Slow down, think through the task, and try again."
    },
    generateQuestion: generateAlgorithmQuestion
  },
  "data-sort-dash": {
    defaultMessage: "Study the data, then choose the sorted result that matches the rule.",
    resultTitles: {
      top: "Data master!",
      mid: "Great sorting!",
      low: "Keep sorting!"
    },
    resultTexts: {
      top: "Amazing work. You organized the data with care and noticed the right patterns.",
      mid: "You did well. Keep comparing the items and the sort rules.",
      low: "Sorting data gets easier with practice. Check each item against the rule one at a time."
    },
    generateQuestion: generateDataSortQuestion
  },
  "ai-explorer": {
    defaultMessage: "Read the scenario carefully and choose the best AI idea.",
    resultTitles: {
      top: "AI explorer!",
      mid: "Thoughtful choice!",
      low: "Keep exploring!"
    },
    resultTexts: {
      top: "Amazing work. You made thoughtful choices about how AI can help and how people should guide it.",
      mid: "You did well. Keep thinking about patterns, examples, and safe human checking.",
      low: "AI concepts take practice. Focus on what AI can learn from examples and when people should review the results."
    },
    generateQuestion: generateAiExplorerQuestion
  }
};

function generateRobotRouteQuestion(level) {
  if (level === "easy") {
    const steps = randomNumber(3, 5);

    return createRouteQuestion({
      title: `Reach the goal in ${steps} moves`,
      prompt: "Follow the straight path from the start tile to the goal tile.",
      hint: "Count how many spaces the robot moves to the right.",
      successMessage: "Correct! That route reaches the goal.",
      failureMessage: "Not this one. Count the spaces and make sure every move goes right.",
      segments: [{ dir: "right", count: steps }],
      wrongSegments: [
        [{ dir: "right", count: steps - 1 }],
        [{ dir: "down", count: steps }],
        [{ dir: "right", count: steps + 1 }]
      ]
    });
  }

  if (level === "medium") {
    const rightMoves = randomNumber(2, 4);
    const downMoves = randomNumber(2, 3);
    const firstDirectionRight = Math.random() > 0.5;
    const segments = firstDirectionRight
      ? [{ dir: "right", count: rightMoves }, { dir: "down", count: downMoves }]
      : [{ dir: "down", count: downMoves }, { dir: "right", count: rightMoves }];

    return createRouteQuestion({
      title: "Plan the two-part route",
      prompt: "Choose the code that follows the path and turns at the correct time.",
      hint: "Read the route in order. The robot changes direction once.",
      successMessage: "Correct! The robot turns at exactly the right time.",
      failureMessage: "Not yet. One part of the route has the wrong count or direction.",
      segments: segments,
      wrongSegments: [
        [
          { dir: segments[0].dir, count: segments[0].count + 1 },
          { dir: segments[1].dir, count: segments[1].count }
        ],
        [
          { dir: segments[0].dir, count: segments[0].count },
          { dir: oppositeDirection(segments[1].dir), count: segments[1].count }
        ],
        [
          { dir: segments[1].dir, count: segments[1].count },
          { dir: segments[0].dir, count: segments[0].count }
        ]
      ]
    });
  }

  const firstMoves = randomNumber(2, 3);
  const middleMoves = randomNumber(2, 3);
  const lastMoves = randomNumber(2, 3);
  const segments = Math.random() > 0.5
    ? [
        { dir: "right", count: firstMoves },
        { dir: "down", count: middleMoves },
        { dir: "right", count: lastMoves }
      ]
    : [
        { dir: "down", count: firstMoves },
        { dir: "right", count: middleMoves },
        { dir: "down", count: lastMoves }
      ];

  return createRouteQuestion({
    title: "Solve the full robot route",
    prompt: "This route has three sections. Choose the command plan that matches all of them.",
    hint: "Break the route into three smaller paths before you choose the code.",
    successMessage: "Correct! You mapped the whole route.",
    failureMessage: "Not this route. Compare each segment one by one.",
    segments: segments,
    wrongSegments: [
      [
        { dir: segments[0].dir, count: segments[0].count },
        { dir: segments[1].dir, count: segments[1].count + 1 },
        { dir: segments[2].dir, count: segments[2].count }
      ],
      [
        { dir: segments[0].dir, count: segments[0].count },
        { dir: oppositeDirection(segments[1].dir), count: segments[1].count },
        { dir: segments[2].dir, count: segments[2].count }
      ],
      [
        { dir: segments[0].dir, count: segments[2].count },
        { dir: segments[1].dir, count: segments[1].count },
        { dir: segments[2].dir, count: segments[0].count }
      ]
    ]
  });
}

function createRouteQuestion(config) {
  const visual = buildRouteVisual(config.segments);
  const options = [{ label: buildRouteCode(config.segments), correct: true }];

  config.wrongSegments.forEach(function(segments) {
    options.push({
      label: buildRouteCode(segments),
      correct: false
    });
  });

  return {
    title: config.title,
    prompt: config.prompt,
    hint: config.hint,
    successMessage: config.successMessage,
    failureMessage: config.failureMessage,
    answerTag: "Code plan",
    optionStyle: "code",
    visual: {
      type: "route",
      rows: visual.rows,
      cols: visual.cols,
      path: visual.path,
      start: visual.start,
      goal: visual.goal,
      blocks: visual.blocks
    },
    options: shuffleArray(options)
  };
}

function buildRouteVisual(segments) {
  let row = 0;
  let col = 0;
  const path = [{ row: 0, col: 0 }];

  segments.forEach(function(segment) {
    for (let i = 0; i < segment.count; i++) {
      if (segment.dir === "right") {
        col++;
      } else if (segment.dir === "left") {
        col--;
      } else if (segment.dir === "down") {
        row++;
      } else {
        row--;
      }

      path.push({ row: row, col: col });
    }
  });

  const rows = path.map(function(cell) { return cell.row; });
  const cols = path.map(function(cell) { return cell.col; });
  const minRow = Math.min.apply(null, rows);
  const maxRow = Math.max.apply(null, rows);
  const minCol = Math.min.apply(null, cols);
  const maxCol = Math.max.apply(null, cols);
  const rowOffset = 1 - minRow;
  const colOffset = 1 - minCol;

  const normalizedPath = path.map(function(cell) {
    return {
      row: cell.row + rowOffset,
      col: cell.col + colOffset
    };
  });

  return {
    rows: maxRow - minRow + 3,
    cols: maxCol - minCol + 3,
    path: normalizedPath,
    start: normalizedPath[0],
    goal: normalizedPath[normalizedPath.length - 1],
    blocks: []
  };
}

function buildRouteCode(segments) {
  return segments.map(function(segment) {
    const action = `move ${segment.dir};`;

    if (segment.count === 1) {
      return action;
    }

    return `repeat ${segment.count} times {\n  ${action}\n}`;
  }).join("\n");
}

function generateDebugQuestQuestion(level) {
  if (level === "easy") {
    return cloneQuestion(pickRandom(DEBUG_EASY_QUESTIONS));
  }

  if (level === "medium") {
    return cloneQuestion(pickRandom(DEBUG_MEDIUM_QUESTIONS));
  }

  return cloneQuestion(pickRandom(DEBUG_HARD_QUESTIONS));
}

function generateAlgorithmQuestion(level) {
  const templates = level === "easy"
    ? ALGORITHM_EASY_TASKS
    : level === "medium"
      ? ALGORITHM_MEDIUM_TASKS
      : ALGORITHM_HARD_TASKS;

  const task = cloneQuestion(pickRandom(templates));
  const correct = buildSequenceLabel(task.correctSteps);

  return {
    title: task.title,
    prompt: task.prompt,
    hint: task.hint,
    successMessage: "Correct! That algorithm follows the steps in the right order.",
    failureMessage: "Not this sequence. Check which step should happen first and what must happen before the end.",
    answerTag: "Algorithm",
    optionStyle: "sequence",
    visual: {
      type: "sequence",
      goal: task.visualGoal,
      steps: shuffleArray(task.correctSteps.slice())
    },
    options: shuffleArray([
      { label: correct, correct: true },
      { label: buildSequenceLabel(swapSteps(task.correctSteps, 0, 1)), correct: false },
      { label: buildSequenceLabel(swapSteps(task.correctSteps, 1, 2)), correct: false },
      { label: buildSequenceLabel(moveLastStepEarlier(task.correctSteps)), correct: false }
    ])
  };
}

function generateDataSortQuestion(level) {
  const templates = level === "easy"
    ? DATA_EASY_SETS
    : level === "medium"
      ? DATA_MEDIUM_SETS
      : DATA_HARD_SETS;

  const dataSet = cloneQuestion(pickRandom(templates));
  const correctGroups = dataSet.groups;

  return {
    title: dataSet.title,
    prompt: dataSet.prompt,
    hint: dataSet.hint,
    successMessage: "Correct! That sorted result follows the data rule.",
    failureMessage: "Not this one. Check each item and see which bucket really matches.",
    answerTag: "Sorted data",
    optionStyle: "plain",
    visual: {
      type: "data",
      rule: dataSet.rule,
      items: dataSet.items,
      buckets: dataSet.buckets,
      bucketHint: dataSet.bucketHint
    },
    options: shuffleArray([
      {
        label: formatDataGroups(dataSet.buckets, correctGroups),
        correct: true
      },
      {
        label: formatDataGroups(dataSet.buckets, misplaceOneItem(correctGroups, dataSet.buckets)),
        correct: false
      },
      {
        label: formatDataGroups(dataSet.buckets, reverseBucketItems(correctGroups, dataSet.buckets)),
        correct: false
      },
      {
        label: formatDataGroups(dataSet.buckets, mixBucketItems(correctGroups, dataSet.buckets)),
        correct: false
      }
    ])
  };
}

function generateAiExplorerQuestion(level) {
  if (level === "easy") {
    return cloneQuestion(pickRandom(AI_EASY_QUESTIONS));
  }

  if (level === "medium") {
    return cloneQuestion(pickRandom(AI_MEDIUM_QUESTIONS));
  }

  return cloneQuestion(pickRandom(AI_HARD_QUESTIONS));
}

const DEBUG_EASY_QUESTIONS = [
  {
    title: "Fix the repeat count",
    prompt: "This program should draw 5 stars, but it only draws 4. Which change fixes the bug?",
    hint: "Look at the number in the loop.",
    successMessage: "Correct! Changing the repeat count fixes the bug.",
    failureMessage: "Not this fix. The bug is in how many times the loop runs.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 0,
      lines: [
        "repeat 4 times {",
        "  draw star;",
        "}"
      ]
    },
    options: [
      { label: "Change 4 to 5.", correct: true },
      { label: "Delete the draw star line.", correct: false },
      { label: "Change star to circle.", correct: false },
      { label: "Add another closing brace.", correct: false }
    ]
  },
  {
    title: "Fix the score update",
    prompt: "The score should go up by 3 points, not down. Which change fixes the code?",
    hint: "Check the math symbol.",
    successMessage: "Correct! The score now adds points instead of subtracting them.",
    failureMessage: "Not quite. The bug is the operator in the score line.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 0,
      lines: [
        "let score = 8 - 3;",
        "show(score);"
      ]
    },
    options: [
      { label: "Change - to +.", correct: true },
      { label: "Change 8 to 3.", correct: false },
      { label: "Delete show(score).", correct: false },
      { label: "Add another let.", correct: false }
    ]
  },
  {
    title: "Fix the robot move",
    prompt: "The robot needs to move right to the goal. Which change fixes the code?",
    hint: "Check the direction word.",
    successMessage: "Correct! The robot now moves toward the goal.",
    failureMessage: "Not this one. The direction command is the problem.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 1,
      lines: [
        "repeat 3 times {",
        "  move left;",
        "}"
      ]
    },
    options: [
      { label: "Change move left to move right.", correct: true },
      { label: "Change 3 to 1.", correct: false },
      { label: "Delete repeat.", correct: false },
      { label: "Add another move left.", correct: false }
    ]
  }
];

const DEBUG_MEDIUM_QUESTIONS = [
  {
    title: "Fix the square pattern",
    prompt: "The robot should make a square. Which fix adds the missing step?",
    hint: "A square needs both moving and turning.",
    successMessage: "Correct! The robot now turns after each side.",
    failureMessage: "Not this one. The loop is missing one important action.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 1,
      lines: [
        "repeat 4 times {",
        "  move forward;",
        "}"
      ]
    },
    options: [
      { label: "Add turn right; inside the loop.", correct: true },
      { label: "Change 4 to 8.", correct: false },
      { label: "Delete the loop.", correct: false },
      { label: "Add move backward; before the loop.", correct: false }
    ]
  },
  {
    title: "Fix the badge rule",
    prompt: "The program should show the badge when a score is 10 or more. Which change fixes it?",
    hint: "Look at the comparison on the if line.",
    successMessage: "Correct! The rule now includes a score of 10.",
    failureMessage: "Not this fix. The program should count 10 as enough.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 0,
      lines: [
        "if score > 10 {",
        "  show badge;",
        "}"
      ]
    },
    options: [
      { label: "Change > to >=.", correct: true },
      { label: "Change 10 to 100.", correct: false },
      { label: "Delete show badge.", correct: false },
      { label: "Move the badge line outside the if.", correct: false }
    ]
  },
  {
    title: "Fix the counter name",
    prompt: "The program should count blue blocks, but the variable name is wrong on one line. Which fix works?",
    hint: "Check the words in the total line.",
    successMessage: "Correct! The variable names now match.",
    failureMessage: "Not this one. One line is using the wrong variable word.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 1,
      lines: [
        "let blueBlocks = 6;",
        "let total = blueBlock + 2;",
        "show(total);"
      ]
    },
    options: [
      { label: "Change blueBlock to blueBlocks.", correct: true },
      { label: "Change 2 to 6.", correct: false },
      { label: "Delete show(total).", correct: false },
      { label: "Rename total to star.", correct: false }
    ]
  }
];

const DEBUG_HARD_QUESTIONS = [
  {
    title: "Fix the tile grid",
    prompt: "The pattern should have 2 rows of 4 tiles. Which change fixes the nested loop?",
    hint: "One loop controls rows and the other controls tiles in each row.",
    successMessage: "Correct! The nested loop now builds the full grid.",
    failureMessage: "Not yet. Check which repeat count belongs to rows and which belongs to tiles.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 1,
      lines: [
        "repeat 2 times {",
        "  repeat 3 times {",
        "    draw tile;",
        "  }",
        "  new line;",
        "}"
      ]
    },
    options: [
      { label: "Change the inner repeat from 3 to 4.", correct: true },
      { label: "Change the outer repeat from 2 to 1.", correct: false },
      { label: "Delete new line.", correct: false },
      { label: "Draw two tiles instead of one.", correct: false }
    ]
  },
  {
    title: "Fix the battery rule",
    prompt: "The robot should go charge when the battery is low. Which fix makes the rule correct?",
    hint: "Low battery means the number should be smaller, not larger.",
    successMessage: "Correct! The robot now charges when the battery is low.",
    failureMessage: "Not this one. Read the battery rule carefully.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 0,
      lines: [
        "if battery > 20 {",
        "  go charge;",
        "}"
      ]
    },
    options: [
      { label: "Change > to <.", correct: true },
      { label: "Change 20 to 200.", correct: false },
      { label: "Delete go charge.", correct: false },
      { label: "Move the charge line above the if.", correct: false }
    ]
  },
  {
    title: "Fix the path counter",
    prompt: "The program should count every path square. Which fix stops it from skipping the last square?",
    hint: "Look for the loop limit.",
    successMessage: "Correct! The loop now counts the full path.",
    failureMessage: "Not this fix. The bug is in the ending number of the loop.",
    answerTag: "Best fix",
    optionStyle: "plain",
    visual: {
      type: "code",
      caption: "Broken code",
      bugLine: 0,
      lines: [
        "repeat 5 times {",
        "  count square;",
        "}",
        "goal is on square 6;"
      ]
    },
    options: [
      { label: "Change 5 to 6.", correct: true },
      { label: "Delete the goal line.", correct: false },
      { label: "Replace count square with move.", correct: false },
      { label: "Add a second goal line.", correct: false }
    ]
  }
];

const ALGORITHM_EASY_TASKS = [
  {
    title: "Plant the seed in order",
    prompt: "Choose the algorithm that puts the gardening steps in the best order.",
    hint: "Think about what must happen before watering.",
    visualGoal: "Goal: plant a seed",
    correctSteps: [
      "Dig the hole",
      "Place the seed",
      "Cover it with soil",
      "Water the spot"
    ]
  },
  {
    title: "Pack the school bag",
    prompt: "Choose the algorithm that keeps the bag organized from start to finish.",
    hint: "Closing the bag should happen at the end.",
    visualGoal: "Goal: pack a school bag",
    correctSteps: [
      "Choose the books",
      "Place the books in the bag",
      "Add the water bottle",
      "Zip the bag closed"
    ]
  },
  {
    title: "Build the snack",
    prompt: "Choose the algorithm that makes the sandwich in the correct order.",
    hint: "You cannot close the sandwich before the filling goes in.",
    visualGoal: "Goal: make a sandwich",
    correctSteps: [
      "Place one slice of bread",
      "Add the filling",
      "Put the second slice on top",
      "Cut the sandwich"
    ]
  }
];

const ALGORITHM_MEDIUM_TASKS = [
  {
    title: "Deliver the robot package",
    prompt: "Choose the best algorithm to help the robot deliver the package.",
    hint: "The robot has to pick up the package before it can deliver it.",
    visualGoal: "Goal: deliver a package",
    correctSteps: [
      "Pick up the package",
      "Move to the blue door",
      "Place the package on the mat",
      "Return to the starting mark"
    ]
  },
  {
    title: "Launch the code test",
    prompt: "Choose the algorithm that tests a small program in the right order.",
    hint: "You should write the code before you run it.",
    visualGoal: "Goal: test a simple program",
    correctSteps: [
      "Write the code",
      "Run the program",
      "Read the output",
      "Fix mistakes if needed"
    ]
  },
  {
    title: "Create the poster",
    prompt: "Choose the algorithm that makes a neat class poster.",
    hint: "The title should come before the decorations.",
    visualGoal: "Goal: make a class poster",
    correctSteps: [
      "Write the title",
      "Add the key facts",
      "Draw the pictures",
      "Check the poster"
    ]
  }
];

const ALGORITHM_HARD_TASKS = [
  {
    title: "Find the library book",
    prompt: "Choose the best algorithm for finding the correct library book.",
    hint: "The decision step should happen before choosing the next shelf.",
    visualGoal: "Goal: find the right library book",
    correctSteps: [
      "Read the shelf label",
      "If the label matches, scan the titles",
      "If it does not match, move to the next shelf",
      "Take the correct book to the desk"
    ]
  },
  {
    title: "Solve the maze safely",
    prompt: "Choose the algorithm that handles the blocked path in the right order.",
    hint: "The turn happens only when the path is blocked.",
    visualGoal: "Goal: reach the maze exit",
    correctSteps: [
      "Move forward",
      "If the path is blocked, turn right",
      "Move forward again",
      "Stop at the exit"
    ]
  },
  {
    title: "Water the plants efficiently",
    prompt: "Choose the algorithm that repeats the same steps for each plant.",
    hint: "The repeat step should cover all plants before the task ends.",
    visualGoal: "Goal: water every plant",
    correctSteps: [
      "Repeat for each plant",
      "Check the soil",
      "Add water if the soil is dry",
      "Move to the next plant"
    ]
  }
];

const DATA_EASY_SETS = [
  {
    title: "Sort animals by home",
    prompt: "Choose the sorted result that follows the rule exactly.",
    hint: "Think about where each animal usually lives.",
    rule: "Sort the data by where the animal lives.",
    bucketHint: "Which items belong here?",
    buckets: ["Land", "Water"],
    items: ["cat", "fish", "dog", "crab", "horse", "shark"],
    groups: {
      Land: ["cat", "dog", "horse"],
      Water: ["fish", "crab", "shark"]
    }
  },
  {
    title: "Sort tools by job",
    prompt: "Choose the sorted data that matches the job of each tool.",
    hint: "Some tools are for typing and some are for listening.",
    rule: "Sort the data into input tools and output tools.",
    bucketHint: "Place each tool with its job.",
    buckets: ["Input", "Output"],
    items: ["keyboard", "monitor", "mouse", "speaker"],
    groups: {
      Input: ["keyboard", "mouse"],
      Output: ["monitor", "speaker"]
    }
  },
  {
    title: "Sort shapes by side count",
    prompt: "Choose the sorted result that follows the shape rule.",
    hint: "Triangles have 3 sides and squares have 4.",
    rule: "Sort the data into 3 sides and 4 sides.",
    bucketHint: "Check the side count.",
    buckets: ["3 sides", "4 sides"],
    items: ["triangle", "square", "triangle", "square"],
    groups: {
      "3 sides": ["triangle", "triangle"],
      "4 sides": ["square", "square"]
    }
  }
];

const DATA_MEDIUM_SETS = [
  {
    title: "Sort numbers by parity",
    prompt: "Choose the sorted result that groups the numbers correctly.",
    hint: "Even numbers can be split into pairs with nothing left over.",
    rule: "Sort the data into even numbers and odd numbers.",
    bucketHint: "Group the numbers carefully.",
    buckets: ["Even", "Odd"],
    items: ["2", "7", "4", "9", "6", "1"],
    groups: {
      Even: ["2", "4", "6"],
      Odd: ["7", "9", "1"]
    }
  },
  {
    title: "Sort weather data",
    prompt: "Choose the sorted result that follows the weather rule.",
    hint: "Sunny and rainy days do not belong in the same bucket.",
    rule: "Sort the data into sunny days and rainy days.",
    bucketHint: "Match each weather word to the right group.",
    buckets: ["Sunny", "Rainy"],
    items: ["clear", "storm", "drizzle", "bright", "showers", "sunny"],
    groups: {
      Sunny: ["clear", "bright", "sunny"],
      Rainy: ["storm", "drizzle", "showers"]
    }
  },
  {
    title: "Sort numbers by size",
    prompt: "Choose the sorted result that follows the size rule.",
    hint: "Numbers less than 10 belong in the smaller group.",
    rule: "Sort the data into less than 10 and 10 or more.",
    bucketHint: "Compare each number with 10.",
    buckets: ["Less than 10", "10 or more"],
    items: ["3", "11", "8", "14", "9", "12"],
    groups: {
      "Less than 10": ["3", "8", "9"],
      "10 or more": ["11", "14", "12"]
    }
  }
];

const DATA_HARD_SETS = [
  {
    title: "Sort school data by device type",
    prompt: "Choose the sorted result that follows the rule for computer devices.",
    hint: "Input devices send information in. Output devices send information out.",
    rule: "Sort the data into input, output, and storage devices.",
    bucketHint: "Use the device job to sort it.",
    buckets: ["Input", "Output", "Storage"],
    items: ["mouse", "monitor", "flash drive", "microphone", "printer", "hard drive"],
    groups: {
      Input: ["mouse", "microphone"],
      Output: ["monitor", "printer"],
      Storage: ["flash drive", "hard drive"]
    }
  },
  {
    title: "Sort science data by state",
    prompt: "Choose the sorted result that groups each material correctly.",
    hint: "Think about whether the material is a solid, liquid, or gas.",
    rule: "Sort the data into solids, liquids, and gases.",
    bucketHint: "Match each material to its state.",
    buckets: ["Solid", "Liquid", "Gas"],
    items: ["ice", "water", "steam", "rock", "juice", "air"],
    groups: {
      Solid: ["ice", "rock"],
      Liquid: ["water", "juice"],
      Gas: ["steam", "air"]
    }
  },
  {
    title: "Sort numbers by value range",
    prompt: "Choose the sorted result that follows the three-range rule.",
    hint: "Check whether each number is small, medium, or large.",
    rule: "Sort the data into 1-10, 11-20, and 21-30.",
    bucketHint: "Place each number in its range.",
    buckets: ["1-10", "11-20", "21-30"],
    items: ["4", "12", "23", "18", "29", "7"],
    groups: {
      "1-10": ["4", "7"],
      "11-20": ["12", "18"],
      "21-30": ["23", "29"]
    }
  }
];

const AI_EASY_QUESTIONS = [
  {
    title: "Choose the best AI helper",
    prompt: "A class wants a tool that learns from many flower photos and then sorts new flower photos. Which idea uses AI best?",
    hint: "Think about a system that learns patterns from examples.",
    successMessage: "Correct! AI can learn from labeled examples and sort new pictures.",
    failureMessage: "Not this one. The best choice uses examples to learn a pattern.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Flower photo sorter",
      description: "Students have many labeled flower photos and want the computer to sort new photos into the right flower groups.",
      tags: ["Patterns", "Photos", "Examples"]
    },
    options: [
      { label: "Train an AI with labeled flower photos, then let it sort new flower pictures.", correct: true },
      { label: "Ask the computer to guess without showing any examples first.", correct: false },
      { label: "Use a calculator to add the flower names together.", correct: false },
      { label: "Print every flower photo and sort them by hand only.", correct: false }
    ]
  },
  {
    title: "Choose the voice tool",
    prompt: "A student wants spoken words turned into text on the screen. Which tool is the best AI choice?",
    hint: "The tool needs to understand spoken language.",
    successMessage: "Correct! Speech recognition can turn spoken words into text.",
    failureMessage: "Not this one. The best tool needs to listen and recognize speech.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Voice to text",
      description: "The class is speaking ideas out loud and wants the computer to write the words on the screen.",
      tags: ["Speech", "Text", "Listening"]
    },
    options: [
      { label: "Use an AI speech recognition tool.", correct: true },
      { label: "Use a paint program to draw each word.", correct: false },
      { label: "Use a stopwatch to count the words.", correct: false },
      { label: "Use a speaker to play music.", correct: false }
    ]
  },
  {
    title: "Choose the recommendation idea",
    prompt: "A school library wants to suggest books that students may enjoy. Which idea fits AI best?",
    hint: "Think about using past choices to spot patterns.",
    successMessage: "Correct! AI can learn from past ratings and help recommend books.",
    failureMessage: "Not this one. The strongest choice learns from patterns in earlier choices.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Library helper",
      description: "The library has student ratings for many books and wants to suggest new books that match student interests.",
      tags: ["Books", "Ratings", "Patterns"]
    },
    options: [
      { label: "Use AI to learn from past ratings and suggest books to review with a librarian.", correct: true },
      { label: "Choose books by stacking them in the tallest pile.", correct: false },
      { label: "Only suggest the first book on every shelf.", correct: false },
      { label: "Ignore all student ratings and pick at random.", correct: false }
    ]
  }
];

const AI_MEDIUM_QUESTIONS = [
  {
    title: "Check the AI result",
    prompt: "An AI helper wrote a short science paragraph for a class project. What should students do next?",
    hint: "AI should help, but people still need to review the work.",
    successMessage: "Correct! People should always check important information.",
    failureMessage: "Not this one. Students should review AI work before using it.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Science project helper",
      description: "The AI generated a paragraph about planets. The class wants to use it in a project.",
      tags: ["Review", "Facts", "Human check"]
    },
    options: [
      { label: "Check the facts with a trusted source or teacher before using the paragraph.", correct: true },
      { label: "Assume every AI sentence is perfect and submit it right away.", correct: false },
      { label: "Delete the whole project and start over without reading it.", correct: false },
      { label: "Add random facts so it sounds longer.", correct: false }
    ]
  },
  {
    title: "Choose better training data",
    prompt: "An AI shape sorter keeps mixing up triangles and squares. Which idea would help it learn better?",
    hint: "AI needs clear labeled examples.",
    successMessage: "Correct! More labeled examples help the AI learn the difference.",
    failureMessage: "Not this choice. The AI needs better examples, not less information.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Shape sorter",
      description: "The AI has seen only a few shapes and now confuses triangles and squares.",
      tags: ["Training", "Examples", "Accuracy"]
    },
    options: [
      { label: "Show the AI many labeled triangles and squares from different sizes.", correct: true },
      { label: "Hide the labels so the AI never sees the answers.", correct: false },
      { label: "Teach the AI with pictures of animals instead.", correct: false },
      { label: "Tell the AI to guess faster without more examples.", correct: false }
    ]
  },
  {
    title: "Improve the examples",
    prompt: "A school AI camera learned from sunny playground photos, but now it misses objects on rainy days. What should happen next?",
    hint: "The AI needs examples from different situations.",
    successMessage: "Correct! Broader examples help the AI work in more conditions.",
    failureMessage: "Not this one. The AI needs more varied examples.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Playground camera",
      description: "The tool works well in bright sun but struggles when the weather changes.",
      tags: ["Examples", "Weather", "Improvement"]
    },
    options: [
      { label: "Add labeled photos from rainy, cloudy, and darker days.", correct: true },
      { label: "Use only the original sunny photos again and again.", correct: false },
      { label: "Remove all weather photos from training.", correct: false },
      { label: "Ask the camera to stop learning new patterns.", correct: false }
    ]
  }
];

const AI_HARD_QUESTIONS = [
  {
    title: "Choose the responsible recommendation plan",
    prompt: "A school wants AI to suggest books to students. Which plan is the most responsible?",
    hint: "Think about privacy and adult review.",
    successMessage: "Correct! Responsible AI uses helpful data and keeps people involved.",
    failureMessage: "Not this plan. The best choice protects students and includes human review.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Book recommendation system",
      description: "The school wants suggestions that match reading levels and interests while protecting student information.",
      tags: ["Privacy", "Review", "Recommendations"]
    },
    options: [
      { label: "Use reading levels and past ratings, protect student data, and let librarians review the suggestions.", correct: true },
      { label: "Share every student's private data with anyone so the AI has more information.", correct: false },
      { label: "Let the AI choose every book without any adult checking.", correct: false },
      { label: "Suggest the same book to every student no matter what they read.", correct: false }
    ]
  },
  {
    title: "Choose the safer robot helper",
    prompt: "A classroom robot uses AI to sort student projects. Which plan is safest?",
    hint: "The robot can help, but people should still make the final check.",
    successMessage: "Correct! Human review keeps the AI helper safe and useful.",
    failureMessage: "Not this one. The best plan keeps a person in charge of the final decision.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Project sorting robot",
      description: "The robot groups projects by topic, but some projects fit more than one topic.",
      tags: ["Sorting", "Review", "Decisions"]
    },
    options: [
      { label: "Let the AI suggest categories, then have a teacher review tricky projects.", correct: true },
      { label: "Trust every robot choice without checking any project.", correct: false },
      { label: "Throw away the projects the robot finds confusing.", correct: false },
      { label: "Mix all projects into one pile so the robot has no job.", correct: false }
    ]
  },
  {
    title: "Choose the fairer training plan",
    prompt: "An AI art helper learned from only one style of drawing. Which plan makes it more fair and useful?",
    hint: "A wider range of examples helps the AI understand more students.",
    successMessage: "Correct! Diverse examples help AI work better for more people.",
    failureMessage: "Not this choice. The AI should see a wider set of examples.",
    answerTag: "Best answer",
    optionStyle: "plain",
    visual: {
      type: "scenario",
      title: "Art helper",
      description: "The tool gives strong feedback on one drawing style but weak feedback on many others.",
      tags: ["Fairness", "Examples", "Improvement"]
    },
    options: [
      { label: "Train it with many labeled art styles from different students and review the feedback.", correct: true },
      { label: "Only use the same drawing style forever.", correct: false },
      { label: "Hide the labels so no one knows what style the drawing is.", correct: false },
      { label: "Ask the AI to judge art faster without better examples.", correct: false }
    ]
  }
];

function formatDataGroups(buckets, groups) {
  return buckets.map(function(bucket) {
    return `${bucket}: ${groups[bucket].join(", ")}`;
  }).join(" | ");
}

function misplaceOneItem(groups, buckets) {
  const copy = cloneQuestion(groups);
  const fromBucket = buckets[0];
  const toBucket = buckets[1];
  const item = copy[fromBucket].pop();
  copy[toBucket].push(item);
  return copy;
}

function reverseBucketItems(groups, buckets) {
  const copy = cloneQuestion(groups);

  if (buckets.length > 1) {
    const first = buckets[0];
    const second = buckets[1];
    const temp = copy[first];
    copy[first] = copy[second];
    copy[second] = temp;
  }

  return copy;
}

function mixBucketItems(groups, buckets) {
  const copy = cloneQuestion(groups);

  if (buckets.length > 2) {
    const firstBucket = buckets[0];
    const lastBucket = buckets[buckets.length - 1];
    const item = copy[lastBucket].shift();
    copy[firstBucket].push(item);
    return copy;
  }

  const first = buckets[0];
  const second = buckets[1];
  const moved = copy[second].shift();
  copy[first].push(moved);
  return copy;
}

function buildSequenceLabel(steps) {
  return steps.join(" -> ");
}

function swapSteps(steps, indexA, indexB) {
  const copy = steps.slice();
  const temp = copy[indexA];
  copy[indexA] = copy[indexB];
  copy[indexB] = temp;
  return copy;
}

function moveLastStepEarlier(steps) {
  const copy = steps.slice();
  const last = copy.pop();
  copy.splice(Math.max(1, copy.length - 1), 0, last);
  return copy;
}

function oppositeDirection(direction) {
  const pairs = {
    right: "left",
    left: "right",
    up: "down",
    down: "up"
  };

  return pairs[direction];
}

function cloneQuestion(value) {
  return JSON.parse(JSON.stringify(value));
}

function pickRandom(items) {
  return items[randomNumber(0, items.length - 1)];
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(array) {
  return array.sort(function() {
    return Math.random() - 0.5;
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

initializeChallengeGame();

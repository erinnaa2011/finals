const questions = [
  {
    title: "Question 1",
    text: "When you start something new, what do you usually do first?",
    answers: [
      {
        text: "I ask lots of questions",
        description: "I want to understand how everything works.",
        type: "thinker",
        icon: "bi-question-circle"
      },
      {
        text: "I start drawing or making ideas",
        description: "I like using my imagination first.",
        type: "creator",
        icon: "bi-brush"
      },
      {
        text: "I try it and learn while doing it",
        description: "I like jumping into the activity.",
        type: "explorer",
        icon: "bi-compass"
      },
      {
        text: "I ask a friend to do it with me",
        description: "I enjoy learning with other people.",
        type: "helper",
        icon: "bi-people"
      }
    ]
  },
  {
    title: "Question 2",
    text: "Which activity sounds the most fun to you?",
    answers: [
      {
        text: "Solving a mystery puzzle",
        description: "I like finding the correct answer.",
        type: "thinker",
        icon: "bi-puzzle"
      },
      {
        text: "Making a colorful poster",
        description: "I like creating something beautiful.",
        type: "creator",
        icon: "bi-palette"
      },
      {
        text: "Playing a learning game",
        description: "I like movement, action, and challenges.",
        type: "explorer",
        icon: "bi-controller"
      },
      {
        text: "Helping a classmate understand",
        description: "I like explaining and supporting others.",
        type: "helper",
        icon: "bi-heart"
      }
    ]
  },
  {
    title: "Question 3",
    text: "What do you do when something feels difficult?",
    answers: [
      {
        text: "I think carefully and try another way",
        description: "I like breaking the problem into steps.",
        type: "thinker",
        icon: "bi-lightbulb"
      },
      {
        text: "I imagine a new solution",
        description: "I like finding creative ways to solve it.",
        type: "creator",
        icon: "bi-stars"
      },
      {
        text: "I keep practicing until I get it",
        description: "I like learning by trying again.",
        type: "explorer",
        icon: "bi-arrow-repeat"
      },
      {
        text: "I talk to someone and learn together",
        description: "I like teamwork when things are hard.",
        type: "helper",
        icon: "bi-chat-dots"
      }
    ]
  },
  {
    title: "Question 4",
    text: "Your teacher gives you a project. What part do you enjoy most?",
    answers: [
      {
        text: "Planning the steps",
        description: "I like organizing the project first.",
        type: "thinker",
        icon: "bi-list-check"
      },
      {
        text: "Designing how it looks",
        description: "I like colors, pictures, and style.",
        type: "creator",
        icon: "bi-easel"
      },
      {
        text: "Testing it and improving it",
        description: "I like experimenting with ideas.",
        type: "explorer",
        icon: "bi-rocket"
      },
      {
        text: "Working with my group",
        description: "I like sharing ideas with others.",
        type: "helper",
        icon: "bi-person-hearts"
      }
    ]
  },
  {
    title: "Question 5",
    text: "Which place would you choose for learning?",
    answers: [
      {
        text: "A quiet desk with books",
        description: "I focus best when it is calm.",
        type: "thinker",
        icon: "bi-book"
      },
      {
        text: "An art corner with colors",
        description: "I like learning with pictures and creativity.",
        type: "creator",
        icon: "bi-pencil"
      },
      {
        text: "A game station with challenges",
        description: "I like learning when it feels active.",
        type: "explorer",
        icon: "bi-joystick"
      },
      {
        text: "A table with friends",
        description: "I like learning through discussion.",
        type: "helper",
        icon: "bi-people-fill"
      }
    ]
  },
  {
    title: "Question 6",
    text: "What makes you feel proud?",
    answers: [
      {
        text: "Understanding something hard",
        description: "I feel proud when I figure it out.",
        type: "thinker",
        icon: "bi-award"
      },
      {
        text: "Making something original",
        description: "I feel proud when my idea is unique.",
        type: "creator",
        icon: "bi-gem"
      },
      {
        text: "Finishing a big challenge",
        description: "I feel proud when I do not give up.",
        type: "explorer",
        icon: "bi-flag"
      },
      {
        text: "Being kind and helpful",
        description: "I feel proud when I help someone.",
        type: "helper",
        icon: "bi-heart-fill"
      }
    ]
  }
];

const results = {
  thinker: {
    title: "The Bright Thinker",
    icon: "bi-lightbulb",
    avatar: "images/the_bright_thinker.png",
    description:
      "You are curious, focused, and thoughtful. You like understanding how things work, solving problems step by step, and asking smart questions. You often notice details that other people miss, which helps you find clever solutions. When something is difficult, you do not like guessing quickly; you prefer to slow down, think carefully, and understand the reason behind the answer. You enjoy learning when there is a clear explanation, a simple plan, and enough time to focus. Your bright mind helps you connect ideas, solve puzzles, and keep improving little by little.",
    tips: [
      "Use checklists and simple plans before starting.",
      "Try puzzle games, logic problems, and reading challenges.",
      "Give yourself quiet time to think and finish carefully."
    ]
  },

  creator: {
    title: "The Creative Maker",
    icon: "bi-brush",
    avatar: "images/the_creative_maker.png",
    description:
      "You are imaginative, expressive, and full of ideas. You learn best when you can use colors, stories, pictures, designs, or your own creative style. You make learning feel alive because you enjoy turning simple information into something fun, beautiful, and original. Instead of only memorizing, you like creating something that shows what you understand. You may enjoy drawing notes, making posters, inventing characters, building projects, or explaining lessons through stories. Your creativity helps you see learning in a special way, and your ideas can inspire other people too.",
    tips: [
      "Use drawings, posters, and colorful notes.",
      "Turn lessons into stories, projects, or crafts.",
      "Try creative activities after learning a new topic."
    ]
  },

  explorer: {
    title: "The Brave Explorer",
    icon: "bi-compass",
    avatar: "images/the_brave_explorer.png",
    description:
      "You are active, brave, and adventurous. You learn best by trying things, playing games, testing ideas, and practicing until you improve. You enjoy challenges because they make learning feel exciting, like a mission or an adventure. You do not give up easily, even when something feels hard at first. Instead, you keep trying, moving, experimenting, and finding new ways to succeed. You may learn better when lessons include activities, games, movement, teamwork, or real-life examples. Your courage helps you explore new topics, make mistakes without fear, and grow stronger every time you try again.",
    tips: [
      "Use games and timed challenges to practice.",
      "Take small breaks and move while learning.",
      "Try experiments, activities, and hands-on tasks."
    ]
  },

  helper: {
    title: "The Kind Helper",
    icon: "bi-heart",
    avatar: "images/the_kind_helper.png",
    description:
      "You are caring, friendly, and supportive. You learn well with classmates, friends, teachers, or family because sharing ideas helps you understand better. You enjoy helping others, explaining things kindly, and making people feel included. You are good at listening, encouraging, and working as part of a team. Learning feels easier and more meaningful for you when there is kindness, discussion, and cooperation. You may understand a lesson better after talking about it or teaching it to someone else. Your kindness is a strength because it helps you build trust, friendships, and a positive learning space around you.",
    tips: [
      "Study with a partner or small group.",
      "Explain what you learned to someone else.",
      "Use teamwork activities and discussion questions."
    ]
  }
};

let currentIndex = 0;
let selectedAnswers = [];
let selectedType = null;

const startBtn = document.getElementById("startBtn");
const testSection = document.getElementById("testSection");
const resultSection = document.getElementById("resultSection");

const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answersGrid = document.getElementById("answersGrid");

const currentQuestion = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");
const progressBar = document.getElementById("progressBar");

const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const resultAvatar = document.getElementById("resultAvatar");
const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultTips = document.getElementById("resultTips");

totalQuestions.textContent = questions.length;

startBtn.addEventListener("click", function () {
  testSection.style.display = "block";
  resultSection.style.display = "none";
  testSection.scrollIntoView({ behavior: "smooth" });
  showQuestion();
});

function showQuestion() {
  const question = questions[currentIndex];

  questionTitle.textContent = question.title;
  questionText.textContent = question.text;
  currentQuestion.textContent = currentIndex + 1;

  const progress = ((currentIndex + 1) / questions.length) * 100;
  progressBar.style.width = progress + "%";

  answersGrid.innerHTML = "";

  question.answers.forEach(function (answer) {
    const card = document.createElement("div");
    card.className = "answer-card";

    if (selectedAnswers[currentIndex] === answer.type) {
      card.classList.add("selected");
      selectedType = answer.type;
    }

    card.innerHTML = `
      <div class="answer-icon">
        <i class="bi ${answer.icon}"></i>
      </div>
      <h4>${answer.text}</h4>
      <p>${answer.description}</p>
    `;

    card.addEventListener("click", function () {
      selectedType = answer.type;
      selectedAnswers[currentIndex] = answer.type;

      document.querySelectorAll(".answer-card").forEach(function (item) {
        item.classList.remove("selected");
      });

      card.classList.add("selected");
    });

    answersGrid.appendChild(card);
  });

  backBtn.style.visibility = currentIndex === 0 ? "hidden" : "visible";
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See my result" : "Next";
}

nextBtn.addEventListener("click", function () {
  if (!selectedAnswers[currentIndex]) {
    alert("Please choose one answer first.");
    return;
  }

  if (currentIndex < questions.length - 1) {
    currentIndex++;
    selectedType = selectedAnswers[currentIndex] || null;
    showQuestion();
  } else {
    showResult();
  }
});

backBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
    selectedType = selectedAnswers[currentIndex];
    showQuestion();
  }
});

function showResult() {
  const scores = {
    thinker: 0,
    creator: 0,
    explorer: 0,
    helper: 0
  };

  selectedAnswers.forEach(function (type) {
    scores[type]++;
  });

  let winner = "thinker";
  let highestScore = scores.thinker;

  for (let type in scores) {
    if (scores[type] > highestScore) {
      highestScore = scores[type];
      winner = type;
    }
  }

  const finalResult = results[winner];

  resultAvatar.src = finalResult.avatar;
  resultAvatar.alt = `${finalResult.title} avatar`;
  resultTitle.textContent = finalResult.title;
  resultDescription.textContent = finalResult.description;

  resultTips.innerHTML = "";

  finalResult.tips.forEach(function (tip) {
    const li = document.createElement("li");
    li.textContent = tip;
    resultTips.appendChild(li);
  });

  testSection.style.display = "none";
  resultSection.style.display = "block";
  resultSection.scrollIntoView({ behavior: "smooth" });
}

restartBtn.addEventListener("click", function () {
  currentIndex = 0;
  selectedAnswers = [];
  selectedType = null;

  resultSection.style.display = "none";
  testSection.style.display = "block";

  showQuestion();
  testSection.scrollIntoView({ behavior: "smooth" });
});

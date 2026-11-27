const questions = [
  {
    question: "Pakistan ka darul hukumat kaun sa hai?",
    options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
    answer: 2
  },
  {
    question: "HTML ka full form kya hai?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "None"
    ],
    answer: 0
  },
  {
    question: "2 + 2 × 3 = ?",
    options: ["12", "8", "10", "6"],
    answer: 1
  },
  {
    question: "CSS kis liye use hoti hai?",
    options: ["Database", "Styling", "Server", "Security"],
    answer: 1
  }
];

let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart");

function loadQuestion() {
  answered = false;
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.className = "option";
    btn.onclick = () => checkAnswer(btn, index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(btn, index) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[current].answer;
  const allOptions = document.querySelectorAll(".option");

  if (index === correctIndex) {
    btn.classList.add("correct");
    score++;
    scoreEl.textContent = "Score: " + score;
  } else {
    btn.classList.add("wrong");
    allOptions[correctIndex].classList.add("correct");
  }
}

nextBtn.onclick = () => {
  if (!answered) {
    alert("Pehle koi option select karein!");
    return;
  }
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  finalScoreEl.textContent = "Aapka score: " + score + " / " + questions.length;
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  scoreEl.textContent = "Score: 0";
  resultEl.classList.add("hidden");
  quizEl.classList.remove("hidden");
  loadQuestion();
};

loadQuestion();
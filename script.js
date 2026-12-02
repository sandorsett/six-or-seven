const questions = [
  { q: "How many sides does a hexagon have?", a: 6 },
  { q: "How many days are in a week?", a: 7 },
  { q: "How many strings does a standard guitar have?", a: 6 },
  { q: "How many colors are traditionally in a rainbow?", a: 7 },
  { q: "How many faces does a cube have?", a: 6 },
  { q: "How many continents are there?", a: 7 },
  { q: "How many natural notes are in a musical octave?", a: 7 },
  { q: "How many sides does a heptagon have?", a: 7 },
  { q: "How many wonders are in the ancient Seven Wonders?", a: 7 },
  { q: "What is the maximum number of dots on one face of a standard die?", a: 6 },
  { q: "How many zeros are in one million?", a: 6 },
  { q: "How many countries make up the United Arab Emirates?", a: 7 },
  { q: "How many hills is Rome traditionally said to be built on?", a: 7 },
  { q: "How many official languages does the United Nations have?", a: 6 },
  { q: "How many countries are in Central America?", a: 7 },
  { q: "How many stars are on the flag of Australia?", a: 6 },
  { q: "What is the atomic number of carbon?", a: 6 },
  { q: "What is the atomic number of nitrogen?", a: 7 },
  { q: "How many cervical vertebrae does a human have?", a: 7 },
  { q: "What is the pH of pure water at room temperature?", a: 7 },
  { q: "How many legs does a butterfly have?", a: 6 },
  { q: "How many players does a volleyball team have on court?", a: 6 },
  { q: "How many points is a touchdown worth in American football?", a: 6 },
  { q: "How many events are in a heptathlon?", a: 7 },
  { q: "How many ingredients are in a traditional pesto alla Genovese recipe?", a: 7 },
  { q: "How many stars make up the Big Dipper's main pattern?", a: 7 },
  { q: "What is the smallest perfect number?", a: 6 },
  { q: "What is the factorial of 3?", a: 6 },
];



// Elements
const questionEl = document.getElementById("question");
const countEl = document.getElementById("question-count");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const feedbackEl = document.getElementById("feedback");
const instructionEl = document.getElementById("instruction");
const eyebrowEl = document.getElementById("eyebrow");

const arena = document.getElementById("arena");
const resultScreen = document.getElementById("result-screen");

const leftButton = document.getElementById("left-button");
const rightButton = document.getElementById("right-button");
const playAgainButton = document.getElementById("play-again");

const resultEmoji = document.getElementById("result-emoji");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const finalScore = document.getElementById("final-score");

// Game state
let shuffledQuestions = [];
let currentQuestion = 0;
let score = 0;
let locked = false;
let feedbackTimer = null;

// Shuffle questions randomly
function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

// Start or restart game
function startGame() {
  clearTimeout(feedbackTimer);

  shuffledQuestions = shuffle(questions);
  currentQuestion = 0;
  score = 0;
  locked = false;

  arena.hidden = false;
  arena.classList.remove("correct", "wrong");
  resultScreen.hidden = true;

  scoreEl.textContent = "SCORE: 0";

  showQuestion();
}

// Display current question
function showQuestion() {
  const item = shuffledQuestions[currentQuestion];

  questionEl.textContent = item.q;

  countEl.textContent =
    `${currentQuestion + 1} / ${shuffledQuestions.length}`;

  scoreEl.textContent = `SCORE: ${score}`;

  progressEl.style.width =
    `${(currentQuestion / shuffledQuestions.length) * 100}%`;

  feedbackEl.textContent = "";
  instructionEl.textContent = "PICK YOUR ANSWER";
  eyebrowEl.textContent = "THE ULTIMATE TEST";

  arena.classList.remove("correct", "wrong");

  locked = false;
}

// Select an answer
function answer(selected) {
  if (locked) return;

  locked = true;

  const correct =
    selected === shuffledQuestions[currentQuestion].a;

  if (correct) {
    score++;
    arena.classList.add("correct");
    feedbackEl.textContent = "✓ CORRECT!";
    feedbackEl.style.color = "#00e5ff";
  } else {
    arena.classList.add("wrong");
    feedbackEl.textContent =
      `✗ WRONG! IT WAS ${shuffledQuestions[currentQuestion].a}`;
    feedbackEl.style.color = "#ff3c8e";
  }

  instructionEl.textContent = correct ? "YOU GOT IT!" : "BETTER LUCK NEXT TIME";

  scoreEl.textContent = `SCORE: ${score}`;

  feedbackTimer = setTimeout(() => {
    currentQuestion++;

    if (currentQuestion < shuffledQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 850);
}

// Show final results
function showResults() {
  arena.hidden = true;
  resultScreen.hidden = false;

  progressEl.style.width = "100%";

  finalScore.textContent =
    `${score} / ${shuffledQuestions.length}`;

  const percentage = (score / shuffledQuestions.length) * 100;

  if (percentage === 100) {
    resultEmoji.textContent = "🗣️🔥";
    resultTitle.textContent = "ABSOLUTE GENIUS";
    resultMessage.textContent = "100%. YOU KNOW BALL.";
  } else if (percentage >= 80) {
    resultEmoji.textContent = "👑";
    resultTitle.textContent = "CERTIFIED LEGEND";
    resultMessage.textContent = "Almost perfect. Respect.";
  } else if (percentage >= 50) {
    resultEmoji.textContent = "🗿";
    resultTitle.textContent = "NOT BAD";
    resultMessage.textContent = "You have potential.";
  } else {
    resultEmoji.textContent = "💀";
    resultTitle.textContent = "BRO...";
    resultMessage.textContent = "The 6-7 has defeated you.";
  }
}

// Event listeners
leftButton.addEventListener("click", () => answer(6));
rightButton.addEventListener("click", () => answer(7));

playAgainButton.addEventListener("click", startGame);

// Keyboard controls
document.addEventListener("keydown", (event) => {
  if (resultScreen.hidden === false) {
    if (event.key === "Enter" || event.key === " ") {
      startGame();
    }
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "6") {
    answer(6);
  }

  if (event.key === "ArrowRight" || event.key === "7") {
    answer(7);
  }
});

// Launch!
startGame();

// ===============================
// SCRIPT GAME SISWA
// ===============================

const SCORE_PER_CORRECT = 100;
const LOCAL_STORAGE_KEY = "hasilKuisMufrodatHewan";

const screens = {
  start: document.getElementById("start-screen"),
  name: document.getElementById("name-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const goNameBtn = document.getElementById("go-name-btn");
const backStartBtn = document.getElementById("back-start-btn");
const startQuizBtn = document.getElementById("start-quiz-btn");
const studentNameInput = document.getElementById("student-name");
const nameWarning = document.getElementById("name-warning");
const studentDisplay = document.getElementById("student-display");
const scoreDisplay = document.getElementById("score-display");
const questionNumber = document.getElementById("question-number");
const timerDisplay = document.getElementById("timer-display");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const answerArea = document.getElementById("answer-area");
const feedbackBox = document.getElementById("feedback-box");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

let studentName = "";
let currentQuestionIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let score = 0;
let selected = false;
let startTime = 0;
let timerInterval = null;

function showScreen(screenName) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[screenName].classList.add("active");
}

function formatSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timerDisplay.textContent = formatSeconds(elapsed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  return elapsed;
}

function startQuiz() {
  studentName = studentNameInput.value.trim();

  if (studentName.length < 2) {
    nameWarning.textContent = "Nama harus diisi minimal 2 huruf.";
    return;
  }

  nameWarning.textContent = "";
  currentQuestionIndex = 0;
  correctCount = 0;
  wrongCount = 0;
  score = 0;
  selected = false;

  studentDisplay.textContent = `Nama: ${studentName}`;
  scoreDisplay.textContent = `Skor: ${score}`;
  timerDisplay.textContent = "00:00";

  showScreen("quiz");
  startTimer();
  renderQuestion();
}

function renderQuestion() {
  selected = false;
  feedbackBox.className = "feedback-box hidden";
  feedbackBox.textContent = "";
  nextBtn.classList.add("hidden");
  answerArea.innerHTML = "";

  const item = QUESTIONS[currentQuestionIndex];
  const number = currentQuestionIndex + 1;

  questionNumber.textContent = `Soal ${number} dari ${QUESTIONS.length}`;
  progressBar.style.width = `${(currentQuestionIndex / QUESTIONS.length) * 100}%`;
  questionText.textContent = item.question;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.innerHTML = `<span class="answer-label">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    button.addEventListener("click", () => checkAnswer(index, button));
    answerArea.appendChild(button);
  });
}

function checkAnswer(answerIndex, clickedButton) {
  if (selected) return;

  selected = true;
  const item = QUESTIONS[currentQuestionIndex];
  const buttons = document.querySelectorAll(".answer-btn");
  const isCorrect = answerIndex === item.correctIndex;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correctIndex) button.classList.add("correct");
  });

  if (isCorrect) {
    correctCount += 1;
    score += SCORE_PER_CORRECT;
    feedbackBox.className = "feedback-box correct";
    feedbackBox.textContent = `Benar! ${item.explanation}`;
  } else {
    wrongCount += 1;
    clickedButton.classList.add("wrong");
    feedbackBox.className = "feedback-box wrong";
    feedbackBox.textContent = `Belum tepat. ${item.explanation}`;
  }

  scoreDisplay.textContent = `Skor: ${score}`;
  nextBtn.textContent = currentQuestionIndex === QUESTIONS.length - 1 ? "Lihat Hasil" : "Soal Berikutnya";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if (currentQuestionIndex < QUESTIONS.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function getMotivation(finalScore) {
  const maximumScore = QUESTIONS.length * SCORE_PER_CORRECT;
  const percentage = (finalScore / maximumScore) * 100;

  if (percentage >= 85) return "Luar biasa! Kamu sudah sangat mengenal mufrodat hewan.";
  if (percentage >= 70) return "Bagus! Terus ulangi kosakata agar makin lancar.";
  if (percentage >= 50) return "Tetap semangat! Kamu sudah berusaha dengan baik.";
  return "Jangan menyerah. Coba baca ulang mufrodat hewan, lalu main lagi.";
}

async function finishQuiz() {
  const elapsedSeconds = stopTimer();
  progressBar.style.width = "100%";

  const result = {
    studentName,
    score,
    correctCount,
    wrongCount,
    totalQuestions: QUESTIONS.length,
    timeInSeconds: elapsedSeconds,
    timeText: formatSeconds(elapsedSeconds),
    createdAt: new Date().toISOString()
  };

  document.getElementById("result-name").textContent = studentName;
  document.getElementById("result-correct").textContent = correctCount;
  document.getElementById("result-wrong").textContent = wrongCount;
  document.getElementById("result-score").textContent = score;
  document.getElementById("result-time").textContent = formatSeconds(elapsedSeconds);
  document.getElementById("motivation").textContent = getMotivation(score);

  showScreen("result");
  await saveResult(result);
}

function saveToLocalStorage(result) {
  const oldData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
  oldData.push(result);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(oldData));
}

async function saveResult(result) {
  const saveStatus = document.getElementById("save-status");

  try {
    if (db) {
      await db.collection(FIREBASE_COLLECTION).add(result);
      saveStatus.textContent = "Hasil tersimpan online di Firebase.";
    } else {
      saveToLocalStorage(result);
      saveStatus.textContent = "Hasil tersimpan di demo lokal browser ini.";
    }
  } catch (error) {
    console.warn("Gagal menyimpan ke Firebase. Data disimpan lokal.", error);
    saveToLocalStorage(result);
    saveStatus.textContent = "Firebase gagal tersambung. Hasil disimpan lokal.";
  }
}

goNameBtn.addEventListener("click", () => showScreen("name"));
backStartBtn.addEventListener("click", () => showScreen("start"));
startQuizBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => location.reload());

studentNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") startQuiz();
});

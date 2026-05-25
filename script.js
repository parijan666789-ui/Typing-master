const textDisplay = document.getElementById("textDisplay");
const inputText = document.getElementById("inputText");
const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const restartBtn = document.getElementById("restartBtn");
const levelSelect = document.getElementById("level");

let timeLeft = 300;
let timerStarted = false;
let interval;

const texts = {
  easy: "Typing is a good skill for students and developers.",
  
  medium: "Practice every day to improve your typing speed and accuracy in professional work environments.",
  
  hard: "Modern software engineering requires developers to write efficient code quickly while maintaining high accuracy and productivity."
};

let currentText = texts.easy;

function loadText() {
  textDisplay.innerHTML = "";

  currentText.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    textDisplay.appendChild(span);
  });
}

loadText();

function startTimer() {
  interval = setInterval(() => {
    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerElement.innerText =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 0) {
      clearInterval(interval);
      inputText.disabled = true;
      alert("Time Over!");
    }

  }, 1000);
}

inputText.addEventListener("input", () => {

  if (!timerStarted) {
    startTimer();
    timerStarted = true;
  }

  const typedText = inputText.value;
  const spans = textDisplay.querySelectorAll("span");

  let correct = 0;

  spans.forEach((span, index) => {

    const typedChar = typedText[index];

    if (typedChar == null) {
      span.classList.remove("correct", "wrong");
    }
    else if (typedChar === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("wrong");
      correct++;
    }
    else {
      span.classList.add("wrong");
      span.classList.remove("correct");
    }

  });

  // Accuracy
  let accuracy = Math.floor((correct / typedText.length) * 100);

  if (typedText.length === 0) {
    accuracy = 100;
  }

  accuracyElement.innerText = accuracy;

  // WPM
  let words = typedText.trim().split(" ").length;
  let minutesPassed = (300 - timeLeft) / 60;

  let wpm = Math.floor(words / minutesPassed);

  if (!isFinite(wpm)) {
    wpm = 0;
  }

  wpmElement.innerText = wpm;

});

restartBtn.addEventListener("click", () => {

  clearInterval(interval);

  timeLeft = 300;
  timerStarted = false;

  timerElement.innerText = "05:00";

  inputText.value = "";
  inputText.disabled = false;

  accuracyElement.innerText = "100";
  wpmElement.innerText = "0";

  currentText = texts[levelSelect.value];

  loadText();

});

levelSelect.addEventListener("change", () => {

  currentText = texts[levelSelect.value];

  loadText();

  inputText.value = "";

});
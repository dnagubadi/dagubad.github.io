
"use strict";

const DIGIT_COUNT = 10;

// Get elements from the HTML
const question = document.getElementById("question");
const attempts = document.getElementById("attempts");
const digits = document.querySelectorAll(".digit");

const yes = document.getElementById("btn-yes");
const no = document.getElementById("btn-no");
const other = document.getElementById("btn-other");
const restart = document.getElementById("btn-restart");

// Game variables
let mode = "full";
let number = [];
let cursor = 0;
let attemptCount = 0;

// Generate a random digit
function randomDigit() {
  return Math.floor(Math.random() * 10);
}

// Update the attempt counter
function renderAttempts() {
  attempts.textContent = String(attemptCount).padStart(6, "0");
}

// Update the digit boxes
function renderDigits() {
  for (let i = 0; i < DIGIT_COUNT; i++) {
    digits[i].textContent = number[i] === null ? "–" : number[i];

    digits[i].classList.toggle(
      "is-ringed",
      mode === "digit" && i === cursor
    );

    digits[i].classList.toggle(
      "is-locked",
      mode === "found" || (mode === "digit" && i < cursor)
    );
  }
}

// Show or hide buttons
function setButtons() {
  yes.hidden = mode === "found";
  no.hidden = mode === "found";
  other.hidden = mode !== "full";
  restart.hidden = mode !== "found";

  no.textContent = mode === "digit" ? "No, roll again" : "No";
}

// Fill all boxes with random digits
function rollAll() {
  for (let i = 0; i < DIGIT_COUNT; i++) {
    number[i] = randomDigit();
  }
  renderDigits();
}

// Ask about the current digit
function askDigit() {
  let article = number[cursor] === 8 ? "an" : "a";

  question.textContent = `Is digit ${cursor + 1} ${article} ${number[cursor]}?`;
}

// Start the full number guessing
function startFull() {
  mode = "full";
  cursor = 0;
  number = [];

  for (let i = 0; i < DIGIT_COUNT; i++) {
    number.push(null);
  }

  question.textContent = "Is this your phone number?";
  setButtons();
  rollAll();
}

// User says no to the full number
function rejectFull() {
  attemptCount++;
  renderAttempts();
  rollAll();
}

// Switch to guessing one digit at a time
function startDigitMode() {
  mode = "digit";
  cursor = 0;

  number = [];

  for (let i = 0; i < DIGIT_COUNT; i++) {
    number.push(null);
  }

  number[cursor] = randomDigit();

  setButtons();
  renderDigits();
  askDigit();
}

// User says no to a digit
function rejectDigit() {
  attemptCount++;
  renderAttempts();

  number[cursor] = randomDigit();

  renderDigits();
  askDigit();
}

// User says yes to a digit
function acceptDigit() {
  cursor++;

  if (cursor === DIGIT_COUNT) {
    found();
  } else {
    number[cursor] = randomDigit();
    renderDigits();
    askDigit();
  }
}

// Finish the game
function found() {
  mode = "found";
  question.textContent = "We found you. We always do.";

  setButtons();
  renderDigits();
}

// Button events
yes.addEventListener("click", function() {
  if (mode === "digit") {
    acceptDigit();
  } else {
    found();
  }
});

no.addEventListener("click", function() {
  if (mode === "digit") {
    rejectDigit();
  } else {
    rejectFull();
  }
});

other.addEventListener("click", startDigitMode);
restart.addEventListener("click", startFull);

// Start the page
renderAttempts();
startFull();

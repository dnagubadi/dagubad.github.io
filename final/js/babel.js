
//intialize page and js variables
const questionText = document.getElementById("question");
const attemptCounter = document.getElementById("attempts");
const digitBoxes = document.querySelectorAll(".digit");

const yesButton = document.getElementById("btn-yes");
const noButton = document.getElementById("btn-no");
const anotherWayButton = document.getElementById("btn-other");
const restartButton = document.getElementById("btn-restart");

let gameMode = "genFullNumber";
let guessedNumber = randomPhoneNumber();
let numberIndex = 0;
let attemptCount = 0;

function randomDigit() {
  return Math.floor(Math.random() * 10);
}

function randomPhoneNumber() {
  return Array.from({ length: 10 }, randomDigit);
}

//read the page, and write based on what state its in
function render() {
  attemptCounter.textContent = attemptCount;

  for (let i = 0; i < digitBoxes.length; i++) {
    const digitBox = digitBoxes[i];
    digitBox.textContent = guessedNumber[i] ?? "–";
    digitBox.classList.remove("is-ringed");

    if (gameMode === "found" || (gameMode === "genDigit" && i < numberIndex)) {
      digitBox.classList.add("is-locked");
    } else {
      digitBox.classList.remove("is-locked");
    }
  }

  if (gameMode === "genDigit") {
    digitBoxes[numberIndex].classList.add("is-ringed");
  }

  yesButton.hidden = gameMode === "found";
  noButton.hidden = gameMode === "found";
  anotherWayButton.hidden = gameMode === "genDigit";
  restartButton.hidden = gameMode !== "found";

  if (gameMode === "genFullNumber") {
    questionText.textContent = "Is this your phone number?";
  } else if (gameMode === "genDigit") {
    let currentDigit = guessedNumber[numberIndex];
    let currentBox = numberIndex + 1;
    questionText.textContent = "Is digit " + currentBox + " A " + guessedNumber[numberIndex];
  } else {
    questionText.textContent = "We found you. We always do.";
  }
}

//on interaction
yesButton.addEventListener("click", function () {
  if (gameMode === "genDigit" && numberIndex < 9) {
    numberIndex++;
    guessedNumber[numberIndex] = randomDigit();
  } else {
    gameMode = "found";
  }
  render();
});

noButton.addEventListener("click", function () {
  attemptCount++;
  if (gameMode === "genDigit") {
    guessedNumber[numberIndex] = randomDigit();
  } else {
    guessedNumber = randomPhoneNumber();
  }
  render();
});

anotherWayButton.addEventListener("click", function () {
  gameMode = "genDigit";
  numberIndex = 0;
  guessedNumber = [randomDigit()];
  render();
});

restartButton.addEventListener("click", function () {
  gameMode = "genFullNumber";
  guessedNumber = randomPhoneNumber();
  render();
});

render();

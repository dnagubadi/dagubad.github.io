const question = document.getElementById("question");
const attempts = document.getElementById("attempts");
const digits = document.querySelectorAll(".digit");

const yes = document.getElementById("btn-yes");
const no = document.getElementById("btn-no");
const other = document.getElementById("btn-other");
const restart = document.getElementById("btn-restart");

let mode = "full";
let number = [];
let cursor = 0;
let count = 0;

function randomDigit() {
  return Math.floor(Math.random() * 10);
}

function randomNumber() {
  return Array.from({ length: 10 }, randomDigit);
}

function render() {
  attempts.textContent = String(count).padStart(6, "0");

  digits.forEach(function (box, i) {
    box.textContent = number[i] ?? "–";
    box.classList.toggle("is-ringed", mode === "digit" && i === cursor);
    box.classList.toggle("is-locked", mode === "found" || (mode === "digit" && i < cursor));
  });

  yes.hidden = mode === "found";
  no.hidden = mode === "found";
  other.hidden = mode !== "full";
  restart.hidden = mode !== "found";

  if (mode === "full") {
    question.textContent = "Is this your phone number?";
  } else if (mode === "digit") {
    const article = number[cursor] === 8 ? "an" : "a";
    question.textContent = `Is digit ${cursor + 1} ${article} ${number[cursor]}?`;
  } else {
    question.textContent = "We found you. We always do.";
  }
}

yes.addEventListener("click", function () {
  if (mode === "digit" && cursor < 9) {
    cursor++;
    number[cursor] = randomDigit();
  } else {
    mode = "found";
  }
  render();
});

no.addEventListener("click", function () {
  count++;
  if (mode === "digit") {
    number[cursor] = randomDigit();
  } else {
    number = randomNumber();
  }
  render();
});

other.addEventListener("click", function () {
  mode = "digit";
  cursor = 0;
  number = [randomDigit()];
  render();
});

restart.addEventListener("click", function () {
  mode = "full";
  number = randomNumber();
  render();
});

number = randomNumber();
render();

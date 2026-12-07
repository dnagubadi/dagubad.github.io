// ICA11: Silly story generator (MDN), with a new pulp mystery story.

// Complete variable definitions and random function

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

// Raw text strings

const characters = ["Detective Rosa Vex", "the Velvet Mongoose", "Big Lou Marconi"];
const places = [
  "the all-night laundromat on 9th Street",
  "the abandoned wax museum",
  "the rooftop of the Hotel Paradiso",
];
const events = [
  "a getaway car full of rubber chickens peeled off into the fog",
  "the wax figure of the mayor sneezed",
  "a briefcase hit the floor and burst open with confetti",
];

// Return random story string

function returnRandomStoryString() {
  const randomCharacter = randomValueFromArray(characters);
  const randomPlace = randomValueFromArray(places);
  const randomEvent = randomValueFromArray(events);

  let storyText = `It was 94 Fahrenheit on the night of the heist, so ${randomCharacter} slipped out of the safehouse in a borrowed trench coat. At ${randomPlace}, the lights flickered, a cat yowled somewhere, and ${randomEvent}. Bob watched the whole thing from a corner booth and never looked up from his pie. Nobody else said a word, though: ${randomCharacter} weighs 300 pounds, and nobody in this town argues with a sweaty detective.`;

  return storyText;
}

// Event listener and generate function

generateBtn.addEventListener("click", generateStory);

function generateStory() {
  let newStory = returnRandomStoryString();

  if (customName.value !== "") {
    const name = customName.value;
    newStory = newStory.replace("Bob", name);
  }

  if (document.getElementById("uk").checked) {
    const weight = `${Math.round(300 / 14)} stone`;
    const temperature = `${Math.round((94 - 32) * (5 / 9))} Celsius`;
    newStory = newStory.replace("300 pounds", weight);
    newStory = newStory.replace("94 Fahrenheit", temperature);
  }

  story.textContent = newStory;
  story.style.visibility = "visible";
}

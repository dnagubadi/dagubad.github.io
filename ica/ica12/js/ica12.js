
const newQuoteButton = document.querySelector("#js-new-quote");
const answerButton = document.querySelector("#js-tweet");
const endpoint = "https://trivia.cyberwisp.com/getrandomchristmasquestion";

newQuoteButton.addEventListener("click", getQuote);
answerButton.addEventListener("click", displayAnswer);
let answerText = "";

async function getQuote() {
    console.log("Button clicked!");

    try {
        const response = await fetch(endpoint);
        

        if (!response.ok) {
            throw new Error("Unable to fetch trivia question");
        }

        const data = await response.json();
        answerText = data.answer;
        

        console.log(data);

        displayQuote(data);
        

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong getting your trivia question!");
    }
}

function displayQuote(data) {
    document.querySelector("#js-quote-text").textContent = data.question;
    document.querySelector("#js-answer-text").textContent = "";


}
function displayAnswer(data){
    document.querySelector("#js-answer-text").textContent = answerText;
}

getQuote();

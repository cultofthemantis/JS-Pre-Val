let wisdom;
let answers;
const question = document.getElementById("question");
const knowledgeBtn = document.getElementById("knowledgeBtn");
const ballAnswer = document.getElementById("ballAnswer");
const userQuestion = document.getElementById("userQuestion");



const response = await fetch("../data/ball.json");
const data = await response.json();
answers = data.answers;
console.log(answers[wisdom]);


//wouldnt work unless it was an async function cause data variables were inaccessible in the getdata function
knowledgeBtn.addEventListener("click", function () {
    fetch("../data/ball.json");
    answers = data.answers;
    wisdom = Math.floor(Math.random() * answers.length);
  userQuestion.textContent = "You asked: " + `${question.value}`;
  ballAnswer.innerHTML = "<h1>The Great 8-Ball proclaims:<h1><br> " + answers[wisdom];
});

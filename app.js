const homeScore = document.getElementById("home-score");
const visitorScore = document.getElementById("visitor-score");
const resetButton = document.getElementById("reset-button");
const homeScore1 = document.getElementById("home-score1");
const homeScore2 = document.getElementById("home-score2");
const homeScore3 = document.getElementById("home-score3");
const visScore1 = document.getElementById("vis-score1");
const visScore2 = document.getElementById("vis-score2");
const visScore3 = document.getElementById("vis-score3");

let homePoints = 0;
let visitPoints = 0;

resetButton.addEventListener("click", () => {
    homePoints = 0;
    visitPoints = 0;
    homeScore.textContent = 0;
    visitorScore.textContent = 0;
});

homeScore1.addEventListener("click", () => {
    homePoints += 1;
    homeScore.textContent = homePoints;
});
homeScore2.addEventListener("click", () => {
    homePoints += 2;
    homeScore.textContent = homePoints;
});
homeScore3.addEventListener("click", () => {
    homePoints += 3;
    homeScore.textContent = homePoints;
});

visScore1.addEventListener("click", () => {
    visitPoints += 1;
    visitorScore.textContent = visitPoints;
});
visScore2.addEventListener("click", () => {
    visitPoints += 2;
    visitorScore.textContent = visitPoints;
});
visScore3.addEventListener("click", () => {
    visitPoints += 3;
    visitorScore.textContent = visitPoints;
});




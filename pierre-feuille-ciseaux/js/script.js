// 1. Récupération des éléments HTML
const choiceButtons = document.querySelectorAll(".choice-btn");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundDetailsEl = document.getElementById("round-details");
const resultMessageEl = document.getElementById("result-message");
const resetBtn = document.getElementById("reset-btn");

// 2. Variables de scores et choix possibles
let playerScore = 0;
let computerScore = 0;
const choices = ["pierre", "feuille", "ciseaux"];

// 3. Fonction pour le choix aléatoire de l'ordinateur
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// 4. Fonction pour jouer une manche
function playRound(playerChoice) {
  const computerChoice = getComputerChoice();

  roundDetailsEl.textContent =
    "Tu as choisi : " + playerChoice + " | Ordinateur : " + computerChoice;

  if (playerChoice === computerChoice) {
    resultMessageEl.textContent = "Égalité !";
    resultMessageEl.className = "draw";
  } else if (
    (playerChoice === "pierre" && computerChoice === "ciseaux") ||
    (playerChoice === "feuille" && computerChoice === "pierre") ||
    (playerChoice === "ciseaux" && computerChoice === "feuille")
  ) {
    playerScore++;
    playerScoreEl.textContent = playerScore;
    resultMessageEl.textContent = "Bravo, tu as gagné !";
    resultMessageEl.className = "win";
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    resultMessageEl.textContent = "Perdu, l'ordinateur gagne !";
    resultMessageEl.className = "lose";
  }
}

// 5. Écouteur de clic sur les 3 boutons de choix
choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const playerChoice = button.getAttribute("data-choice");
    playRound(playerChoice);
  });
});

// 6. Bouton Recommencer (remise à zéro)
resetBtn.addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  roundDetailsEl.textContent = "Fais ton premier choix…";
  resultMessageEl.textContent = "";
  resultMessageEl.className = "";
});
const choices = ['rock', 'paper', 'scissors'];
const userChoiceSpan = document.getElementById('user-choice');
const computerChoiceSpan = document.getElementById('computer-choice');
const outcomeH2 = document.getElementById('outcome');
const userScoreSpan = document.getElementById('user-score');
const computerScoreSpan = document.getElementById('computer-score');

let userScore = 0;
let computerScore = 0;

document.querySelectorAll('.choice').forEach(button => {
  button.addEventListener('click', () => {
    const userChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = getResult(userChoice, computerChoice);

    userChoiceSpan.textContent = capitalize(userChoice);
    computerChoiceSpan.textContent = capitalize(computerChoice);
    outcomeH2.textContent = result;

    updateScore(result);
  });
});

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getResult(user, computer) {
  if (user === computer) return "It's a draw!";
  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'scissors' && computer === 'paper') ||
    (user === 'paper' && computer === 'rock')
  ) {
    return "You win!";
  } else {
    return "You lose!";
  }
}

function updateScore(result) {
  if (result === "You win!") {
    userScore++;
  } else if (result === "You lose!") {
    computerScore++;
  }

  userScoreSpan.textContent = userScore;
  computerScoreSpan.textContent = computerScore;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

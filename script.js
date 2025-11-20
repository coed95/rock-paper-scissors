const buttonRock = document.getElementById('buttonRock');
const buttonPaper = document.getElementById('buttonPaper');
const buttonScissors = document.getElementById('buttonScissors');

const playerScore = document.getElementById('playerScore');
const computerScore = document.getElementById('computerScore');

const playerSign = document.getElementById('playerSign');
const computerSign = document.getElementById('computerSign');

const scoreInfo = document.querySelector('.score-info h1');
const scoreInfo2 = document.querySelector('.score-info h2');

const resetButton = document.getElementById('resetButton');

let playerPoints = 0;
let computerPoints = 0;

const emojiMap = {
    rock: '👊',
    paper: '✋',
    scissors: '✌️'
};

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

function getHumanChoice(choice) {
    return choice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return 'tie';
    }
    
    if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

function setButtonsDisabled(disabled) {
    buttonRock.disabled = disabled;
    buttonPaper.disabled = disabled;
    buttonScissors.disabled = disabled;
}

function handleRound(humanChoice) {
    const computerChoice = getComputerChoice();
    const result = playRound(humanChoice, computerChoice);

    playerSign.textContent = emojiMap[humanChoice];
    computerSign.textContent = emojiMap[computerChoice];

    if (result === 'win') {
        playerPoints++;
        playerScore.textContent = `Player: ${playerPoints}`;

        scoreInfo.textContent = 'You win!';
        scoreInfo2.textContent = `${humanChoice} beats ${computerChoice}`;
    }
    else if (result === 'lose') {
        computerPoints++;
        computerScore.textContent = `Computer: ${computerPoints}`;

        scoreInfo.textContent = 'You lose!';
        scoreInfo2.textContent = `${humanChoice} loses to ${computerChoice}`;
    }
    else {
        scoreInfo.textContent = 'It\'s a tie!';
        scoreInfo2.textContent = `${humanChoice} ties with ${computerChoice}`;
    }

    if (playerPoints === 5) {
        scoreInfo.textContent = 'You won the game!';
        scoreInfo2.textContent = 'Click the reset button to play again';

        setButtonsDisabled(true);
    }
    else if (computerPoints === 5) {
        scoreInfo.textContent = 'You lost the game!';
        scoreInfo2.textContent = 'Click the reset button to play again';

        setButtonsDisabled(true);
    }
}

function resetGame() {
    playerPoints = 0;
    computerPoints = 0;

    playerScore.textContent = 'Player: 0';
    computerScore.textContent = 'Computer: 0';

    playerSign.textContent = '❔';
    computerSign.textContent = '❔';

    scoreInfo.textContent = 'Choose between rock, paper or scissors';
    scoreInfo2.textContent = 'First to score 5 points wins';

    setButtonsDisabled(false);
}

buttonRock.addEventListener('click', () => handleRound('rock'));
buttonPaper.addEventListener('click', () => handleRound('paper'));
buttonScissors.addEventListener('click', () => handleRound('scissors'));

resetButton.addEventListener('click', resetGame);
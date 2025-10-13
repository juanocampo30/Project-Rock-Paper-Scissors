let humanScore = 0;
let computerScore = 0;
let actualTurn = 1;
let rockButton = document.querySelector('#rockButton');
let paperButton = document.querySelector('#paperButton');
let scissorsButton = document.querySelector('#scissorsButton');
let displayActualWinner = document.querySelector('#displayActualWinner');
let displayActualTurn = document.querySelector('#displayActualTurn');
let displayHumanScore = document.querySelector('#displayHumanScore');
let displayComputerScore = document.querySelector('#displayComputerScore');
let scoreDisplay = document.querySelector('#scoreDisplay');


function captureComputerChoice() {
    let computerChoiceCapturing = Math.floor((Math.random() * 3) + 1);
    return computerChoiceCapturing;
}

function captureHumanChoice(e) {
    let humanChoiceCapturing;
    if (e.target.textContent === 'Rock') {
        humanChoiceCapturing = 1;
    } else if (e.target.textContent === 'Paper') {
        humanChoiceCapturing = 2;
    } else if (e.target.textContent === 'Scissors') {
        humanChoiceCapturing = 3;
    }
    return humanChoiceCapturing;
}

function convertComputerChoiceToText(computerChoice) {
    if (computerChoice === 1) {
        return 'Rock';
    } else if (computerChoice === 2) {
        return 'Paper'
    } else if (computerChoice === 3) {
        return 'Scissors'
    }
}

function compareChoices(computerChoiceInText, computerChoice, humanChoice) {
    if (computerChoice === humanChoice) {
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'black';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: it's a draw.`;
        actualTurn++
    } else if (humanChoice === 1 && computerChoice === 2) {
        computerScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'red';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you lose.`;
        actualTurn++
    } else if (humanChoice === 1 && computerChoice === 3) {
        humanScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'green';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you won.`;
        actualTurn++
    } else if (computerChoice === 1 && humanChoice === 2) {
        humanScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'green';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you won.`;
        actualTurn++
    } else if (computerChoice === 1 && humanChoice === 3) {
        computerScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'red';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you lose.`;
        actualTurn++
    } else if (humanChoice === 2 && computerChoice === 3) {
        computerScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'red';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you lose.`;
        actualTurn++
    } else if (computerChoice === 2 && humanChoice === 3) {
        humanScore++;
        displayHumanScore.textContent = humanScore;
        displayComputerScore.textContent = computerScore;
        displayActualTurn.textContent = actualTurn;
        displayActualWinner.style.color = 'green';
        displayActualWinner.textContent = `Computer chose ${computerChoiceInText.toLowerCase()}: you won.`;
        actualTurn++
    }
}

/*-------------------------------------------------------------------------------------------------*/

rockButton.addEventListener('click', function (e) {

    if (actualTurn < 5) {
        let computerChoice = captureComputerChoice();
        let humanChoice = captureHumanChoice(e);
        let computerChoiceInText = convertComputerChoiceToText(computerChoice);
        compareChoices(computerChoiceInText, computerChoice, humanChoice);
    } else {
        scoreDisplay.innerHTML = '';
        if (computerScore > humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `Computer won ${computerScore} to ${humanScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore < humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `You won ${humanScore} to ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore === humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `It'a a draw, your socre: ${humanScore} computer score: ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        }
    }

})


paperButton.addEventListener('click', function (e) {

    if (actualTurn < 5) {
        let computerChoice = captureComputerChoice();
        let humanChoice = captureHumanChoice(e);
        let computerChoiceInText = convertComputerChoiceToText(computerChoice);
        compareChoices(computerChoiceInText, computerChoice, humanChoice);
    } else {
        scoreDisplay.innerHTML = '';
        if (computerScore > humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `Computer won ${computerScore} to ${humanScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore < humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `You won ${humanScore} to ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore === humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `It'a a draw, your socre: ${humanScore} computer score: ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        }
    }

})

scissorsButton.addEventListener('click', function (e) {

    if (actualTurn < 5) {
        let computerChoice = captureComputerChoice();
        let humanChoice = captureHumanChoice(e);
        let computerChoiceInText = convertComputerChoiceToText(computerChoice);
        compareChoices(computerChoiceInText, computerChoice, humanChoice);
    } else {
        scoreDisplay.innerHTML = '';
        if (computerScore > humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `Computer won ${computerScore} to ${humanScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore < humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `You won ${humanScore} to ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        } else if (computerScore === humanScore) {
            let divWinnerAnnouncement = document.createElement('div');
            divWinnerAnnouncement.style.marginBottom = '10px';
            divWinnerAnnouncement.style.fontSize = '20px';
            divWinnerAnnouncement.textContent = `It'a a draw, your socre: ${humanScore} computer score: ${computerScore}`
            scoreDisplay.appendChild(divWinnerAnnouncement);
            let buttonRestart = document.createElement('button');
            buttonRestart.setAttribute('type', 'button');
            buttonRestart.textContent = 'Restart game';
            scoreDisplay.appendChild(buttonRestart);
            buttonRestart.addEventListener('click', function () {
                location.reload();
            })
        }
    }

})
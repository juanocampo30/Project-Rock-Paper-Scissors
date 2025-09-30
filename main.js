let humanChoiceConverted;
let computerChoiceConverted;
let humanScore = 0;
let computerScore = 0;
let gamesPlayed = 0;
let humanChoice;
let computerChoice;
let actualTurn = 0; 

alert('TO SEE THE RESULTS OF EACH TURN AT THE END OF THE GAME AS WELL AS THE FINAL RESULTS PLEASE OPEN THE CONSOLE');
alert("Game functioning: 1- This game will be played in 5 turns. / 2- To play, simply put your choice in the text box, computer will make its choice by itself. / 3- After each turn the game will automatically move to the next round. / 4- To play the game again please refresh the page")

function getHumanChoice() {

    let rawHumanChoice = prompt('please make a choice between rock, paper or scissors');

    while (!(rawHumanChoice === 'rock' || rawHumanChoice === 'paper' || rawHumanChoice === 'scissors')) {

        rawHumanChoice = prompt('PLEASE MAKE SURE YOU TYPED YOUR ANSWER CORRECTLY AND USING ONLY LOWERCASE');
    }

    if (rawHumanChoice === 'Rock' || rawHumanChoice === 'rock') {
        humanChoiceConverted = 1;
    } else if (rawHumanChoice === 'Paper' || rawHumanChoice === 'paper') {
        humanChoiceConverted = 2;
    } else if (rawHumanChoice === 'Scissors' || rawHumanChoice === 'scissors') {
        humanChoiceConverted = 3;
    }
}


function getComputerChoice() {
    computerChoiceConverted = Math.floor(((Math.random() * 3) + 1));
}


function convertNumbersToNames() {
    if (humanChoiceConverted === 1) {
        humanChoice = "Rock";
    } else if (humanChoiceConverted === 2) {
        humanChoice = "Paper";
    } else if (humanChoiceConverted === 3) {
        humanChoice = "Scissors";
    }

    if (computerChoiceConverted === 1) {
        computerChoice = "Rock";
    } else if (computerChoiceConverted === 2) {
        computerChoice = "Paper";
    } else if (computerChoiceConverted === 3) {
        computerChoice = "Scissors";
    }
}


function compareValues() {
    if (humanChoiceConverted === computerChoiceConverted) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`Turn ${actualTurn} was a draw`);
        alert("It's a draw");
        gamesPlayed++;
        displayTurnScore();
    } else if (humanChoiceConverted === 1 && computerChoiceConverted === 2) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`Computer won turn ${actualTurn}`);
        alert("Computer won this turn");
        computerScore++;
        gamesPlayed++;
        displayTurnScore();
    } else if (humanChoiceConverted === 1 && computerChoiceConverted === 3) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`You won turn ${actualTurn}`);
        alert("You won this turn");
        humanScore++;
        gamesPlayed++;
        displayTurnScore();
    } else if (computerChoiceConverted === 1 && humanChoiceConverted === 2) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`You won turn ${actualTurn}`);
        alert("You won this turn");
        humanScore++;
        gamesPlayed++;
        displayTurnScore();
    } else if (computerChoiceConverted === 1 && humanChoiceConverted === 3) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`Computer won turn ${actualTurn}`);
        alert("Computer won this turn");
        computerScore++;
        gamesPlayed++;
        displayTurnScore();
    } else if (humanChoiceConverted === 2 && computerChoiceConverted === 3) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`Computer won turn ${actualTurn}`);
        alert("Computer won this turn");
        computerScore++;
        gamesPlayed++;
        displayTurnScore();
    } else if (computerChoiceConverted === 2 && humanChoiceConverted === 3) {
        actualTurn++;
        console.log("__________________________________");
        convertNumbersToNames();
        console.log(`You won turn ${actualTurn}`);
        alert("You won this turn");
        humanScore++;
        gamesPlayed++;
        displayTurnScore();
    }
}

function displayTurnScore() {
    console.log(`You chose: ${humanChoice}/ Computer chose: ${computerChoice}`)
    console.log(`Your score: ${humanScore} / Computer score: ${computerScore}`);
}

function displayFinalScore() {
    console.log("__________________________________");
    console.log("The final result is:");
    console.log(`Your score: ${humanScore} / Computer score: ${computerScore}`);

}

function anounceWinner() {
    if (humanScore > computerScore) {
        alert("You won the game");
    } else if (computerScore > humanScore) {
        alert("Computer won the game");
    } else if (humanScore === computerScore) {
        alert("The game ended in a tie");
    }
}


function playGame() {
    while (gamesPlayed < 5) {
        getHumanChoice();
        getComputerChoice();
        compareValues();
    }

    anounceWinner();

    displayFinalScore();
}

playGame();
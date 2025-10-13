let humanScore = 0;
let computerScore = 0;
let actualTurn = 1;
let rockButton = document.querySelector('#rockButton');
let paperButton = document.querySelector('#paperButton');
let scissorsButton = document.querySelector('#scissorsButton');
let diplayActualWinner = document.querySelector('#displayActualWinner');
let displayActualTurn = document.querySelector('#displayActualTurn');
let displayHumanScore = document.querySelector('#displayHumanScore');
let displayComputerScore = document.querySelector('#displayComputerScore');


function makeComputerChoice (){
    let compouterChoice = Math.floor((Math.random()*3)+1);
    return compouterChoice;
}

console.log(makeComputerChoice());
// create function getComputerChoice that randomly determines what the computer plays
function getComputerChoice() {
    // generate a random number between 0 and 2
    let choiceNum = Math.floor(Math.random() * 3);
    // return "rock", "paper" or "scissors" based on the value of choiceNum
    switch(choiceNum) {
        case 0:
            return "paper";
        case 1:
            return "rock";
        case 2:
            return "scissors";
    };
}

// create function to run one round - get user and computer choice, compare them and declare winner
function playRound(userChoice, computerChoice) {
    // tell the user who played what
    paraUser.textContent = `You played ${userChoice}.`;

    paraComputer.textContent = `The computer played ${computerChoice}.`;
    // determine winner of the round, increment winner's score
    if (userChoice == computerChoice) {
        paraResult.textContent = "It's a tie! No points this round!";
    } else if (userChoice == "paper") {
        if (computerChoice == "rock") {
            paraResult.textContent = "You win! Paper beats rock!";
            Number(playerScore.textContent++);
        } else {
            paraResult.textContent = "Sorry, you lose! Scissors beat paper!";
            Number(computerScore.textContent++);
        };
    } else if (userChoice == "rock") {
        if (computerChoice == "paper") {
            paraResult.textContent = "Sorry, you lose! Paper beats rock!";
            Number(computerScore.textContent++);
        } else {
            paraResult.textContent = "You win! Rock beats scissors!";
            Number(playerScore.textContent++);
        }
    } else if (userChoice == "scissors") {
        if (computerChoice == "paper") {
            paraResult.textContent = "You win! Scissors beat paper!";
            Number(playerScore.textContent++);
        } else {
            paraResult.textContent = "Sorry, you lose! Rock beats scissors!";
            Number(computerScore.textContent++);
        }
    }
    // end the game and announce winner once someone has 5 points
    if (playerScore.textContent == 5) {
        paraOver.textContent = "You earned 5 points! You win the game!";
    } else if (computerScore.textContent == 5) {
        paraOver.textContent = "The computer earned 5 points! Sorry, you lose. Better luck next time!";
    }
}

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    });
});

const playerScore = document.querySelector("#playerScore");
const computerScore = document.querySelector("#computerScore");

const container = document.querySelector("#container");
const paraUser = document.querySelector("#userChoice");
const paraComputer = document.querySelector("#computerChoice");
const paraResult = document.querySelector("#result");
const paraOver = document.querySelector("#gameOver");
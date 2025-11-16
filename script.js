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
    let para = document.createElement("p");
    para.textContent = `You played ${userChoice}.`;
    container.appendChild(para);

    para = document.createElement("p");
    para.textContent = `The computer played ${computerChoice}.`;
    container.appendChild(para);
    // determine winner of the round, increment winner's score
    if (userChoice == computerChoice) {
        para = document.createElement("p");
        para.textContent = "It's a tie! No points this round!";
        container.appendChild(para);
    } else if (userChoice == "paper") {
        if (computerChoice == "rock") {
            para = document.createElement("p");
            para.textContent = "You win! Paper beats rock!";
            container.appendChild(para);
            Number(playerScore.textContent++);
        } else {
            para = document.createElement("p");
            para.textContent = "Sorry, you lose! Scissors beat paper!";
            container.appendChild(para);
            Number(computerScore.textContent++);
        };
    } else if (userChoice == "rock") {
        if (computerChoice == "paper") {
            para = document.createElement("p");
            para.textContent = "Sorry, you lose! Paper beats rock!";
            container.appendChild(para);
            Number(computerScore.textContent++);
        } else {
            para = document.createElement("p");
            para.textContent = "You win! Rock beats scissors!";
            container.appendChild(para);
            Number(playerScore.textContent++);
        }
    } else if (userChoice == "scissors") {
        if (computerChoice == "paper") {
            para = document.createElement("p");
            para.textContent = "You win! Scissors beat paper!";
            container.appendChild(para);
            Number(playerScore.textContent++);
        } else {
            para = document.createElement("p");
            para.textContent = "Sorry, you lose! Rock beats scissors!";
            container.appendChild(para);
            Number(computerScore.textContent++);
        }
    }
    // end the game and announce winner once someone has 5 points
    if (playerScore.textContent == 5) {
        para = document.createElement("p");
        para.textContent = "You earned 5 points! You win the game!";
        container.appendChild(para);
    } else if (computerScore.textContent == 5) {
        para = document.createElement("p");
        para.textContent = "The computer earned 5 points! Sorry, you lose. Better luck next time!";
        container.appendChild(para);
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

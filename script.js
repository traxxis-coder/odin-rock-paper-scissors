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

// create function getUserChoice to prompt the user and return their answer
function getUserChoice() {
    let userChoice = prompt("Enter 'rock', 'paper', or 'scissors'", "");
    // doesn't check if user enters a valid value, fix this later
    return userChoice;
}



// create function to run one round - get user and computer choice, compare them and declare winner
function playRound(userChoice, computerChoice) {
    // make userChoice case-incensitive
    userChoice = userChoice.toLowerCase();
    // tell the user who played what
    console.log(`You played ${userChoice}.`);
    console.log(`The computer played ${computerChoice}.`);
    // determine winner of the round, increment winner's score
    if (userChoice == computerChoice) {
        console.log("It's a tie! No points this round!");
    } else if (userChoice == "paper") {
        if (computerChoice == "rock") {
            console.log("You win! Paper beats rock!");
        } else {
            console.log("Sorry, you lose! Scissors beat paper!");
        };
    } else if (userChoice == "rock") {
        if (computerChoice == "paper") {
            console.log("Sorry, you lose! Paper beats rock!");
        } else {
            console.log("You win! Rock beats scissors!");
        }
    } else if (userChoice == "scissors") {
        if (computerChoice == "paper") {
            console.log("You win! Scissors beat paper!");
        } else {
            console.log("Sorry, you lose! Rock beats scissors!");
        }
    } else {
        // this triggers, if the user enters something other than "rock", "paper", or "scissors"
        console.log("You didn't enter a valid option. No-one gets points this round.");
    }
}

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    });
});

const container = document.querySelector("#container");

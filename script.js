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
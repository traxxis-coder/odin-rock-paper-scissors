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

// create function tu play a game of 5 rounds
function playGame() {
    // create variables to store score
    let userScore = 0;
    let computerScore = 0;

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
            console.log(`Your score: ${userScore}`);
            console.log(`Computer score: ${computerScore}`);
        } else if (userChoice == "paper") {
            if (computerChoice == "rock") {
                console.log("You win! Paper beats rock!");
                console.log(`Your score: ${++userScore}`);
                console.log(`Computer score: ${computerScore}`);
            } else {
                console.log("Sorry, you lose! Scissors beat paper!");
                console.log(`Your score: ${userScore}`);
                console.log(`Computer score: ${++computerScore}`);
            };
        } else if (userChoice == "rock") {
            if (computerChoice == "paper") {
                console.log("Sorry, you lose! Paper beats rock!");
                console.log(`Your score: ${userScore}`);
                console.log(`Computer score: ${++computerScore}`);
            } else {
                console.log("You win! Rock beats scissors!");
                console.log(`Your score: ${++userScore}`);
                console.log(`Computer score: ${computerScore}`);
            }
        } else if (userChoice == "scissors") {
            if (computerChoice == "paper") {
                console.log("You win! Scissors beat paper!");
                console.log(`Your score: ${++userScore}`);
                console.log(`Computer score: ${computerScore}`);
            } else {
                console.log("Sorry, you lose! Rock beats scissors!");
                console.log(`Your score: ${userScore}`);
                console.log(`Computer score: ${++computerScore}`);
            }
        } else {
            // this triggers, if the user enters something other than "rock", "paper", or "scissors"
            console.log("You didn't enter a valid option. No-one gets points this round.");
        }
    }
    for (round = 1; round <= 5; round++) {
        console.log(`Round ${round}:`)
        playRound(getUserChoice(), getComputerChoice());
    }
    if (userScore > computerScore) {
        console.log("Congratulations! You won the game!")
    } else if (userScore == computerScore) {
        console.log("This game ended in a tie. Rematch?");
    } else {
        console.log("Sorry, you lost. Better luck next time!")
    }
}

playGame();

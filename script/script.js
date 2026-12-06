const rock = "rock";
const paper = "paper"; 
const scissors = "scissors";

function player_input () {
    let answer;
    do {
        const ask = prompt("Choose Rock, Paper or Scissors:");
        if (ask === null) continue; // to skip the rest of the loop in case of a null input and checks the condition to either repeat or return answer.
        answer = ask.toLowerCase(); // lowercasing the input 
    }
        while (answer !== rock && answer !== paper && answer !== scissors)
    return answer;
}
function computer_input () {
    const answer = Math.floor(Math.random() * 3);
    if (answer == 0) {
        return rock;
    }
    else if (answer == 1) {
        return paper;
    }
    else {
        return scissors;
    }
}
function comparison (player_answer, computer_answer) {
    if (player_answer === computer_answer) {
        return "It's a tie.";
    }
    else if 
        ((player_answer === rock && computer_answer === scissors) ||
         (player_answer === paper && computer_answer === rock) ||
         (player_answer === scissors && computer_answer === paper)) {
            return "Player won.";
    }
    else {
            return "Computer won.";
    }
}
function game_rounds (result) {
    let rounds = 0, humanScore = 0, computerScore = 0;
    for (let i = 0; i < 4; i++) {
        rounds++;
        if (result === "Player won.") {
            humanScore++;
            return `Player wins, Player score is ${humanScore}, Computer score is ${computerScore}. Round ${rounds}`;
        }
        else {
            computerScore++;
            return `Computer wins, Player score is ${humanScore}, Computer score is ${computerScore}. Round ${rounds}`;
        }
    }
}

console.log(game_rounds(comparison(player_input(), computer_input())));
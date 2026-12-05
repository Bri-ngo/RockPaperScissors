const rock = "rock";
const paper = "paper"; 
const scissors = "scissors";

function player_input () {
    const ask = prompt();
    const answer = ask.toLowerCase()
    return answer;
}
function computer_input () {
    const answer = Math.floor(Math.random() * 3);
    if (answer == 1) {
        return rock;
    }
    else if (answer == 2) {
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
    else if (player_answer === rock) {
        if (computer_answer === scissors) {
            return "Player won.";
        }
        else return "Computer won.";
    }
    else if (player_answer === paper) {
        if (computer_answer === rock) {
            return "Player won.";
        }
        else return "Computer won.";
    }
    else if (player_answer === scissors) {
        if (computer_answer === paper) {
            return "Player won.";
        }
        else return "Computer won.";
    }
}

function game_rounds (result) {
    let rounds = 0, humanScore = 0, computerScore = 0;
    for (let i = 0; i < 4; i++) {
        rounds++;
        if (result === "Player won.") {
            humanScore++;
            return `Player wins, Player score is ${humanScore}, Computer score is ${computerScore}.
            Round ${rounds}`;
        }
        else {
            computerScore++;
            return `Computer wins, Player score is ${humanScore}, Computer score is ${computerScore}.
            Round ${rounds}`;
        }
    }
}

game_rounds(comparison(player_input(), computer_input()));
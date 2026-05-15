let playerScore = 0;
let computerScore = 0;
let gameOver = false;

function play(playerChoice) {
    if (gameOver) return;

    let choices = ["Rock", "Paper", "Scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    document.getElementById("computerChoice").innerText =
        computerChoice;

    let result = "";
    if (playerChoice === computerChoice) {
        result = "🤝 Draw!";
    } else if (
        (playerChoice === "Rock" &&
            computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {
        playerScore++;
        result = "🎉 You win this round!";
    } else {
        computerScore++;
        result = "💻 Computer wins this round!";
    }

    document.getElementById("playerScore").innerText = playerScore;
    document.getElementById("computerScore").innerText =
        computerScore;
    document.getElementById("result").innerText = result;

    if (playerScore === 5 || computerScore === 5) {
        gameOver = true;
        if (playerScore === 5) {
            document.getElementById("result").innerText =
                "🏆 You won the game!";
        } else {
            document.getElementById("result").innerText =
                "💻 Computer won the game!";
        }
        setTimeout(() => {
            resetGame();
        }, 2000);
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;
    document.getElementById("playerScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("result").innerText = "Make your move!";
    document.getElementById("computerChoice").innerText = "?";
}

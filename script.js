"use strict";

const rock = document.querySelector(".action1");
const paper = document.querySelector(".action2");
const scissor = document.querySelector(".action3");

const result = document.querySelector(".result");

const playerScoreEl = document.querySelector(".player-score");
const computerScoreEl = document.querySelector(".computer-score");

const playerHighScoreEl = document.querySelector(".player-high-score");
const computerHighScoreEl = document.querySelector(".computer-high-score");

const historyEl = document.querySelector(".history");

const resetBtn = document.querySelector(".reset");

const moves = ["Rock", "Paper", "Scissor"];

let playerScore = Number(localStorage.getItem("playerScore")) || 0;
let computerScore = Number(localStorage.getItem("computerScore")) || 0;

let playerHighScore = Number(localStorage.getItem("playerHighScore")) || 0;
let computerHighScore = Number(localStorage.getItem("computerHighScore")) || 0;

let history = JSON.parse(localStorage.getItem("history")) || [];

function updateScoreBoard() {

    playerScoreEl.textContent = `Player Score : ${playerScore}`;
    computerScoreEl.textContent = `Computer Score : ${computerScore}`;

    playerHighScoreEl.textContent = `Player High Score : ${playerHighScore}`;
    computerHighScoreEl.textContent = `Computer High Score : ${computerHighScore}`;

    localStorage.setItem("playerScore", playerScore);
    localStorage.setItem("computerScore", computerScore);
    localStorage.setItem("playerHighScore", playerHighScore);
    localStorage.setItem("computerHighScore", computerHighScore);
}

function displayHistory() {

    historyEl.innerHTML = "";

    history.forEach(match => {

        const p = document.createElement("p");
        p.textContent = `Winner: ${match.winner}`;

        historyEl.prepend(p);

    });

}

function playGame(playerMove) {

    const randomIndex = Math.floor(Math.random() * moves.length);
    const computerMove = moves[randomIndex];

    let winner = "";

    if (playerMove === computerMove) {

        winner = "Draw";
        result.textContent = `🤝 Draw! Both selected ${playerMove}`;

    }
    else if (
        (playerMove === "Rock" && computerMove === "Scissor") ||
        (playerMove === "Paper" && computerMove === "Rock") ||
        (playerMove === "Scissor" && computerMove === "Paper")
    ) {

        winner = "Player";
        playerScore++;

        if (playerScore > playerHighScore) {
            playerHighScore = playerScore;
        }

        result.textContent = `🎉 You Win! ${playerMove} beats ${computerMove}`;

    }
    else {

        winner = "Computer";
        computerScore++;

        if (computerScore > computerHighScore) {
            computerHighScore = computerScore;
        }

        result.textContent = `💻 Computer Wins! ${computerMove} beats ${playerMove}`;

    }

    history.push({
        player: playerMove,
        computer: computerMove,
        winner: winner
    });

    if (history.length > 10) {
        history.shift();
    }

    localStorage.setItem("history", JSON.stringify(history));

    updateScoreBoard();
    displayHistory();

}

rock.addEventListener("click", () => {
    playGame("Rock");
});

paper.addEventListener("click", () => {
    playGame("Paper");
});

scissor.addEventListener("click", () => {
    playGame("Scissor");
});

resetBtn.addEventListener("click", () => {

    playerScore = 0;
    computerScore = 0;

    history = [];

    localStorage.removeItem("playerScore");
    localStorage.removeItem("computerScore");
    localStorage.removeItem("playerHighScore");
    localStorage.removeItem("computerHighScore");
    localStorage.removeItem("history");

    historyEl.innerHTML = "";
    result.textContent = "Game Reset Successfully!";

    updateScoreBoard(); 
    displayHistory();

});

updateScoreBoard();
displayHistory();
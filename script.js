let score = 0;
let timeLeft = 10;
let gameStarted = false;
let timer;

let record = Number(localStorage.getItem("clickRecord")) || 0;

const clickButton = document.getElementById("clickButton");
const restartButton = document.getElementById("restartButton");

const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const recordText = document.getElementById("record");
const resultText = document.getElementById("result");

recordText.textContent = record;

clickButton.addEventListener("click", function () {

    if (!gameStarted) {
        gameStarted = true;

        timer = setInterval(function () {
            timeLeft--;

            timerText.textContent = timeLeft;

            if (timeLeft <= 0) {
                endGame();
            }
        }, 1000);
    }

    if (timeLeft > 0) {
        score++;
        scoreText.textContent = score;
    }
});

function endGame() {
    clearInterval(timer);

    gameStarted = false;
    clickButton.disabled = true;
    clickButton.textContent = "ВРЕМЯ ВЫШЛО!";

    if (score > record) {
        record = score;

        localStorage.setItem("clickRecord", record);

        recordText.textContent = record;
        resultText.textContent = "🎉 Новый рекорд!";
    } else {
        resultText.textContent = `Результат: ${score} кликов`;
    }
}

restartButton.addEventListener("click", function () {

    clearInterval(timer);

    score = 0;
    timeLeft = 10;
    gameStarted = false;

    scoreText.textContent = "0";
    timerText.textContent = "10";

    clickButton.disabled = false;
    clickButton.textContent = "КЛИКАЙ!";

    resultText.textContent = "";
});
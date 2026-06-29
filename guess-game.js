let target = 0;
let attempt = 0;
const maxAttempt = 5;

const guessInput = document.getElementById("guess-value");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const attemptDisplay = document.getElementById("attempt");
const result = document.getElementById("result");

// Initial display
guessInput.value = "";
guessBtn.style.display = "none";
restartBtn.style.display = "inline-block";
attemptDisplay.innerHTML = "0";
result.innerHTML = "";

// Restart button
restartBtn.addEventListener("click", function () {

    target = Math.floor(Math.random() * 20) + 1;
    attempt = 0;

    attemptDisplay.innerHTML = attempt;
    result.innerHTML = "";

    guessInput.value = "";
    guessInput.focus();

    restartBtn.style.display = "none";
    guessBtn.style.display = "inline-block";
});

// Guess button
guessBtn.addEventListener("click", function () {

    let value = guessInput.value;

    // Ignore empty or non-number
    if (value === "" || isNaN(value)) {
        return;
    }

    value = Number(value);

    attempt++;
    attemptDisplay.innerHTML = attempt;

    if (value > target) {

        result.innerHTML = value + " is too high";

    } else if (value < target) {

        result.innerHTML = value + " is too low";

    } else {

        result.innerHTML = "You WIN";

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
    }

    if (attempt >= maxAttempt && value !== target) {

        result.innerHTML = "You LOSE";

        guessBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
    }

    guessInput.value = 0;
    guessInput.focus();

});
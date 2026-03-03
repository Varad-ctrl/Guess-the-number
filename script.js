const randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.querySelector('#submit');
const guessField = document.querySelector('#guessField');
const previousGuesses = document.querySelector("#previousGuesses");
const remainingGuesses = document.querySelector("#remainingGuesses");
const message = document.querySelector("#lowOrHigh");

let prevGuess = [];
let numGuess = 1;
let playGame = true;

if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();   // ✅ fixed
        const guess = parseInt(guessField.value);
        validateGuess(guess);
    });
}

function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("Please enter a valid number");
    } else if (guess < 1 || guess > 100) {
        alert("Please enter number between 1 and 100");
    } else {
        prevGuess.push(guess);

        if (numGuess === 11) {
            displayGuess(guess);
            displayMessage(`Game Over. Random number was ${randomNumber}`);
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage(`🎉 You guessed it right!`);
        endGame();
    } else if (guess < randomNumber) {
        displayMessage(`Number is too low`);
    } else {
        displayMessage(`Number is too high`);
    }
}

function displayGuess(guess) {
    guessField.value = "";
    previousGuesses.innerHTML += `${guess} `;
    numGuess++;
    remainingGuesses.innerHTML = `${11 - numGuess}`;
}

function displayMessage(msg) {
    message.innerHTML = msg;
}

function endGame() {
    guessField.disabled = true;
    submit.disabled = true;
}
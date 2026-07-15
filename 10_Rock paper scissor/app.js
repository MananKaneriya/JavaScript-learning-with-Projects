/*
let choices = document.querySelectorAll('.choice');
const result = document.querySelector("#result");
const userScore = document.querySelector("#user-score");
const computerScore = document.querySelector("#computer-score");
const resetBtn = document.querySelector("#reset-btn");

let userScore = 0;
let compScore = 0;

console.log(choices);

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        let btn = choice.querySelector("button");
        console.log(btn.innerText);

        let userChoice = btn.innerText;
        playGame(userChoice);
        

});

const getComputerChoice = () => {
    const decision = ["Rock", "Paper", "Scissor"];

    const randomIndex = Math.floor(Math.random() * 3);

    return decision[randomIndex];
    
};

const playgame = (userChoice) => {
    console.log("Users Choice is :",userChoice);

    const compChoice = getComputerChoice();
    console.log("Computer CHoice is:", compChoice);

};
*/

const choices = document.querySelectorAll(".choice");
const result = document.querySelector("#result");
const userScoreDisplay = document.querySelector("#user-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const resetBtn = document.querySelector("#reset-btn");

let userScore = 0;
let computerScore = 0;

const getComputerChoice = () => {
    const decisions = ["Rock", "Paper", "Scissor"];

    const randomIndex = Math.floor(Math.random() * 3);

    return decisions[randomIndex];
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScoreDisplay.innerText = userScore;

        result.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        result.style.color = "green";
    } else {
        computerScore++;
        computerScoreDisplay.innerText = computerScore;

        result.innerText = `Computer Wins! ${compChoice} beats ${userChoice}`;
        result.style.color = "red";
    }
};

const drawGame = () => {
    result.innerText = "It's a Draw!";
    result.style.color = "blue";
};

const playGame = (userChoice) => {

    console.log("User Choice :", userChoice);

    const compChoice = getComputerChoice();

    console.log("Computer Choice :", compChoice);

    if (userChoice === compChoice) {
        drawGame();
        return;
    }

    let userWin = true;

    if (userChoice === "Rock") {
        userWin = compChoice === "Paper" ? false : true;
    }

    else if (userChoice === "Paper") {
        userWin = compChoice === "Scissor" ? false : true;
    }

    else {
        userWin = compChoice === "Rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);

};

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const btn = choice.querySelector("button");

        const userChoice = btn.innerText;

        playGame(userChoice);

    });

});

resetBtn.addEventListener("click", () => {

    userScore = 0;
    computerScore = 0;

    userScoreDisplay.innerText = 0;
    computerScoreDisplay.innerText = 0;

    result.innerText = "Choose your move!";
    result.style.color = "black";

});
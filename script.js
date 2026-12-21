function getComputerChoice() {
   const computerPlayer = Math.floor(Math.random() * 3)
   if (computerPlayer === 0) {
      return "Rock"
   } else if (computerPlayer === 1) {
      return "Paper"
   } else {
      return "Scissors"
   }
}

function getHumanChoice() {
   return humanPlayer = prompt("Please choose! Rock, Paper, or Scissors?").trim();
}

function playGame() {
   let humanScore = 0;
   let computerScore = 0;

function playRound(humanChoice, computeChoice) {
   let humanPlayer = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
   let computerPlayer = computeChoice
   if (humanPlayer === computerPlayer) {
      console.log(`Tie! both choose ${humanPlayer}`)
   } else if (
      (computerPlayer === "Rock" && humanPlayer === "Scissors") ||
      (computerPlayer === "Paper" && humanPlayer === "Rock") ||
      (computerPlayer === "Scissors" && humanPlayer === "Paper")) {
         computerScore++
         console.log(`You Lose! ${computerPlayer} beats ${humanPlayer}`)
   } else {
      humanScore++
      console.log(`You Win! ${humanPlayer} beats ${computerPlayer}.`)

   }
}

for (let i = 0; i < 5; i++) {
   const humanSelection = getHumanChoice();
   const computeSelection = getComputerChoice();
   playRound(humanSelection, computeSelection)
}

if (humanScore == computerScore) {
   console.log(`Draw! Your score: ${humanScore} point - Computer score: ${computerScore} point.`)
   return
} else if (humanScore > computerScore) {
   console.log(`Victory! Your score: ${humanScore} point - Computer score: ${computerScore} point.`)
} else {
   console.log(`Defeat! Your score: ${humanScore} point - Computer score: ${computerScore} point.`)
}
}
playGame()
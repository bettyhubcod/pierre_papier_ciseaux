console.log("Hello World");

// Step 2: Computer choice
function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 0.33) {
    return "rock";
  } else if (randomNumber < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Step 3: Human choice
function getHumanChoice() {
  const choice = prompt("Enter your choice: rock, paper, or scissors");
  return choice.toLowerCase();
}

// Step 4: Scores
let humanScore = 0;
let computerScore = 0;

// Step 5: Play one round
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    humanScore++;
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    computerScore++;
  }

  console.log(`Score → You: ${humanScore} | Computer: ${computerScore}`);
}


const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);

//5 round game 
function playGame(playRound){
    let score_ordi=0
    let score_personne=0
    for(let i=0 ; i<5 ; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();  
        playRound(humanSelection, computerSelection);
         score_ordi++;
         score_personne++;
    }
}
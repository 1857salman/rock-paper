// Rock beats scissors, scissors beat paper, and paper beats rock.
// You can remember all of this with the phrase,
// rock breaks scissors, scissors cuts paper, paper covers rock.
// ---------------------------------------------------------------
// Problem: Sometimes there is tie in the human and computer selections
// This may lead to equal score at the end of 5 rounds

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  // create random no in range 1 to 3.
  let randNo = Math.floor(Math.random() * 3) + 1;

  if (randNo == 1) {
    return "rock";
  } else if (randNo == 2) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let choice = prompt("Enter your choice:");
  return choice.toLowerCase();
}
// let choice = getHumanChoice();

// let choice = getComputerChoice();
// console.log(choice);

function playRound(humanChoice, computerChoice) {
  // humanChoice is compared against the computerChoice and
  // scores are incremented according to the rules of the game:
  // rock breaks scissors, scissors cuts paper, paper covers rock

  switch (humanChoice) {
    case "rock":
      if (computerChoice === "scissors") {
        humanScore += 1;
      } else if (computerChoice === "paper") {
        computerScore += 1;
      }
      break;
    case "paper":
      if (computerChoice === "rock") {
        humanScore += 1;
      } else if (computerChoice === "scissors") {
        computerScore += 1;
      }
      break;
    case "scissors":
      if (computerChoice === "paper") {
        humanScore += 1;
      } else if (computerChoice === "rock") {
        computerScore += 1;
      }
      break;
  }
  console.log("humanScore:", humanScore);
  console.log("computerScore:", computerScore);
}

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();
// console.log("computerSelection:", computerSelection);
// console.log("humanSelection:", humanSelection);
// playRound(humanSelection, computerSelection);

function playGame() {
  // play for 5 rounds :
  for (let i = 0; i < 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    console.log(computerSelection);
    playRound(humanSelection, computerSelection);
  }
}

// playGame();
// console.log("final score is as follows:\n");
// console.log("humanScore:", humanScore);
// console.log("computerScore:", computerScore);
const body = document.querySelector("body");
const buttons = document.querySelectorAll("button");
// const div = document.querySelector("div");
const div = document.querySelector("div.score");

// display scores
const para_human = document.createElement("p");
const para_computer = document.createElement("p");

// display result and restart button
const divResult = document.createElement("div"); //new part
const h3_declare = document.createElement("h3");
const resetBtn = document.createElement("button");

resetBtn.textContent = "";

div.appendChild(para_human);
div.appendChild(para_computer);
// div.appendChild(h3_declare);
// div.appendChild(resetBtn);

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    let humanSelection = event.target.id;
    console.log(`humanSelection: ${humanSelection}`);

    let computerSelection = getComputerChoice();
    console.log(`computerSelection: ${computerSelection}`);

    playRound(humanSelection, computerSelection);
    para_human.textContent = `Your Score: ${humanScore}`;
    para_computer.textContent = `Computer Score: ${computerScore}`;

    if (computerScore === 5) {
      // alert("You lost!");
      displayResult();
      h3_declare.textContent = "You lost!";
    } else if (humanScore === 5) {
      // alert("You won!");
      displayResult();
      h3_declare.textContent = "You won!";
    }
  });
});

function displayResult() {
  divResult.appendChild(h3_declare);
  divResult.appendChild(resetBtn);
  body.appendChild(divResult);

  resetBtn.textContent = "Restart";
  buttons.forEach((button) => (button.disabled = true));
}

resetBtn.addEventListener("click", () => {
  buttons.forEach((button) => (button.disabled = false));
  resetBtn.parentNode.removeChild(resetBtn);
  divResult.removeChild(h3_declare);
  // div.removeChild(para_human);
  // div.removeChild(para_computer);
  humanScore = 0;
  computerScore = 0;
  para_human.textContent = `Your Score: ${humanScore}`;
  para_computer.textContent = `Computer Score: ${computerScore}`;
});

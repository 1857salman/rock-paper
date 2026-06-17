// console.log("Hello world!");
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  // create random no in range 1 to 3.
  let randNo = Math.floor(Math.random() * 3) + 1;
  console.log(randNo);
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
  return choice;
}
let choice = getHumanChoice();

// let choice = getComputerChoice();
console.log(choice);

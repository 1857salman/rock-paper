// console.log("Hello world!");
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

let choice = getComputerChoice();
console.log(choice);

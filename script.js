function playGame(userChoice) {
  const choice = ["stone", "paper", "scissor"];
  const computerChoice = choice[Math.floor(Math.random() * 3)];

  document.getElementById("user-choice").textContent = userChoice.toUpperCase();
  document.getElementById("computer-choice").textContent = computerChoice.toUpperCase();
  let result = "";
  if (userChoice === computerChoice) {
    result += "Match Is Draw Try again";
     document.getElementById("winner").textContent=result.toUpperCase();
    document.getElementById("winner").style.color="Navy";
  } else if (
    (userChoice === "stone" && computerChoice === "scissor") ||
    (userChoice === "paper" && computerChoice === "stone") ||
    (userChoice === "scissor" && computerChoice === "paper")
  ) {
    result+="Congratulations You Win";
     document.getElementById("winner").textContent=result.toUpperCase();
    document.getElementById("winner").style.color="Green";

  }else{
    result+="Winner is Computer Try Again"
    document.getElementById("winner").textContent=result.toUpperCase();
    document.getElementById("winner").style.color="red";
  }

}

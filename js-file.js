
function playGame(){


function getComputerChoice(){
    cChoice = Math.floor(Math.random() * 3);
    if (cChoice === 0){
        return "scissors";
    } else if (cChoice === 1){
        return "paper";
    } else return "rock";

}

function gethumanChoice(){
    let humanChoice = prompt("Enter your choice Rock, Paper or Scissors");
    return humanChoice.toLowerCase();
}
  


let humanScore = 0
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        console.log(`It's a Tie both of you selected ${humanChoice}`);

    }else if ((humanChoice === "paper" && computerChoice === "Rock")||
    (humanChoice === "scissors" && computerChoice === "Paper")||
    (humanChoice === "rock" && computerChoice === "Scissors")){
    console.log("You are the Best");
    ++humanScore;
    }else{console.log("Bip, Bop i'm the best");
        ++computerScore;
    }

}

for(let i = 0; i < 5; i++){
 
const humanSelection = gethumanChoice();
const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
}
//console.log(humansScore());
//console.log(computerScore());

if (humanScore > computerScore){
    console.log ("Human's are the best!");
} else if (computerScore > humanScore){
    console.log ("Bip, Bip pendejo!");
}

    


}

playGame()

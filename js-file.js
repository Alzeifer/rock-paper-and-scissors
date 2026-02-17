
function playGame(){


function getComputerChoice(){
   const choices = ["Rock", "Paper", "Scissors"];
    const randomizer = Math.floor(Math.random() * 3);
    return choices[randomizer];
}

    let buttons = document.querySelector("button");
    buttons.forEatch((button) => {
        button.addEventListener("click", () => {
            const humanSelection = button.id;
            const computerSelection = getComputerChoice();

            playRound(humanSelection, computerSelection);
        });
    });
};
  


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


playGame()

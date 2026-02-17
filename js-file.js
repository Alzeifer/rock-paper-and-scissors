
let humanScore = 0
let computerScore = 0;


function getComputerChoice(){
   const choices = ["rock", "paper", "scissors"];
    const randomizer = Math.floor(Math.random() * choices.length);
    return choices[randomizer];
}
console.log(getComputerChoice());
    buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const humanSelection = button.id;
            

            playRound(humanSelection);
        });
    });

  
function playRound(humanChoice){

    const computerChoice = getComputerChoice();
    const results = document.querySelector("#results");
    const score = document.querySelector("#score");

    let message = "";

    if (humanChoice === computerChoice){
        message = `It's a Tie both of you selected ${humanChoice}`;

    }else if ((humanChoice === "paper" && computerChoice === "rock")||
    (humanChoice === "scissors" && computerChoice === "paper")||
    (humanChoice === "rock" && computerChoice === "scissors"))
    {
        humanScore++;
        message = "You are the Best";
    }else{
        computerScore++;
        message = "Bip, Bop i'm the best";
    }
        results.textContent = message;
        score.textContent = `I: ${humanScore} - PC: ${computerScore}`;
    
        if(humanScore === 5 || computerScore === 5){
            endGame();
        };
        

        function endGame(){
            if(humanScore > computerScore){
                results.textContent = "Human's are the best!";
            } else{
                results.textContent = "Bip, Bip Pendejo!";
            }
        }
}


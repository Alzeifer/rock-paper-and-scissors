console.log("Let's Start!");

function getComputerChoice(){
    let pcChoice = Math.floor(Math.random() * 3);

    if (pcChoice === 1){
        return "Rock";     
   } else if (pcChoice === 2){
        return "Paper";
    } else {
        return "Scissors";
        }
}

console.log(getComputerChoice());

function getHumanChoice(){
    humanChoice = window.prompt();
    return `${humanChoice}`;

 //   if (humanChoice === "paper"){
//    return "Paper";
 //   }if (humanChoice === "rock"){
 //       return "Rock";
//   }if (humanChoice === "scissors"){
//        return "Scissors"
//    }else{
 //       return "Invalid"
 //   }
}
console.log(getHumanChoice());

function humanScore(){
    let hum = 0;
}

function computerScore(){
    let com = 0;
}


console.log(humanScore())
Human:1
Computer:1

;
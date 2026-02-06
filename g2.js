
let userScore = 0;
let compScore = 0;



let moves = document.querySelectorAll(".images");
let msg = document.querySelector("#msg");
let user = document.querySelector("#user");
let computer = document.querySelector("#computer");

const genCompMove = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame = () => {
    console.log("Game was Draw");
    msg.innerText = "It's a Draw 🤝, Try Again";
    msg.style.backgroundColor = "gray";


}

const showWinner = (userWin,userMove,compMove) => {
    if(userWin){
        console.log("You Win");
        userScore++;
        user.innerText = userScore;
       msg.innerText = `You Won!😎🏆 Your ${userMove} beats ${compMove}`;
        msg.style.backgroundColor = "green";



    } else{
        compScore++;
        computer.innerText = compScore;
        console.log("You Lose");
        msg.innerText = `You Lose😭!  ${compMove} beats your ${userMove}`;
         msg.style.backgroundColor = "red";
    }
}




const playGame = (userMove) => {
        console.log("user move = ",userMove);

        const compMove = genCompMove();
         console.log("comp move = ",compMove);


         if(userMove==compMove){
            drawGame(compMove);
         }
         else{
            let userWin = true;
            if(userMove === "rock"){
                // comMove will be = paper,scissors;
              userWin = compMove === "paper"?false :true;

            } else if(userMove === "paper"){
                // comMove will be = scissors,scissors;
              userWin = compMove === "scissors"?false :true;

            } else if(userMove === "scissors"){
                // comMove will be = rock,paper;
              userWin = compMove === "rock"?false :true;
            }

            showWinner(userWin,userMove,compMove);
         }

};


moves.forEach((move) => {
    move.addEventListener("click" , () => {
        const userMove = move.getAttribute("id");
        playGame(userMove);

      
    });
});
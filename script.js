let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");


const genCompChoice = () =>{
    const option = ["rock","paper","scissor"];
    const randIdx = Math.floor(Math.random()*3);
    return option[randIdx];
};

const drawGame =() =>{
    console.log("game was draw.");
    
}


const playGame = (userChoice) =>{
    console.log("use choice = ",userChoice);
    //generate computer choice
    const compChoice =genCompChoice();
    console.log("comp Choice", compChoice);
    
    if(userChoice === compChoice){

        //draw
        drawGame();
    }
    else{
        let userwin = true;
    }

}





choices.forEach((choice) =>{
    // console.log(choice);
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id");
        // console.log("choices was clicked");
        console.log("choices was clicked",userChoice);
        playGame(userChoice);
        
    });
    
});

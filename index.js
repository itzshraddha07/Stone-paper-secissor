function playGame(userChoice){
    const choices = ['stone', 'paper','scissor'];
    const computerChoice = choices[Math.floor(Math.random()*3)];

    document.getElementById('user-choice').textContent =`you chose:${userChoice}`;
    document.getElementById('computer-choice').textContent=`computer chose:${computerChoice}`;
      

    let result = '';
    if(userChoice===computerChoice){
        result = "It's a Draw ";
    }
    else if (
        (userChoice==='stone'&& computerChoice==='scissor') ||
        (userChoice==='scissor'&& computerChoice==='paper')||
        (userChoice==='paper' && computerChoice==='stone')
    ){
        result = "you win";
    }
    else{
        result ="you lose";
    }
    document.getElementById('winner').textContent = `Result : ${result}`;
}
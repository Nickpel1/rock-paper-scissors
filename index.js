var playerScore = 0;
var computerScore = 0;
var winSound= new Audio('sounds/creeper.mp3');
winSound.preload= "auto";
var tieSound = new Audio("sounds/evil.mp3");
tieSound.preload = "auto";
var loseSound = new Audio("sounds/baby.mp3");
loseSound.preload= "auto";
function playSound(sound){
    winSound.pause();
    winSound.currentTime = 0;
    loseSound.pause();
    loseSound.currentTime = 0;
    tieSound.pause();
    tieSound.currentTime = 0;
    sound.play();
}
function playGame(playerChoice){
    var choices = ["rock", "paper", "scissors"];
    var computerChoice = choices[Math.floor(Math.random()*3)];
    let result = "";
    if (playerChoice === computerChoice) {
        playSound(tieSound);
        result = `It's a draw! You both chose ${playerChoice}.`;
    }
    else if(
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice ==='rock')||
    (playerChoice ==='scissors' && computerChoice ==='paper')) {
result = "You win! " + playerChoice + " beats " + computerChoice;
playSound(winSound);
playerScore++;
    }else{
        result = "You lose! " +computerChoice +" beats " +playerChoice;
        playSound(loseSound);
    computerScore++;
    }
    document.getElementById('result').textContent= result;
    document.getElementById('score').textContent=`Player:  ${playerScore}  | Computer: ${computerScore}`;
}
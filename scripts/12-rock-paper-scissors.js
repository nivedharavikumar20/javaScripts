const score = JSON.parse(localStorage.getItem('score'))||{
    wins:0,
    losses:0,
    ties:0
};

updateScoreElement();

/*if(!score){       if(score===null)
    score={
        wins:0,
        losses:0,
        tie:0
    };
}*/

let isAutoPlaying = false;
let intervalId; 

function autoPlay(){
    if(!isAutoPlaying){
        intervalId = setInterval(function(){
        const playerMove = pickComputerMove();
        playGame(playerMove);
        }, 1000);
        isAutoPlaying = true;
    } else{
        clearInterval(intervalId);
        isAutoPlaying = false;
    }

}
function playGame(playerMove){
    const computerMove = pickComputerMove();

    result = ' ';
    if(playerMove === 'Scissors'){

        if(computerMove === 'Scissors'){
            result = 'tie';
        }
        else if(computerMove === 'Rock'){
            result = 'you lose';
        }
        else if(computerMove === 'Paper'){
            result = 'you win';
        }
    }else if(playerMove === 'Paper'){

        if(computerMove === 'Paper'){
            result = 'tie';
        }
        else if(computerMove === 'Scissors'){
            result = 'you lose';
        }
        else if(computerMove === 'Rock'){
            result = 'you win';
        }
    }else if(playerMove === 'Rock'){

        if(computerMove === 'Rock'){
            result = 'tie';
        }
        else if(computerMove === 'Paper'){
            result = 'you lose';
        }
        else if(computerMove === 'Scissors'){
            result = 'you win';
        }
    }

    if(result === 'you win'){
        score.wins += 1;
    }else if(result === 'you lose'){
        score.losses += 1;
    }else if(result === 'tie'){
        score.ties += 1;
    }

    localStorage.setItem('score',JSON.stringify(score));

    updateScoreElement();

    document.querySelector('.js-result').innerHTML = result;

    document.querySelector('.js-moves').innerHTML = 
    `you
    <img src="/images/${playerMove}-emoji.png" 
    class="move-icon">
    <img src="/images/${computerMove}-emoji.png" 
    class="move-icon">
    computer`;

}

function updateScoreElement(){
    document.querySelector('.js-score').innerHTML = `win: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
}

function pickComputerMove(){
    const randomnumber = Math.random();

    var computerMove = '';

    if(randomnumber >= 0 && randomnumber < 1/3){
        computerMove = 'Rock';
    }
    else if(randomnumber >= 1/3 && randomnumber < 2/3){
        computerMove = 'Paper';
    }
    else if(randomnumber >= 2/3 && randomnumber < 1){
        computerMove = 'Scissors';
    }
    return computerMove;
}
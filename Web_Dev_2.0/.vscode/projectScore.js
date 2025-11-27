
const p1Button=document.querySelector('#p1Button');
const p2Button=document.querySelector('#p2Button');
const p1ScoreDisplay=document.querySelector('#p1ScoreDisplay');
const p2ScoreDisplay=document.querySelector('#p2ScoreDisplay');
const resetButton=document.querySelector('#resetButton');
const select=document.querySelector('#playto');
let p1Score=0;
let p2Score=0;
let winningScore=3;

// const h2=document.createElement('h2');
// h2.innerText="Default Winning Score is : 3";
// h1.appendChild(h2);

select.addEventListener('change',function(){
    winningScore=parseInt(this.value);
    doReset();
})
let isGameover=false;

p1Button.addEventListener('click',function(e){
    if(isGameover===false){
        p1Score=p1Score+1;
        if(p1Score===winningScore){
            isGameover=true;
            p1ScoreDisplay.style.color='green';
            p2ScoreDisplay.style.color='red';
            p1Button.disabled=true;
            p2Button.disabled=true;
        }
        p1ScoreDisplay.textContent=p1Score;
    }
    
})

p2Button.addEventListener('click',function(e){
    if(isGameover===false){
        p2Score=p2Score+1;
        if(p2Score===winningScore){
            isGameover=true;
            p2ScoreDisplay.style.color='green';
            p1ScoreDisplay.style.color='red';
            p1Button.disabled=true;
            p2Button.disabled=true; 
            
        }
        p2ScoreDisplay.textContent=p2Score;
    }
    
})

resetButton.addEventListener('click',doReset);

function doReset(){
    p1Score=0;
    p2Score=0;
    p1ScoreDisplay.textContent=0;
    p2ScoreDisplay.textContent=0;
    isGameover=false;
    p1ScoreDisplay.style.color='black';
    p2ScoreDisplay.style.color='black';
    p1Button.disabled=false;
    p2Button.disabled=false;
}








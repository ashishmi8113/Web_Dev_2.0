// // WRITE YOUR CODE IN HERE:
// const buttons={};
// for(let i=0;i<100;i++){
//    buttons[i]=document.createElement('button');
//    buttons[i].innerText=`Buttons${i}`;
// }

// const container=document.querySelector('.container');
// for(let i=0;i<100;i++){
//     container.appendChild(`buttons${i}`);
// }


// // WRITE YOUR CODE IN HERE:

// // for(let i=0;i<100;i++){
//    const button=document.createElement('button');
//    button.innerText="button1";
// // }

// const container=document.querySelector('.container');
// // for(let i=0;i<100;i++){
//     container.appendChild(button);
// // }


// const container = document.querySelector('.container');

// // Loop to create and append 100 buttons
// for (let i = 0; i < 100; i++) {
//     const button = document.createElement('button');
//     button.innerText = "button" + (i + 1); // To label buttons as button1, button2, ..., button100
//     container.appendChild(button);
// }

// const h1=document.querySelector('h1');
// h1.remove();

// const reset=document.querySelector('button');
// const h1=document.querySelector('h1');


// reset.addEventListener('click',()=>{
//     let color= Math.floor(Math.random()*255)+1;
//     let color2= Math.floor(Math.random()*255)+1;
//     let color3= Math.floor(Math.random()*255)+1;
//     let randomColors=`rgb(${color},${color2},${color3})`;
//     h1.innerText = randomColors;
//     document.body.style.backgroundColor=randomColors;
//     console.log(h1.innerText);
// })

// // // // OR OR OR OR OR OR OR OR OR OR OR OR OR OR OR OR 

const reset=document.querySelector('button');
const h1=document.querySelector('h1');


const generateRandomColor=()=>{
    let color= Math.floor(Math.random()*255)+1;
    let color2= Math.floor(Math.random()*255)+1;
    let color3= Math.floor(Math.random()*255)+1;
    return `rgb(${color},${color2},${color3})`;
}

reset.addEventListener('click',()=>{
    
    let randomColors=generateRandomColor();
    h1.innerText = randomColors;
    document.body.style.backgroundColor=randomColors;
    console.log(h1.innerText);

})

// const input=document.querySelector('input');
// input.addEventListener('keydown',(e)=>{
//     console.log(e.key);
//     console.log(e.code);
// })

const formSelect=document.querySelector('#formID');
const inputText=document.querySelector('input');
const ul=document.querySelector('#cats');
const h2=document.createElement('h2');
h2.innerText="Searched History";
formSelect.addEventListener("submit",function(e){
    e.preventDefault();
    const inputValue=(inputText.value);
    const liList=document.createElement('li');
    if(inputValue!=""){
        ul.prepend(h2);
        liList.innerText=inputValue;
        ul.append(liList);
        inputText.value="";
    }
})

ul.addEventListener('click',function(e){
    e.target.nodeName==='LI' && e.target.remove();
})
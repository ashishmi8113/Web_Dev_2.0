const input=document.querySelector('#fname');
const container=document.querySelector('.container');
container.addEventListener('click',(e)=>{
    container.style.backgroundColor='blue';
})
input.addEventListener('click',(e)=>{
    input.style.backgroundColor='red';
    e.stopPropagation();
})
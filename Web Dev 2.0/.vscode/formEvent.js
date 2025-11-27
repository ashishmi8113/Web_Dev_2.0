// Leave the next line, the form must be assigned to a variable named 'form' in order for the exercise test to pass
const form = document.querySelector('form');
const inpro=document.querySelector('#product');
const inqty=document.querySelector('#qty');
const ul=document.querySelector('ul');
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const provalue=inpro.value;
    const qtyvalue=inqty.value;
    const newLi=document.createElement('li');
    const combinevalue=qtyvalue +" "+provalue;
    newLi.innerText=combinevalue;
    ul.append(newLi);
    inpro.value="";
    inqty.value="";
    
})
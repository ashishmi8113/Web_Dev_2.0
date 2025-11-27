const input=document.querySelector('input');
let newli=document.createElement('li');
const ul=document.querySelector('ul');

input.addEventListener('input',function(e){
    let year=parseInt(input.value);
    if(year>=1924){
        let age=2024-(year);
        if(age>=0){
            newli.innerText=age+" Years";
            ul.append(newli);
        }
        else{
            newli.innerText="Galat Saal Daal Diya :((";
        }
    }
    else{
        newli.innerText="Lagta hai Bahut Jada Purane Log hai !!! :))"
    }

})
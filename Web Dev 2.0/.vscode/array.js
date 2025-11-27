// let maxNum=parseInt(prompt("Enter the Maximum Number !!"));
// while(!maxNum){
//     maxNum=parseInt(prompt("Please Enter the Valid Maximum Number !!"));
// }
// let targetNum=Math.floor(Math.random()*maxNum)+1;
// console.log(targetNum);
// let input=parseInt(prompt("Guess The Number !!"));
// let i=1;
// while(parseInt(input)!==targetNum){
//     if(input==='q'){
//         console.log("You Quit !!!");
//         break;
//     }
//     if(input>targetNum){
//         input=prompt("Guess is Large");
//         i++;
//     }
//     else if(input<targetNum){
//         input=prompt("Guess is Small");
//         i++;
//     }
//     else{
//         console.log("You Won The Game, You Guessed it Correctly in "+i+" Times");
//         break;
//     }
// }

























let conti=true;
let itemNum=1;
let items=[];
while(conti){
    let input=parseInt(prompt("What do you want ? 1.NEW 2.LIST 3.DELETE 4.QUIT APP"));
    if(input===1){
        let add=prompt("Enter the Items In the List !!");
        items.push(add);
        console.log("Item is Added to Last !!");
    }
    else if(input===2){
        for(let i of items){
            console.log(i);
        }
    }
    else if(input===3){
        items.pop();
        console.log("Last item is Deleted !!!")
    }
    else if(input===4){
        console.log("Thanks For using our APP !!\nYour Item in the List are as Follows :- ");
        for(let i of items){
            console.log(i);
        }
        break;
    }
    else{
        console.log("Invalid Input!!!")
        break;
    }
}
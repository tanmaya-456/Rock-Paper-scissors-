let usersc=0;
let compsc=0;


// when  a choice is select - what to do
// 1st - access all the choice

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const us= document.querySelector("#userscore");
const cs= document.querySelector("#computerscore");
 

const gencompchoice = ()=>{
    // but first we need to store that choices in a array
    // string cant be generate randomly , but array can be by linking with their index
    const options = ["rock","paper","sissors"];

    // there are classes , eg - math - which can give random no betn 0-1
    // but now we have to generate it betn 0-2

    const randidx =  Math.floor( Math.random() * 3 ) ; // as any no bet 0-1 when multiply by 3 come in yhe range of 0-3 & amth.floor will give us only integer value
     return options[randidx];
    };

    // fn for draw game

    const drawgame = ()=>{
        console.log("game was draw");
             msg.innerText="The game was draw , so play again";
                msg.style.backgroundColor= "black";
        
    };


    const showwinner=(userwin,userchoice,compchoice)=>{
        if (userwin){ // if userwin value if true
            usersc++;
            us.innerText=usersc;
            
            msg.innerText=`you win !  your ${userchoice} beats ${compchoice}`;
            msg.style.backgroundColor= "green";
            
           

        }
        else{
            compsc++;
             cs.innerText=compsc;
            
            msg.innerText=`you loose :)  computer's  ${compchoice} beats ${userchoice}`;
            msg.style.backgroundColor= "red";
            
            

             
        }
    }
   

    const playgame =(userchoice)=>{
    console.log("userchoice=",userchoice);
     // geneate comp choice 
     const compchoice= gencompchoice();
     console.log("comp choice =",compchoice);
     

     if (userchoice === compchoice){
        drawgame();
        
     }
      else { 
        let userwin =  true;
        if (userchoice === "rock"){
             userwin = compchoice==="paper" ? false : true;
        }
         else if (userchoice==="paper"){
            userwin= compchoice === "sissors" ? false : true;
        }
        else { // now user choice is left with a sissors 
             userwin = compchoice === "rock" ? false : true;
        }
     showwinner(userwin,userchoice,compchoice);
        
    }


}


 // now for every choice , we need to access individual choices

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{ //when ever a choice will be clicked , the id is generate , and then given to the above function
        const userchoice = choice.getAttribute("id");
        console.log("choices was clicked",userchoice);
        playgame(userchoice);
    });
});
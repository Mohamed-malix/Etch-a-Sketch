

const continer=document.querySelector('#continer');
continer.style.cssText='display:flex;flex-flow:row wrap;width:680px;height:680px;background:white;border:2px solid black;';

const btn=document.createElement('button');
const btnDiv=document.querySelector('.btn');
btnDiv.appendChild(btn);

const section=document.querySelector('.section');
section.style.cssText='width:100vw;height:100vh;background-color:rgb(27, 27, 109);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;padding-top:20px;'

btnDiv.style.cssText="display:flex;justify-content:center;align-items:start;"
btn.style.cssText="padding:6px 12px; border-radius:12px;font-size:1.2rem;backround:white;border:none;"
btn.textContent="add size";





/* make the squares */

let gridDiv;
function callSqu(x,y){

  for(let i=0;i<x*y; i++){
    gridDiv=document.createElement('div');
    continer.appendChild(gridDiv)

    gridDiv.style.cssText='width:auto;height:auto;padding:10px 20px;border:1px solid #C0C0C0; flex:1;';
    

    gridDiv.addEventListener('mouseover', (e)=>{
       e.target.style.backgroundColor="black";

    //    setTimeout( ()=> {e.target.style.backgroundColor="";
    //    }, 5000);
        
    })

  }

}

callSqu(16,16);





/* Change the the number of squares  */

btn.addEventListener('click', ()=> {
    
   let v1= window.prompt('Enter the number of squares for the width');
   let v2= window.prompt('Enter the number of squares for the height');

    if(v1>=100 && v2>=100){
       v1= prompt("Enter a width value that is less than 100");
       v2= prompt("Enter a height value that is less than 100");
    }
    else if(v1>=100){
        v1= prompt("Enter a width value that is less than 100");
    }
    else if(v2>=100){
        v2= prompt("Enter a height value that is less than 100");
    }
    else{
        callSqu(v1,v2);
    }

})
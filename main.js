

const continer=document.querySelector('#continer');
continer.style.cssText='display:flex;flex-flow:row wrap;width:100vw;height:100vh;margin:0;padding:0;';

const btn=document.createElement('button');
const btnDiv=document.querySelector('.btn');
btnDiv.appendChild(btn);

btnDiv.style.cssText="display:flex;justify-content:center;align-items:start;padding:6px 12px;"
btn.textContent="add size";





/* make the squares */

let gridDiv;
function callSqu(x,y){

  for(let i=0;i<x*y; i++){
    gridDiv=document.createElement('div');
    continer.appendChild(gridDiv)

    gridDiv.style.cssText='box-sizing:box-border;width:80px; height:auto;padding:10px 20px;';
    

    gridDiv.addEventListener('mouseover', (e)=>{
       e.target.style.backgroundColor="black";

       setTimeout( ()=> {e.target.style.backgroundColor="";
       }, 5000);
        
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
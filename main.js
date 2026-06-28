

const continer=document.querySelector('#continer');
continer.style.cssText='display:flex;flex-wrap:wrap;width:680px;height:680px;background:white;border:12px solid  rgb(13, 92, 171);border-radius:12px;';

const btn=document.createElement('button');
const btnDiv=document.querySelector('.btn');
btnDiv.appendChild(btn);

const section=document.querySelector('.section');
section.style.cssText='width:100vw;height:100vh;background-color: #0f2862;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;padding-top:20px;'

btnDiv.style.cssText="display:flex;justify-content:center;align-items:start;"
btn.style.cssText="padding:6px 16px; border-radius:10px;font-size:1.4rem;background:rgb(13, 92, 171);border:none;color:white"
btn.textContent="add size";





/* make the squares */

let gridDiv;
function callSqu(x,y){

    let divWidth=100/x;
    let divHeight=100/y;

  for(let i=0;i<x*y; i++){
    gridDiv=document.createElement('div');
    continer.appendChild(gridDiv);

    gridDiv.style.cssText='min-width:0;min-height:0;border:2px solid #0f2862;';
    gridDiv.style.width=`${divWidth}%`;
    gridDiv.style.height=`${divHeight}%`;
    

    gridDiv.addEventListener('mouseover', (e)=>{
       e.target.style.backgroundColor="black";
        
    })

  }

}

callSqu(16,16);





/* Change the the number of squares  */

btn.addEventListener('click', ()=> {
    
   let v1= window.prompt('Enter the number of squares for the width');
   let v2= window.prompt('Enter the number of squares for the height');
   continer.innerHTML="";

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
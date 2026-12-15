let parent= document.getElementById("first");  
let child = document.getElementById("second");

let childwidth= child.offsetWidth;

let timer=setInterval(function(){
    childwidth += 50;
    child.style.width=`${childwidth}px`;
    console.log(childwidth);
    if(childwidth>=500){
        clearInterval(timer);
    }
}, 1000);
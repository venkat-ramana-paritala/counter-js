document.getElementById("p").innerHTML = 0;
let a = 0;
document.getElementById("add").onclick=function(){
    a+=1;
    document.getElementById("p").innerHTML=a;
}

document.getElementById("dec").onclick=function(){
    a-=1;
    document.getElementById("p").innerHTML=a;
}

document.getElementById("reset").onclick = function(){
    a=0;
    document.getElementById("p").innerHTML=0;
}
console.log(`Hello`);
console.log(`"+" increments the count by 1`);
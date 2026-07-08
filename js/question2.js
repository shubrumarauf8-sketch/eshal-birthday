const yesBtn=document.getElementById("yesBtn");
const maybeBtn=document.getElementById("maybeBtn");

function nextPage(){

document.body.style.opacity="0";

setTimeout(()=>{

window.location.href="question3.html";

},500);

}

yesBtn.addEventListener("click",nextPage);
maybeBtn.addEventListener("click",nextPage);

window.onload=()=>{

document.body.style.opacity="1";
document.body.style.transition=".8s";

}
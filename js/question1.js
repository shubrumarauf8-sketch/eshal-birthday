const yesBtn=document.getElementById("yesBtn");
const maybeBtn=document.getElementById("maybeBtn");

function nextPage(){

document.body.style.opacity="0";

setTimeout(()=>{

window.location.href="question2.html";

},500);

}

yesBtn.addEventListener("click",nextPage);

maybeBtn.addEventListener("click",nextPage);


// Button hover sound effect (future ke liye)
document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.08)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});


// Fade In
window.onload=()=>{

document.body.style.opacity="1";

document.body.style.transition=".8s";

}
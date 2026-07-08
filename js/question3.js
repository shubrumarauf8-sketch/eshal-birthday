const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

window.location.href="lock.html";

},500);

});

const messages=[

"🥺 Are you sure?",

"🌸 Think once more",

"😅 Still no?",

"🤍 One last chance?",

"😊 It's okay"

];

let count=0;

noBtn.addEventListener("click",()=>{

if(count < messages.length){

noBtn.innerHTML=messages[count];

count++;

}

else{

alert("💖 Thank you for being honest.\nI still hope this little birthday surprise made you smile. 😊");

document.body.style.opacity="0";

setTimeout(()=>{

window.location.href="lock.html";

},800);

}

});

window.onload=()=>{

document.body.style.opacity="1";

document.body.style.transition=".8s";

}
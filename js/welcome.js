// ==========================
// Typing Effect
// ==========================

const text = "Happy Birthday Eshal ❤️";
const typing = document.getElementById("typing");

let i = 0;

function typeWriter(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,90);

    }

}

typeWriter();



// ==========================
// Cake Animation
// ==========================

const cake = document.querySelector(".cake");

if(cake){

cake.addEventListener("click",()=>{

cake.style.transform="scale(1.3) rotate(15deg)";

setTimeout(()=>{

cake.style.transform="scale(1)";

},300);

createConfetti();

});

}



// ==========================
// Continue Button
// ==========================

const btn=document.getElementById("continue");

if(btn){

btn.addEventListener("click",()=>{

window.location.href="question1.html";

});

}



// ==========================
// Sparkles on Mouse Move
// ==========================

document.addEventListener("mousemove",(e)=>{

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=e.clientX+"px";

star.style.top=e.clientY+"px";

star.style.fontSize="18px";

star.style.pointerEvents="none";

star.style.transition="1s";

document.body.appendChild(star);

setTimeout(()=>{

star.style.opacity="0";

star.style.transform="translateY(-40px) scale(2)";

},10);

setTimeout(()=>{

star.remove();

},1000);

});



// ==========================
// Floating Hearts Every 2 sec
// ==========================

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.pointerEvents="none";

heart.style.transition="8s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh)";

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},8000);

},1500);



// ==========================
// Simple Confetti
// ==========================

function createConfetti(){

for(let i=0;i<120;i++){

const c=document.createElement("div");

c.innerHTML=["🎉","✨","💖","🌸","🎊"][Math.floor(Math.random()*5)];

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.fontSize=(15+Math.random()*20)+"px";

c.style.pointerEvents="none";

c.style.transition=(3+Math.random()*2)+"s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.style.transform=`translateY(${window.innerHeight+100}px) rotate(${Math.random()*720}deg)`;

},50);

setTimeout(()=>{

c.remove();

},5000);

}

}
const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(5+Math.random()*6)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,350);

const gift=document.querySelector(".gift-box");

if(gift){

gift.addEventListener("click",()=>{

gift.innerHTML="🎂";

gift.style.transform="scale(1.2) rotate(15deg)";

setTimeout(()=>{

gift.style.transform="scale(1)";

},300);

});

}
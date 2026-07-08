const password = document.getElementById("password");
const unlockBtn = document.getElementById("unlock");
const message = document.getElementById("message");
const card = document.querySelector(".lock-card");
const teddy = document.querySelector(".teddy");

unlockBtn.addEventListener("click", checkPassword);

password.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        checkPassword();

    }

});

function checkPassword(){

    let value = password.value.trim().toLowerCase();

    if(value === "chuza"){

        message.style.color="#ffffff";
        message.innerHTML="💖 Welcome Chuza... Unlocking your secret letter...";

        card.style.boxShadow="0 0 40px #ffffff";
        card.style.transform="scale(1.03)";

        teddy.style.transform="translateY(-15px) scale(1.08)";

        createHearts();

        setTimeout(()=>{

            window.location.href="final.html";

        },1800);

    }

    else{

        message.style.color="#ffd6e8";
        message.innerHTML="🥺 Oops... That's not the password.";

        card.classList.add("shake");

        password.style.border="3px solid #ff5d8f";

        setTimeout(()=>{

            card.classList.remove("shake");

            password.style.border="none";

        },600);

    }

}

function createHearts(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.innerHTML="💖";

        heart.style.position="fixed";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="-30px";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.pointerEvents="none";

        heart.style.transition="4s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.style.transform="translateY(-120vh) rotate(360deg)";
            heart.style.opacity="0";

        },50);

        setTimeout(()=>{

            heart.remove();

        },4000);

    }

}
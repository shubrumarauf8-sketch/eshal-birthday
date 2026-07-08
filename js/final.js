const text = `Dear Eshal, 🌸

Happy Birthday! 🎂

Agar tum yahan tak aa gayi ho...

To sabse pehle thank you. ❤️

Shayad tum soch rahi hogi ke itni si website banane ki zarurat kya thi.

Sach kahun...

Iska koi special reason nahi tha.

Bas dil ne kaha ke tumhare birthday par kuch aisa karun jo thoda different ho.

Aur haan...

Password "chuza" dekh kar shayad tum thoda hansi hogi. 😂🐥

Main ye letter kisi expectation ke saath nahi likh raha.

Na hi kisi answer ki umeed mein.

Bas itna chahta tha ke tumhare birthday par tum ek baar smile kar do. 😊

Agar kabhi meri kisi baat se tum uncomfortable hui ho...

Ya maine koi galti ki ho...

To uske liye genuinely sorry.

Dil se dua karta hoon...

Allah tumhe hamesha sehat, khushi aur kamyabi de.

Tumhari har dua qubool ho.

Aur tumhari zindagi hamesha muskurahat se bhari rahe. 🤲❤️

Aur agar kabhi future mein hamari baat ho jaye...

To mujhe khushi hogi.

Aur agar na bhi ho...

To bhi meri taraf se tumhare liye sirf achhi duaein rahengi.

Take care of yourself.

Keep smiling. 🌸

✨ Happy Birthday Once Again, Chuza. 🐥💖

— Shubruma 💙`;

const typing = document.getElementById("typing");

let i = 0;

function typeWriter(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,35);

    }

}

typeWriter();




// Finish Button

const finish = document.getElementById("finish");

finish.addEventListener("click",()=>{

    createConfetti();

    alert("🎉 Thank you for reading till the end.\n\nHappy Birthday once again! 💖");

});




// Confetti

function createConfetti(){

    for(let i=0;i<120;i++){

        const item=document.createElement("div");

        item.innerHTML=["💖","✨","🌸","🎉","💕"][Math.floor(Math.random()*5)];

        item.style.position="fixed";

        item.style.left=Math.random()*100+"vw";

        item.style.top="-20px";

        item.style.fontSize=(15+Math.random()*20)+"px";

        item.style.pointerEvents="none";

        item.style.transition=(3+Math.random()*2)+"s linear";

        document.body.appendChild(item);

        setTimeout(()=>{

            item.style.transform=`translateY(${window.innerHeight+100}px) rotate(${Math.random()*720}deg)`;

            item.style.opacity="0";

        },50);

        setTimeout(()=>{

            item.remove();

        },5000);

    }

}
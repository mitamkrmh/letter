/* ===============================
   ELEMENT
================================ */
const envelope = document.getElementById("envelope");
const opening = document.getElementById("opening");

const letterSection = document.getElementById("letterSection");
const gallery = document.getElementById("gallery");
const counter = document.getElementById("counter");
const ending = document.getElementById("ending");

const continueBtn = document.getElementById("continueBtn");

const typewriter = document.getElementById("typewriter");
const todayDate = document.getElementById("todayDate");

const loveButton = document.getElementById("loveButton");
const loveMessage = document.getElementById("loveMessage");
const closeLetter = document.getElementById("closeLetter");

const heartsContainer = document.getElementById("hearts-container");
const daysTogether = document.getElementById("daysTogether");
/* ===============================
   DATE
================================ */
const today = new Date();
const months = [
"Januari",
"Februari",
"Maret",
"April",
"Mei",
"Juni",
"Juli",
"Agustus",
"September",
"Oktober",
"November",
"Desember"
];
todayDate.innerHTML =
today.getDate() +
" " +
months[today.getMonth()] +
" " +
today.getFullYear();
/* ===============================
   LETTER
================================ */
const letter = `Hai,
Aku cuma mau bilang makasih. 
Makasih karena udah hadir di hidup aku. 
Makasih karena selalu sabar, selalu nemenin, dan selalu bikin hari-hari aku terasa lebih menyenangkan.
Semoga kita selalu punya banyak cerita baru untuk dikenang.
Kalau suatu hari nanti kamu baca surat ini lagi...
Semoga kita masih saling menggenggam tangan.
Aku sayang kamu. 💜`;
/* ===============================
   OPEN ENVELOPE
================================ */
envelope.addEventListener("click",()=>{
    // reset surat
    index = 0;
    typewriter.innerHTML = "";
    envelope.classList.add("open");
    setTimeout(()=>{
        opening.style.display="none";
        letterSection.classList.remove("hidden");
         typeLetter();
    },1300);
});
/* ===============================
   TYPEWRITER
================================ */
let index=0;
function typeLetter(){
    if(index<letter.length){
        typewriter.innerHTML+=letter.charAt(index);
        index++;
        setTimeout(typeLetter,35);
    }
}
/* ===============================
   CONTINUE
================================ */
continueBtn.addEventListener("click",()=>{
    gallery.classList.remove("hidden");
    gallery.scrollIntoView({
        behavior:"smooth"
    });
    setTimeout(()=>{
        counter.classList.remove("hidden");
    },500);
    setTimeout(()=>{
        ending.classList.remove("hidden");
    },900);
    continueBtn.style.display="none";
});
/* ===============================
   DAYS COUNTER
================================ */
const anniversary = new Date("2022-11-22");
function updateDays(){
    const now = new Date();
    const diff = now - anniversary;
    const days = Math.floor(
        diff / (1000*60*60*24)
    );
    daysTogether.innerHTML =
    " " + days + " Days ";
}
updateDays();
/* ===============================
   LOVE BUTTON
================================ */
loveButton.addEventListener("click",()=>{
    loveMessage.style.display="block";
    loveMessage.scrollIntoView({
        behavior:"smooth"
    });
    launchHearts();
});
/* ===============================
   HEART ANIMATION
================================ */
function launchHearts(){
    for(let i = 0; i < 80; i++){
        setTimeout(createHeart, i * 80);
    }
}
function createHeart(){
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    const emoji = [
        "💜",
        "🤍",
        "💖",
        "✨",
        "🌸"
    ];
    heart.innerHTML =
        emoji[Math.floor(Math.random()*emoji.length)];
    heart.style.left =
        Math.random()*100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize =
        (20 + Math.random()*25) + "px";
    document.body.appendChild(heart);
    setTimeout(()=>{
        heart.remove();
    },4000);
}
/* ===============================
   PHOTO ANIMATION
================================ */
const photos = document.querySelectorAll(".photo");
photos.forEach(photo=>{
    photo.addEventListener("click",()=>{
        photo.classList.toggle("active");
    });
});
/* ===============================
   PARALLAX
================================ */
window.addEventListener("scroll",()=>{
    const value = window.scrollY;
    document.getElementById("background").style.transform =
        `translateY(${value*0.15}px)`;
});
/* ===============================
   FLOATING SPARKLES
================================ */
function sparkle(){
    const sparkle = document.createElement("div");
    sparkle.innerHTML = "✨";
    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random()*100 + "vw";
    sparkle.style.top = "100vh";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize =
        (12 + Math.random()*18) + "px";
    sparkle.style.opacity = ".8";
    sparkle.style.animation =
        "heartFloat 6s linear forwards";
    document.body.appendChild(sparkle);
    setTimeout(()=>{
        sparkle.remove();
    },6000);
}
setInterval(sparkle,1200);
/* ===============================
   RANDOM FLOATING HEARTS
================================ */
function randomHeart(){
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "💜";
    heart.style.left =
        Math.random()*100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize =
        (18 + Math.random()*18) + "px";
    document.body.appendChild(heart);
    setTimeout(()=>{
        heart.remove();
    },4000);
}
setInterval(randomHeart,3000);
/* ===============================
   PHOTO HOVER EFFECT
================================ */
photos.forEach((photo)=>{
    photo.addEventListener("mouseenter",()=>{
        photo.style.transition=".35s";
        photo.style.transform += " scale(1.05)";
    });
    photo.addEventListener("mouseleave",()=>{
        photo.style.transform="";
    });
});
/* ===============================
   END
================================ */
closeLetter.addEventListener("click",()=>{
    letterSection.classList.add("hidden");
    gallery.classList.add("hidden");
    counter.classList.add("hidden");
    ending.classList.add("hidden");
    opening.style.display="flex";
    envelope.classList.remove("open");
    typewriter.innerHTML="";
    index=0;
    loveMessage.style.display="none";
    loveButton.style.display="block";
    continueBtn.style.display="block";
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
console.log("💜 Love Letter Loaded Successfully 💜");
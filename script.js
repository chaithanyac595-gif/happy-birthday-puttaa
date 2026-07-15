const images=[
"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg",
"images/photo4.jpg",
"images/photo5.jpg"
];

let i=0;

setInterval(()=>{

i++;

if(i>=images.length){

i=0;

}

document.getElementById("slide").src=images[i];

},3000);

function playMusic(){

document.getElementById("music").play();

}

function hearts(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=2+Math.random()*5+"s";

heart.style.fontSize=20+Math.random()*30+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

setInterval(hearts,300);
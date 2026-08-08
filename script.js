const reveals = document.querySelectorAll(".reveal");
function revealOnScroll(){
    const windowHeight = window.innerHeight;
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if(elementTop < windowHeight - 100){
            element.classList.add("active");
        }
    });
}
window.addEventListener(
    "scroll",
    revealOnScroll
);
revealOnScroll();
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll",()=>{
    if(window.scrollY > 50){
        navbar.style.background =
        "rgba(255,255,255,0.15)";
    }
    else{
        navbar.style.background =
        "rgba(255,255,255,0.08)";
    }
});
const title = document.querySelector(".hero h2");
const text =
"Software Developer & AI Enthusiast";
let index = 0;
function typing(){
    if(index < text.length){
        title.textContent += text.charAt(index);
        index++;
        setTimeout(
            typing,
            80
        );
    }
}
title.textContent = "";
setTimeout(
    typing,
    800
);
const sections =
document.querySelectorAll("section");
const navLinks =
document.querySelectorAll(".nav-links a");
window.addEventListener(
"scroll",
()=>{

let current="";

sections.forEach(section=>{

const sectionTop =
section.offsetTop - 150;

if(scrollY >= sectionTop){

current =
section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.style.color="";

if(link.getAttribute("href")
===
"#"+current){

link.style.color =
"#d98b9c";

}

});

});

const image =
document.querySelector(".image-card");

image.addEventListener(
"mousemove",
(e)=>{

const rect =
image.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateX =
(y - rect.height/2)/20;

const rotateY =
(rect.width/2 - x)/20;

image.style.transform =
`
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
`;

});

image.addEventListener(
"mouseleave",
()=>{

image.style.transform =
"rotateX(0) rotateY(0)";

});

const buttons =
document.querySelectorAll(
".primary-btn,.secondary-btn,.nav-btn"
);

buttons.forEach(button=>{

button.addEventListener(
"click",
()=>{

button.style.transform =
"scale(.95)";

setTimeout(()=>{

button.style.transform =
"";

},150);

});

});
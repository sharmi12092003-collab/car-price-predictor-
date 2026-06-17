/* AUTO SLIDER */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function autoSlide(){

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

slides[currentSlide].classList.add("active");
}

setInterval(autoSlide, 5000);

/* NAVBAR EFFECT */

window.addEventListener("scroll",()=>{

const navbar =
document.querySelector(".navbar");

if(window.scrollY > 50){

navbar.style.background =
"rgba(5,8,22,.92)";

}else{

navbar.style.background =
"rgba(5,8,22,.65)";
}

});
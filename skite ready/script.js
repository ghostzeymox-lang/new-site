
// Menu actif
document.querySelectorAll("header a").forEach(a=>{
 if(a.href===window.location.href){ a.style.color="#ffcc00"; }
});

// Apparition animée
const observer=new IntersectionObserver(entries=>{
 entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("visible"); }});
});
document.querySelectorAll(".card").forEach(c=>observer.observe(c));

// Slider auto
let slideIndex=0;
function showSlides(){
 let slides=document.querySelectorAll(".slide");
 slides.forEach(s=>s.style.display="none");
 slideIndex++;
 if(slideIndex>slides.length){slideIndex=1;}
 slides[slideIndex-1].style.display="block";
 setTimeout(showSlides,3000);
}
showSlides();

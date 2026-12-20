const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector(".site-header nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")))}
const header=document.querySelector(".site-header");window.addEventListener("scroll",()=>header&&header.classList.toggle("scrolled",window.scrollY>80),{passive:true});
const lb=document.querySelector(".lightbox"),lbimg=lb?.querySelector("img"),close=lb?.querySelector(".lightbox-close");
document.querySelectorAll(".gallery-item").forEach(b=>b.addEventListener("click",()=>{lbimg.src=b.dataset.src;lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeLb(){if(!lb)return;lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.style.overflow=""}
close?.addEventListener("click",closeLb);lb?.addEventListener("click",e=>{if(e.target===lb)closeLb()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLb()});

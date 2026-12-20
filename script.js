const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector(".site-header nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")))}
const header=document.querySelector(".site-header");window.addEventListener("scroll",()=>header&&header.classList.toggle("scrolled",window.scrollY>80),{passive:true});
const lb=document.querySelector(".lightbox"),lbimg=lb?.querySelector("img"),close=lb?.querySelector(".lightbox-close");
document.querySelectorAll(".gallery-item").forEach(b=>b.addEventListener("click",()=>{lbimg.src=b.dataset.src;lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeLb(){if(!lb)return;lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.style.overflow=""}
close?.addEventListener("click",closeLb);lb?.addEventListener("click",e=>{if(e.target===lb)closeLb()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLb()});

/* Contact: Formspree-ready native HTML POST. Until a valid endpoint is configured,
   open a prefilled email and never falsely report an online submission. */
const inquiryForm=document.querySelector("#contact-inquiry-form");
if(inquiryForm){
  const endpoint=(inquiryForm.dataset.formspreeEndpoint||"").trim();
  const formspreeReady=/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint);
  const submitBtn=inquiryForm.querySelector('button[type="submit"]');
  const note=inquiryForm.querySelector(".inquiry-note");
  if(formspreeReady){
    inquiryForm.action=endpoint;
    inquiryForm.method="POST";
    inquiryForm.enctype="application/x-www-form-urlencoded";
    submitBtn.textContent="Send my inquiry";
    if(note)note.textContent="Your inquiry will be processed by Formspree. Please don't include payment or other sensitive information.";
  }else{
    inquiryForm.addEventListener("submit",event=>{
      event.preventDefault();
      if(!inquiryForm.reportValidity())return;
      const fields=Object.fromEntries(new FormData(inquiryForm).entries());
      const body=[
        "Photography Inquiry",
        "",
        "Name: "+(fields.name||""),
        "Email: "+(fields.email||""),
        "Phone: "+(fields.phone||""),
        "Session type: "+(fields.session_type||""),
        "Preferred date: "+(fields.preferred_date||""),
        "Location or venue: "+(fields.location_or_venue||""),
        "",
        "About the session:",
        fields.message||""
      ].join("\n");
      const url="mailto:kelcilangleyphotography@gmail.com?subject="+encodeURIComponent("Photography Inquiry")+"&body="+encodeURIComponent(body);
      const link=inquiryForm.querySelector("#inquiry-fallback");
      const status=inquiryForm.querySelector("#inquiry-status");
      link.href=url;
      link.hidden=false;
      status.hidden=false;
      status.className="inquiry-status";
      status.textContent="Your details are ready. Your email app should open so you can send the draft. If it doesn't, tap 'Open my email draft' below. Nothing is sent until you send the email.";
      window.location.href=url;
    });
  }
}

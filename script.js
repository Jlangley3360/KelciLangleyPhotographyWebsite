const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector(".site-header nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")))}
const header=document.querySelector(".site-header");window.addEventListener("scroll",()=>header&&header.classList.toggle("scrolled",window.scrollY>80),{passive:true});
const lb=document.querySelector(".lightbox"),lbimg=lb?.querySelector("img"),close=lb?.querySelector(".lightbox-close");
document.querySelectorAll(".gallery-item").forEach(b=>b.addEventListener("click",()=>{lbimg.src=b.dataset.src;lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeLb(){if(!lb)return;lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.style.overflow=""}
close?.addEventListener("click",closeLb);lb?.addEventListener("click",e=>{if(e.target===lb)closeLb()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLb()});

/* Inquiry: avoid an indefinite third-party form submission and provide an email fallback.
   The site's normal HTML form action remains available if JavaScript is disabled. */
const inquiryForm=document.querySelector("#contact-inquiry-form");
if(inquiryForm){
  const submitBtn=inquiryForm.querySelector('button[type="submit"]');
  const statusEl=document.querySelector("#inquiry-status");
  const fallback=document.querySelector("#inquiry-fallback");
  const recipient="kelcilangleyphotography@gmail.com";
  inquiryForm.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!inquiryForm.reportValidity())return;
    const fields=Object.fromEntries(new FormData(inquiryForm).entries());
    const mailBody=[
      "Photography inquiry (sent directly by email)",
      "",
      "Name: "+(fields.name||""),
      "Email: "+(fields.email||""),
      "Phone: "+(fields.phone||""),
      "Session: "+(fields.session_type||""),
      "Preferred date: "+(fields.preferred_date||""),
      "Location/venue: "+(fields.location_or_venue||""),
      "",
      "Plans:",
      fields.message||""
    ].join("\n");
    fallback.href="mailto:"+recipient+"?subject="+encodeURIComponent("Photography Inquiry")+"&body="+encodeURIComponent(mailBody);
    fallback.hidden=true;
    statusEl.hidden=false;
    statusEl.className="inquiry-status";
    statusEl.textContent="Sending your inquiry…";
    submitBtn.disabled=true;
    submitBtn.textContent="Sending…";
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),18000);
    try{
      const response=await fetch("https://formsubmit.co/ajax/"+recipient,{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(fields),
        signal:controller.signal
      });
      if(!response.ok)throw new Error("Service did not accept the request.");
      const payload=await response.json();
      if(String(payload.success)!=="true")throw new Error("Submission not confirmed.");
      statusEl.className="inquiry-status inquiry-success";
      statusEl.textContent="Your inquiry was accepted by our form service. Kelci will receive it once the email destination is activated. If you don't hear back, please email her directly.";
      fallback.hidden=false;
      inquiryForm.reset();
    }catch(err){
      statusEl.className="inquiry-status inquiry-error";
      statusEl.textContent="We couldn't confirm that your inquiry went through. Please use the email link below to make sure Kelci receives your message.";
      fallback.hidden=false;
    }finally{
      clearTimeout(timeout);
      submitBtn.disabled=false;
      submitBtn.textContent="Send my inquiry";
    }
  });
}

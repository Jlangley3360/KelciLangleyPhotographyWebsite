const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector(".site-header nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")))}
const header=document.querySelector(".site-header");window.addEventListener("scroll",()=>header&&header.classList.toggle("scrolled",window.scrollY>80),{passive:true});
const lb=document.querySelector(".lightbox"),lbimg=lb?.querySelector("img"),close=lb?.querySelector(".lightbox-close");
document.querySelectorAll(".gallery-item").forEach(b=>b.addEventListener("click",()=>{lbimg.src=b.dataset.src;lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeLb(){if(!lb)return;lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.style.overflow=""}
close?.addEventListener("click",closeLb);lb?.addEventListener("click",e=>{if(e.target===lb)closeLb()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLb()});

/* Photography inquiries.
 * Add the verified Formspree endpoint to #contact-inquiry-form[data-formspree-endpoint]
 * and to its action attribute to enable the online delivery service.
 * Until then, offer a prefilled email draft instead of submitting into a broken service. */
const inquiryForm=document.querySelector("#contact-inquiry-form");
if(inquiryForm){
  const submitBtn=inquiryForm.querySelector('button[type="submit"]');
  const statusEl=document.querySelector("#inquiry-status");
  const fallback=document.querySelector("#inquiry-fallback");
  const recipient="kelcilangleyphotography@gmail.com";
  const endpoint=(inquiryForm.dataset.formspreeEndpoint||"").trim();
  const formspreeReady=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
  if(formspreeReady){
    submitBtn.textContent="Send my inquiry";
    inquiryForm.setAttribute("action",endpoint);
    inquiryForm.setAttribute("enctype","application/x-www-form-urlencoded");
    const note=inquiryForm.querySelector(".inquiry-note");
    if(note)note.textContent="Please don't include payment or other sensitive information. Your inquiry is delivered securely through our form provider.";
  }
  inquiryForm.addEventListener("submit",async event=>{
    event.preventDefault();
    if(!inquiryForm.reportValidity())return;
    const fields=Object.fromEntries(new FormData(inquiryForm).entries());
    const mailBody=[
      "Photography inquiry",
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
    fallback.hidden=false;
    statusEl.hidden=false;
    statusEl.className="inquiry-status";
    if(!formspreeReady){
      statusEl.textContent="Your details are ready. Tap 'Open my email draft' below, then send the email to Kelci. This form has not sent anything yet.";
      return;
    }
    fallback.hidden=true;
    statusEl.textContent="Sending your inquiry…";
    submitBtn.disabled=true;
    submitBtn.textContent="Sending…";
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),18000);
    try{
      const body=new FormData(inquiryForm);
      const response=await fetch(endpoint,{
        method:"POST",
        headers:{Accept:"application/json"},
        body,
        signal:controller.signal
      });
      if(!response.ok){
        let detail="";
        try{const errorPayload=await response.json();detail=(errorPayload.errors||[]).map(x=>x.message).filter(Boolean).join(" ")}catch(_){}
        throw new Error(detail||"The form provider did not accept this submission.");
      }
      statusEl.className="inquiry-status inquiry-success";
      statusEl.textContent="Your inquiry was received! Kelci will be in touch soon.";
      inquiryForm.reset();
      fallback.hidden=true;
    }catch(err){
      statusEl.className="inquiry-status inquiry-error";
      statusEl.textContent="We couldn't confirm delivery. Please use 'Open my email draft' below to send your inquiry directly to Kelci.";
      fallback.hidden=false;
    }finally{
      clearTimeout(timeout);
      submitBtn.disabled=false;
      submitBtn.textContent="Send my inquiry";
    }
  });
}

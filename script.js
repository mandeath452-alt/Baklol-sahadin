/* scroll */
const buttons = document.querySelectorAll(".next");

buttons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    const next = btn.dataset.next;
    document.getElementById(next).scrollIntoView({
      behavior:"smooth"
    });
  });
});

/* reveal */
const reveal = document.getElementById("reveal");
const popup = document.getElementById("videoPopup");
const video = document.getElementById("roastVideo");

reveal.addEventListener("click",()=>{
  popup.classList.add("show");
  video.play();
});

/* close popup */
popup.addEventListener("click",()=>{
  popup.classList.remove("show");
  video.pause();
});
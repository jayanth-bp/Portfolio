let darkmode = localStorage.getItem('darkmode');
const themeSwitch = document.getElementById('theme-switch');

const enableDarkmode = () =>{
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active');
    darkmode = 'active';
};

const disableDarkmode = () =>{
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', null);
    darkmode = 'disabled'
};

if(darkmode === "active"){
    enableDarkmode();
}

themeSwitch.addEventListener("click" , () =>{
    darkmode !== "active" ? enableDarkmode() : disableDarkmode()
});




const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

const hoverTargets = document.querySelectorAll(
    "#name,.topics-heading,.skill,button,li"
);

hoverTargets.forEach(el => {
    el.addEventListener("mouseenter", () =>{
        cursor.classList.add("scale");
    });

el.addEventListener("mouseleave", () => {
    cursor.classList.remove("scale");
});
});




const warning = document.getElementById("desktop-warning");
let resizeTimer;


function isMobile() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}


function togglePopup(show) {
  if (show) {
    warning.style.display = "flex";
    document.body.style.overflow = "hidden";
  } else {
    warning.style.display = "none";
    document.body.style.overflow = "auto";
  }
}


document.addEventListener("DOMContentLoaded", () => {
  if (isMobile()) {
    togglePopup(true);
  }
});


window.addEventListener("resize", () => {
  if (isMobile()) return; 

  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    togglePopup(window.innerWidth <= 768);
  }, 300);
});

// 🔹 close button
function closeWarning() {
  togglePopup(false);
}


function closewarning(){
   document.getElementById("desktop-warning").style.display = "none";
    document.body.style.overflow = "auto";
}
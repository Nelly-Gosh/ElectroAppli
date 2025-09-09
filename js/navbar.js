const navbarLinks = document.getElementById("navbar-links");
const closeIcon = document.getElementById("close");
const barIcon = document.getElementById("bars");
barIcon.addEventListener("click", () => {
  navbarLinks.classList.add("active");
  barIcon.style.display = "none";
  closeIcon.style.display = "flex";
});
closeIcon.addEventListener("click",()=>{
    navbarLinks.classList.remove("active")
    closeIcon.style.display="none"
    barIcon.style.display="flex"
})
console.log("Hello baby");
const text = document.getElementById("text");
text.addEventListener("click", () => {
  text.style.color = "blue";
});

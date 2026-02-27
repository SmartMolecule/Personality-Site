
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // save mode
  if(document.body.classList.contains("dark-mode")){
    localStorage.setItem("theme","dark");
    toggleBtn.textContent = "☀️";
  }else{
    localStorage.setItem("theme","light");
    toggleBtn.textContent = "🌙";
  }
});

// Load saved mode
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");

  if(savedTheme === "dark"){
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
  }
});
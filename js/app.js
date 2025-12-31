// Select elements
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("nav");
const menu = nav.querySelector("ul");
const menuLinks = menu.querySelectorAll("li a");

// Toggle menu when hamburger button is clicked
if (hamburger && menu && menuLinks.length) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    menu.classList.toggle("show");
  });

  // Close menu when a menu link is clicked
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      menu.classList.remove("show");
    });
  });
}


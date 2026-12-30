document.documentElement.classList.add("js");
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const button = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
  button.textContent = open ? "Close" : "Menu";
}
button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.matches("a")) setMenu(false); });

// Fade in sections and highlight the current menu link
if ("IntersectionObserver" in window) {
  const fade = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fade.unobserve(entry.target);
      }
    });
  });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      menu.querySelectorAll("a").forEach((link) => {
        link.classList.toggle("active", link.hash === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  document.querySelectorAll(".section, .contact").forEach((section) => {
    section.classList.add("reveal");
    fade.observe(section);
    spy.observe(section);
  });
}


// MMDL DIGITAL STUDIO

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
  });
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Theme controls
const themeButtons = document.querySelectorAll("[data-theme-choice]");

function setTheme(theme) {
  const selected = theme === "dark" ? "dark" : "light";

  document.documentElement.dataset.theme = selected;

  themeButtons.forEach(button => {
    const active = button.dataset.themeChoice === selected;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("mmdl-theme", selected);
  } catch (error) {}
}

let initialTheme = "light";

try {
  initialTheme = localStorage.getItem("mmdl-theme") || "light";
} catch (error) {}

setTheme(initialTheme);

themeButtons.forEach(button => {
  button.addEventListener("click", () => {
    setTheme(button.dataset.themeChoice);
  });
});

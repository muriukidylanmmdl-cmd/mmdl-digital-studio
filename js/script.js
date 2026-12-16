
// ======================================
// MMDL DIGITAL STUDIO - MAIN JAVASCRIPT
// ======================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// LIGHT AND DARK THEMES
const themeButtons = document.querySelectorAll("[data-theme-choice]");

function applyTheme(theme) {
  const selectedTheme = theme === "dark" ? "dark" : "light";

  document.documentElement.setAttribute("data-theme", selectedTheme);

  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      "content",
      selectedTheme === "dark" ? "#07152F" : "#F5F7FB"
    );

  themeButtons.forEach((button) => {
    const active = button.dataset.themeChoice === selectedTheme;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("mmdl-theme", selectedTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved.");
  }
}

// LOAD SAVED THEME
let savedTheme = "light";

try {
  savedTheme = localStorage.getItem("mmdl-theme") || "light";
} catch (error) {
  console.warn("Saved theme could not be loaded.");
}

applyTheme(savedTheme);

// THEME BUTTONS
themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeChoice);
  });
});

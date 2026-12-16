document.addEventListener("DOMContentLoaded", function () {

  // Automatically update footer year
  document.querySelectorAll(".year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
      menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
    });
  }

  // Theme selection
  const themeButtons = document.querySelectorAll("[data-theme-choice]");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("mmdl-theme", theme);
    } catch (error) {}

    themeButtons.forEach(function (button) {
      button.classList.toggle(
        "selected",
        button.dataset.themeChoice === theme
      );
    });
  }

  let savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("mmdl-theme") || "light";
  } catch (error) {}

  applyTheme(savedTheme);

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.dataset.themeChoice);
    });
  });

});

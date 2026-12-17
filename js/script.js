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

  // PWA installation prompt
  let installPrompt = null;
  const installButton = document.getElementById("installApp");
  const toast = document.getElementById("appToast");
  function showAppToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2800);
  }
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    installPrompt = event;
    if (installButton) installButton.hidden = false;
  });
  if (installButton) {
    installButton.addEventListener("click", async function () {
      if (!installPrompt) {
        showAppToast("Use your browser menu and choose Add to Home screen.");
        return;
      }
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      installButton.hidden = true;
    });
  }
  window.addEventListener("appinstalled", function () {
    if (installButton) installButton.hidden = true;
    showAppToast("MMDL has been installed.");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js").catch(function () {});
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

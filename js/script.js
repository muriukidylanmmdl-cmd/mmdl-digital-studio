document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      nav.classList.toggle("open");
      menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
    });
  }

  let installPrompt = null;
  const installButton = document.getElementById("installApp");
  const toast = document.getElementById("appToast");
  function showToast(message) {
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
        showToast("Use your browser menu and choose Add to Home screen.");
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
    showToast("MMDL has been installed.");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js").catch(function () {});
    });
  }

  const themeButtons = document.querySelectorAll("[data-theme-choice]");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("mmdl-theme", theme); } catch (error) {}
    themeButtons.forEach(function (button) {
      button.classList.toggle("selected", button.dataset.themeChoice === theme);
    });
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("mmdl-theme") || "light"; } catch (error) {}
  applyTheme(savedTheme);
  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.dataset.themeChoice);
    });
  });

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const tag = document.createElement("script");
      tag.src = src;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.appendChild(tag);
    });
  }
  loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2")
    .then(function () { return loadScript("js/supabase-config.js"); })
    .then(function () { return loadScript("js/account-nav.js"); })
    .catch(function () {});
});

/* =====================================
   MMDL DIGITAL STUDIO
   SHARED WEBSITE JAVASCRIPT
===================================== */

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu after selecting a page
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  // Close menu if the screen becomes desktop-sized
  window.addEventListener("resize", function () {
    if (window.innerWidth > 800) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });
}

// Automatically display the current year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Highlight the current navigation page
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(function (link) {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

// Contact form preparation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const service = document.getElementById("customerService").value;
    const message = document.getElementById("customerMessage").value.trim();
    const feedback = document.getElementById("formMessage");

    if (!name || !email || !service || !message) {
      feedback.textContent = "Please complete all fields.";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    // Replace this address with the official business email
    const businessEmail = "YOUR_EMAIL@example.com";

    if (businessEmail === "YOUR_EMAIL@example.com") {
      feedback.textContent =
        "The contact form is ready. The studio email address must be configured before sending.";
      return;
    }

    const subject = encodeURIComponent("MMDL Digital Studio Project Enquiry");

    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\nService: " + service +
      "\n\nProject details:\n" + message
    );

    window.location.href =
      "mailto:" + businessEmail +
      "?subject=" + subject +
      "&body=" + body;
  });
}

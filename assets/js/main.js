// ============================================================================
// DEX Guard — Website JavaScript
// ============================================================================

(function () {
  "use strict";

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      const isOpen = mobileMenu.classList.contains("open");
      if (isOpen) {
        mobileMenu.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.classList.add("open");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Close mobile menu on escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileMenu && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Highlight active nav link based on current page
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-list a");
  navLinks.forEach(function (link) {
    const linkPath = link.getAttribute("href");
    if (linkPath === currentPath) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Status badge renderer for releases (used on downloads page)
  function renderStatusBadge(element, status) {
    if (!element) return;
    const classes = ["status"];
    switch (status) {
      case "implemented":
        classes.push("status-implemented");
        break;
      case "in-testing":
        classes.push("status-in-testing");
        break;
      case "in-development":
        classes.push("status-in-development");
        break;
      case "planned":
        classes.push("status-planned");
        break;
      case "blocked":
        classes.push("status-blocked");
        break;
      case "pending-signature":
        classes.push("status-pending-signature");
        break;
      default:
        classes.push("status-planned");
    }
    element.className = classes.join(" ");
  }

  // Expose for inline use
  window.DexGuard = { renderStatusBadge: renderStatusBadge };

  // Simple form handler (accessibility only — no backend)
  const forms = document.querySelectorAll("form");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const submitBtn = form.querySelector("button[type=submit], input[type=submit]");
      if (submitBtn) {
        const originalText = submitBtn.value || submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.value = "Submitted";
        submitBtn.textContent = "Submitted";
        setTimeout(function () {
          submitBtn.disabled = false;
          submitBtn.value = originalText;
          submitBtn.textContent = originalText;
          alert("This is a static site — no form data is submitted. Contact security@ds-dex-dev.example for security reports.");
        }, 1000);
      }
    });
  });
})();
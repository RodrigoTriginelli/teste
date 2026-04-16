(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  var navLinks = document.querySelectorAll(".nav-list a");

  function setMenuOpen(open) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 640px)").matches) {
        setMenuOpen(false);
      }
    });
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  var yearEl = document.getElementById("ano");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

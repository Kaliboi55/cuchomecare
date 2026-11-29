/* =====================================================
   CUC Home Care: shared JavaScript for all pages
   ===================================================== */

// Replace with your WhatsApp number: country code + number, digits only (e.g. 2348012345678)
var WHATSAPP_NUMBER = "2348088236207";

function waLink(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + (text ? "?text=" + encodeURIComponent(text) : "");
}

/* ---------- Footer year ---------- */
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* ---------- "Chat on Whatsapp" buttons ---------- */
(function () {
  document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.href = waLink("Hello CUC Home Care, I would like to make an enquiry.");
    a.target = "_blank";
    a.rel = "noopener";
  });
})();

/* ---------- Mobile menu toggle ---------- */
(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (!header || !toggle || !nav) return;

  function setOpen(open) {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setOpen(!header.classList.contains("nav-open"));
  });

  // Close after choosing a link
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  // Close with Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when tapping outside the header
  document.addEventListener("click", function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });

  // Reset when the window grows to desktop size
  window.matchMedia("(min-width: 801px)").addEventListener("change", function (e) {
    if (e.matches) setOpen(false);
  });
})();

/* ---------- Contact form (contact page only) ---------- */
(function () {
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (!form || !status) return;

  // Check fields, then open WhatsApp with the details filled in
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var missing = [];
    ["name", "phone", "branch", "service", "message"].forEach(function (id) {
      var el = form.elements[id];
      var bad = !el.value.trim();
      el.classList.toggle("invalid", bad);
      if (bad) missing.push(el.labels[0].textContent.toLowerCase());
    });

    if (missing.length) {
      status.textContent = "Please fill in: " + missing.join(", ") + ".";
      status.className = "form-status error";
      return;
    }

    var d = new FormData(form);
    var text =
      "Hello CUC Home Care,\n" +
      "Name: " + d.get("name") + "\n" +
      "Phone: " + d.get("phone") + "\n" +
      (d.get("email") ? "Email: " + d.get("email") + "\n" : "") +
      "Branch: " + d.get("branch") + "\n" +
      "Service: " + d.get("service") + "\n" +
      "Message: " + d.get("message");

    status.textContent = "Opening WhatsApp to send your message.";
    status.className = "form-status ok";
    window.open(waLink(text), "_blank", "noopener");
  });
})();
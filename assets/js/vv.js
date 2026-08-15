/* Vision Ventures Enterprise — interaction layer.
   Three jobs: hold the masthead, light each room as it is entered, and turn
   the enquiry form into a pre-written WhatsApp message. No dependencies. */
(function () {
  "use strict";

  var WA_NUMBER = "6792421920"; // +679 242 1920

  /* ── Masthead ─────────────────────────────────────────────────────── */
  var masthead = document.querySelector(".masthead");
  if (masthead) {
    var setStuck = function () {
      masthead.dataset.stuck = window.scrollY > 24 ? "true" : "false";
    };
    setStuck();
    window.addEventListener("scroll", setStuck, { passive: true });
  }

  /* ── Mobile navigation ────────────────────────────────────────────── */
  var toggle = document.querySelector(".navtoggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    var setNav = function (open) {
      nav.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    setNav(false);

    toggle.addEventListener("click", function () {
      setNav(nav.dataset.open !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.dataset.open === "true") {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ── The authored moment: rooms light as you walk into them ───────── */
  var lightable = document.querySelectorAll(".room");
  var risers = document.querySelectorAll(".rise");

  var revealAll = function () {
    lightable.forEach(function (el) { el.dataset.lit = "true"; });
    risers.forEach(function (el) { el.dataset.seen = "true"; });
  };

  /* Safety net: whatever happens with the observer, nothing stays hidden. */
  window.setTimeout(revealAll, 4000);

  if (!("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var lightObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.dataset.lit = "true";
      });
    }, { threshold: 0.22 });
    lightable.forEach(function (el) { lightObserver.observe(el); });

    var riseObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.dataset.seen = "true";
          riseObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    risers.forEach(function (el) { riseObserver.observe(el); });
  }

  /* ── Enquiry form → a pre-written WhatsApp message ────────────────── */
  var form = document.querySelector("[data-wa-form]");
  if (!form) return;

  var setInvalid = function (field, on) {
    if (!field) return;
    field.dataset.invalid = on ? "true" : "false";
    var control = field.querySelector("input, textarea, select");
    if (control) control.setAttribute("aria-invalid", on ? "true" : "false");
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.elements.name;
    var message = form.elements.message;
    var ok = true;

    if (!name.value.trim()) { setInvalid(name.closest(".field"), true); ok = false; }
    else setInvalid(name.closest(".field"), false);

    if (!message.value.trim()) { setInvalid(message.closest(".field"), true); ok = false; }
    else setInvalid(message.closest(".field"), false);

    if (!ok) {
      var firstBad = form.querySelector('.field[data-invalid="true"] input, .field[data-invalid="true"] textarea');
      if (firstBad) firstBad.focus();
      return;
    }

    var lines = ["Hi Vision Ventures — this is " + name.value.trim() + "."];
    var interest = form.elements.interest.value;
    if (interest) lines.push("I'm asking about: " + interest + ".");
    lines.push("", message.value.trim());
    if (form.elements.phone.value.trim()) {
      lines.push("", "You can reach me on " + form.elements.phone.value.trim() + ".");
    }

    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    var opened = window.open(url, "_blank", "noopener");
    if (!opened) window.location.href = url;

    var btn = form.querySelector('button[type="submit"]');
    if (btn) {
      var original = btn.innerHTML;
      btn.innerHTML = "Opening WhatsApp…";
      btn.disabled = true;
      window.setTimeout(function () {
        btn.innerHTML = original;
        btn.disabled = false;
      }, 2600);
    }
  });

  form.addEventListener("input", function (e) {
    var field = e.target.closest(".field");
    if (field && field.dataset.invalid === "true" && e.target.value.trim()) {
      setInvalid(field, false);
    }
  });
})();

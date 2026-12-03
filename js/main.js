/* =========================================================
   Supervet Plus — interakcije: mobilni meni (leva fioka),
   status otvoreno/zatvoreno, kontakt forma, reveal, godina
   ========================================================= */

(function () {
  "use strict";

  /* ----- Mobilni meni (otvara se sa leve strane) ----- */
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");
  var backdrop = document.getElementById("navBackdrop");

  function openMenu() {
    if (!nav) return;
    nav.classList.add("is-open");
    hamburger.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("menu-open");
  }
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("is-open");
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("menu-open");
  }
  if (hamburger && nav) {
    hamburger.addEventListener("click", function () {
      nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  }
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ----- Aktivan link u navigaciji na skrol ----- */
  var sections = ["proizvodi", "distribucija", "robna-marka", "veterinar", "grooming", "kontakt"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  if (sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    // Pri vrhu početne nijedna stavka nije aktivna (nema „Početna“ u meniju)
    var syncTop = function () {
      if (window.scrollY < 260) {
        navLinks.forEach(function (l) { l.classList.remove("is-active"); });
      }
    };
    window.addEventListener("scroll", syncTop, { passive: true });
    syncTop();
  }

  /* ----- Status: Otvoreno / Zatvoreno (vreme u Beogradu) -----
     Radno vreme: Ponedeljak - Petak: 9-19h, Subota: 9-15h. */
  window.renderStatus = function () {
    var nodes = document.querySelectorAll(".status");
    if (!nodes.length) return;
    var lang = window.__lang === "en" ? "en" : "sr";

    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Belgrade", weekday: "short",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    var m = {};
    parts.forEach(function (p) { m[p.type] = p.value; });
    var dowMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var dow = dowMap[m.weekday];
    var cur = (parseInt(m.hour, 10) % 24) * 60 + parseInt(m.minute, 10);

    var OPEN = 9 * 60;
    var close = dow === 6 ? 15 * 60 : 19 * 60;
    var working = dow >= 1 && dow <= 6;
    var isOpen = working && cur >= OPEN && cur < close;

    var text;
    if (isOpen) {
      var h = dow === 6 ? 15 : 19;
      text = lang === "en" ? "Open · until " + (h - 12) + "pm" : "Otvoreno · do " + h + "h";
    } else {
      var rel;
      if (working && cur < OPEN) rel = "today";
      else if (dow === 6 || dow === 0) rel = "monday";
      else rel = "tomorrow";
      var SR = { today: "danas", tomorrow: "sutra", monday: "u ponedeljak" };
      var EN = { today: "today", tomorrow: "tomorrow", monday: "Monday" };
      text = lang === "en"
        ? "Closed · opens " + EN[rel] + " at 9am"
        : "Zatvoreno · otvaramo " + SR[rel] + " u 9h";
    }

    nodes.forEach(function (el) {
      el.classList.toggle("is-open", isOpen);
      var t = el.querySelector(".status__text");
      if (t) t.textContent = text;
    });
  };
  window.renderStatus();
  setInterval(window.renderStatus, 60000);

  /* ----- Kontakt forma: validacija + mailto ----- */
  var form = document.getElementById("contactForm");
  if (form) {
    var okBox = document.getElementById("formSuccess");

    // Ako se do forme stiglo sa dugmeta za saradnju (?tema=dist), unapred izaberi temu
    try {
      var tema = new URLSearchParams(window.location.search).get("tema");
      if (tema) {
        var topicSel = form.querySelector('select[name="topic"]');
        var temaMap = {
          dist: "Distribucija", distribucija: "Distribucija",
          brand: "Robna marka", robna: "Robna marka", "robna-marka": "Robna marka",
          proizvodi: "Proizvodi", veterinar: "Veterinar", grooming: "Grooming"
        };
        var temaVal = temaMap[tema.toLowerCase()] || tema;
        if (topicSel) {
          Array.prototype.forEach.call(topicSel.options, function (o) {
            if (o.value === temaVal) topicSel.value = temaVal;
          });
        }
      }
    } catch (e) {}
    function tt(k) { return (typeof window.t === "function") ? window.t(k) : k; }
    function setErr(name, msg) {
      var e = form.querySelector('[data-err="' + name + '"]');
      if (e) e.textContent = msg || "";
      var field = form.querySelector('[name="' + name + '"]');
      if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").toString().trim();
      var phone = (fd.get("phone") || "").toString().trim();
      var email = (fd.get("email") || "").toString().trim();
      var topic = (fd.get("topic") || "").toString().trim();
      var message = (fd.get("message") || "").toString().trim();

      var ok = true;
      if (!name) { setErr("name", tt("err_name")); ok = false; } else setErr("name", "");
      if (!phone) { setErr("phone", tt("err_phone")); ok = false; } else setErr("phone", "");
      if (!ok) return;

      // Za sada: otvara mejl ka office@supervetplus.rs sa popunjenim podacima.
      // TODO: ovde kasnije povezati servis za slanje (Formspree ili slično) preko fetch().
      var subject = "Upit sa sajta" + (topic ? ": " + topic : "");
      var bodyLines = [
        "Ime: " + name,
        "Telefon: " + phone,
        email ? "Email: " + email : "",
        topic ? "Tema: " + topic : "",
        "",
        message
      ].filter(Boolean);
      var href = "mailto:office@supervetplus.rs"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(bodyLines.join("\n"));
      window.location.href = href;

      if (okBox) { okBox.textContent = tt("f_success"); okBox.hidden = false; }
      form.reset();
    });
  }

  /* ----- Reveal on scroll ----- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealObserver = null;
  if (!prefersReduced && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  function observeReveals() {
    var items = document.querySelectorAll(".reveal:not(.is-visible), .reveal-pop:not(.is-visible)");
    if (!revealObserver) { items.forEach(function (i) { i.classList.add("is-visible"); }); return; }
    var vh = window.innerHeight || 800;
    items.forEach(function (i) {
      var r = i.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) i.classList.add("is-visible");
      else revealObserver.observe(i);
    });
  }
  function tagReveals() {
    document.querySelectorAll(".section, .hero-card, .stat, .trust__item, .pcard, .svc-card, .dsec__card, .perk, .b2b__card, .svc-tile")
      .forEach(function (el) { el.classList.add("reveal"); });
    document.querySelectorAll(".trust__icon, .hero-card__icon, .perk__ic, .svc__ic, .dsec__card .ticks")
      .forEach(function (el) { el.classList.add("reveal-pop"); });
  }
  tagReveals();
  observeReveals();
  window.observeReveals = function () { tagReveals(); observeReveals(); };

  var heroCopy = document.querySelector(".hero__copy");
  if (heroCopy) {
    if (prefersReduced) heroCopy.classList.add("hero-in");
    else requestAnimationFrame(function () { heroCopy.classList.add("hero-in"); });
  }

  /* ----- Godina u footeru ----- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* =========================================================
   Supervet Plus — stranica Usluge (tabovi, kartice, detalj)
   Hash: #veterinar, #grooming, #veterinar-preventiva ...
   ========================================================= */
(function () {
  "use strict";

  var IMG = "assets/images/usluge/";
  var ICON = {
    shield: '<path d="M12 3l7 2.5V11c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V5.5z"/><path d="M9.3 11.6l1.9 1.9 3.5-3.7"/>',
    steth: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M4.5 3h3M12.5 3h3"/><path d="M10 12v1.5a4.5 4.5 0 0 0 9 0V15"/><circle cx="19" cy="13" r="2"/>',
    pill: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.2v7.6M8.2 12h7.6"/>',
    home: '<path d="M4 11l8-6 8 6"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
    scissors: '<circle cx="6.5" cy="6.5" r="2.6"/><circle cx="6.5" cy="17.5" r="2.6"/><path d="M8.7 8.3L20 18M8.7 15.7L20 6"/>',
    drop: '<path d="M12 3.5s6 6.2 6 10.3a6 6 0 0 1-12 0C6 9.7 12 3.5 12 3.5z"/><path d="M9.5 14.5a2.7 2.7 0 0 0 2.5 2"/>',
    ear: '<path d="M8 9a4 4 0 0 1 8 0c0 2.5-2 3-2 5.2 0 1.6-1.2 2.8-2.7 2.8"/><path d="M10.5 9.2a1.5 1.5 0 0 1 3 0"/><path d="M5 20l2-2"/>',
    leaf: '<path d="M5 19c0-7 5-12 14-13 0 9-5 14-12 14-1 0-2 0-2-1z"/><path d="M9 15c2-2 4-3 7-4"/>'
  };

  var DATA = {
    veterinar: [
      { id: "preventiva", icon: "shield", img: "usluga-preventiva.webp",
        sr: { name: "Preventiva i zaštita", short: "Vakcinacija, čipovanje, pasoš i zaštita od parazita.",
          intro: "Redovna prevencija je najlakši način da Vaš ljubimac ostane zdrav. Vakcine, čip i zaštita od parazita sprečavaju probleme pre nego što nastanu.",
          items: ["Vakcinacija pasa i mačaka", "Čipovanje ljubimaca", "Izdavanje pasoša za ljubimce", "Zaštita od buva, krpelja i crevnih parazita", "Savet o ishrani i svakodnevnoj nezi"] },
        en: { name: "Prevention and protection", short: "Vaccination, microchipping, passport and parasite protection.",
          intro: "Regular prevention is the easiest way to keep your pet healthy. Vaccines, a microchip and parasite protection stop problems before they start.",
          items: ["Vaccination for dogs and cats", "Microchipping", "Pet passports", "Protection from fleas, ticks and intestinal parasites", "Advice on food and everyday care"] } },
      { id: "dijagnostika", icon: "steth", img: "usluga-dijagnostika.webp",
        sr: { name: "Pregledi i dijagnostika", short: "Prvi pregled besplatan za nove ljubimce, opšti pregledi i kontrole.",
          intro: "Na pregledu procenjujemo opšte stanje Vašeg ljubimca i dogovaramo dalje korake. Za nove ljubimce prvi pregled ne naplaćujemo.",
          items: ["Prvi pregled, besplatan za nove ljubimce", "Opšti pregled i provera zdravlja", "Razgovor o simptomima i navikama ljubimca", "Savet o daljim koracima"] },
        en: { name: "Check-ups and diagnostics", short: "Free first visit for new pets, general check-ups and follow-ups.",
          intro: "At the check-up we assess your pet's general condition and agree on next steps. We don't charge for the first visit of a new pet.",
          items: ["First visit, free for new pets", "General check-up and health review", "A talk about your pet's symptoms and habits", "Advice on next steps"] } },
      { id: "lecenje", icon: "pill", img: "usluga-lecenje.webp",
        sr: { name: "Lečenje i terapija", short: "Terapija i kontrole kada je ljubimac bolestan.",
          intro: "Kada ljubimac oboli, odredimo terapiju prema nalazu i pratimo kako napreduje, a Vama objasnimo šta da radite kod kuće.",
          items: ["Određivanje terapije prema nalazu", "Uputstvo za davanje terapije kod kuće", "Kontrole tokom oporavka", "Savet o ishrani tokom lečenja"] },
        en: { name: "Treatment and therapy", short: "Therapy and follow-up visits when your pet is unwell.",
          intro: "When your pet falls ill, we choose the therapy based on the findings and follow their progress, and we explain what to do at home.",
          items: ["Therapy chosen from the findings", "Instructions for giving medication at home", "Follow-up visits during recovery", "Advice on food during treatment"] } },
      { id: "ostalo", icon: "home", img: "usluga-ostalo.webp",
        sr: { name: "Kućne posete i saveti", short: "Veterinar dolazi na Vašu adresu u Šapcu.",
          intro: "Kad ljubimac ne može da dođe u ambulantu, veterinar dolazi kod Vas. Tu smo i za savete o ishrani, nezi i izboru proizvoda.",
          items: ["Kućne posete na teritoriji Šapca", "Savet o ishrani i nezi", "Preporuka proizvoda iz naše linije", "Pitanja i dogovor oko termina telefonom"] },
        en: { name: "House calls and advice", short: "The vet comes to your address in Šabac.",
          intro: "When your pet can't come to the clinic, the vet comes to you. We are also here for advice on food, care and choosing products.",
          items: ["House calls in the Šabac area", "Advice on food and care", "Recommendations from our product line", "Questions and booking by phone"] } }
    ],
    grooming: [
      { id: "sisanje", icon: "scissors", img: "groom-sisanje.webp",
        sr: { name: "Šišanje i trimovanje", short: "Frizura po standardu rase ili po Vašoj želji.",
          intro: "Šišamo pse i mačke strpljivo i bez žurbe, da se ljubimac oseća mirno. Frizuru biramo po standardu rase ili po Vašoj želji.",
          items: ["Higijensko šišanje pasa i mačaka", "Šišanje po standardu rase", "Trimovanje", "Četkanje i raščešljavanje"] },
        en: { name: "Trimming and clipping", short: "A cut to breed standard or however you like it.",
          intro: "We groom dogs and cats patiently and without rushing, so your pet stays calm. The cut follows the breed standard or your wishes.",
          items: ["Hygienic trimming for dogs and cats", "Breed-standard cuts", "Hand and machine trimming", "Brushing and detangling"] } },
      { id: "kupanje", icon: "drop", img: "groom-kupanje.webp",
        sr: { name: "Kupanje i sušenje", short: "Blagi šamponi prilagođeni koži i dlaci.",
          intro: "Biramo šampon prema tipu kože i dlake, pa ljubimac ostaje čist i prijatno miriše. Koristimo i naše Supervet Plus šampone.",
          items: ["Kupanje šamponom prema tipu dlake", "Sušenje", "Furminacija", "Parfem i završna nega"] },
        en: { name: "Bathing and drying", short: "Gentle shampoos matched to skin and coat.",
          intro: "We pick the shampoo by skin and coat type, so your pet stays clean and fresh. We also use our own Supervet Plus shampoos.",
          items: ["Bath with a shampoo for the coat type", "Drying", "De-shedding", "Cologne and finishing care"] } },
      { id: "usi-nokti", icon: "ear", img: "groom-usi-nokti.webp",
        sr: { name: "Nega ušiju i noktiju", short: "Čišćenje ušiju i skraćivanje noktiju.",
          intro: "Redovna nega ušiju i noktiju pomaže da se izbegnu upale i neprijatnosti. Radimo pažljivo i brzo.",
          items: ["Čišćenje ušiju", "Skraćivanje noktiju", "Nega jastučića šapa", "Higijena oko očiju"] },
        en: { name: "Ear and nail care", short: "Ear cleaning and nail trimming.",
          intro: "Regular ear and nail care helps avoid infections and discomfort. We work gently and quickly.",
          items: ["Ear cleaning", "Nail trimming", "Paw pad care", "Hygiene around the eyes"] } },
      { id: "koza-dlaka", icon: "leaf", img: "groom-koza-dlaka.webp",
        sr: { name: "Nega kože i dlake", short: "Tretmani za osetljivu kožu i sjajniju dlaku.",
          intro: "Za ljubimce sa osetljivom kožom biramo blage preparate koji ne nadražuju, a dlaka ostaje mekana i sjajna.",
          items: ["Tretmani za osetljivu kožu", "Nega za sjajniju dlaku", "Pomoć kod ljubimaca sklonih alergijama", "Savet o kućnoj nezi i proizvodima"] },
        en: { name: "Skin and coat care", short: "Treatments for sensitive skin and a shinier coat.",
          intro: "For pets with sensitive skin we choose gentle products that don't irritate, and the coat stays soft and shiny.",
          items: ["Treatments for sensitive skin", "Care for a shinier coat", "Help for pets prone to allergies", "Advice on home care and products"] } }
    ]
  };

  var L = {
    sr: { more: "Detaljnije", incl: "Šta obuhvata", others: "Ostale usluge", back: "Nazad", book: "Zakažite", ask: "Pošaljite upit", tabs: { veterinar: "Veterinar", grooming: "Grooming" } },
    en: { more: "Details", incl: "What's included", others: "Other services", back: "Back", book: "Book", ask: "Send a message", tabs: { veterinar: "Veterinary", grooming: "Grooming" } }
  };
  var TOPIC = { veterinar: "veterinar", grooming: "grooming" };
  var PHONE_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z" fill="currentColor"/></svg>';
  var CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var BACK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

  function lang() { return window.__lang === "en" ? "en" : "sr"; }
  function ic(name) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + "</svg>"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  var cards = document.getElementById("svcCards");
  var detail = document.getElementById("svcDetail");
  if (!cards || !detail) return;

  var state = { tab: "veterinar", id: null };

  function parseHash() {
    var h = (location.hash || "").replace("#", "");
    var parts = h.split("-");
    var tab = parts[0] === "grooming" ? "grooming" : "veterinar";
    var id = null;
    if (h.indexOf(tab + "-") === 0) {
      var want = h.slice(tab.length + 1);
      DATA[tab].forEach(function (s) { if (s.id === want) id = s.id; });
    }
    return { tab: tab, id: id };
  }

  function go(tab, id) {
    var h = "#" + tab + (id ? "-" + id : "");
    if (location.hash === h) { render(true); return; }
    location.hash = h;
  }

  function cardHtml(tab, s, l) {
    var d = s[lang()];
    return '<article class="svc-card">' +
      '<a class="svc-card__media" href="#' + tab + "-" + s.id + '" tabindex="-1" aria-hidden="true"><img src="' + IMG + s.img + '" alt="' + esc(d.name) + '" width="900" height="675" loading="lazy" decoding="async" /></a>' +
      '<div class="svc-card__body">' +
      '<span class="svc__ic">' + ic(s.icon) + "</span>" +
      '<h3 class="svc__name">' + esc(d.name) + "</h3>" +
      '<p class="svc__desc">' + esc(d.short) + "</p>" +
      '<a class="svc-card__more" href="#' + tab + "-" + s.id + '">' + l.more + " " + ARROW + "</a>" +
      "</div></article>";
  }

  function render(noScroll) {
    var p = parseHash();
    state = p;
    var l = L[lang()];
    document.querySelectorAll(".svc-tab").forEach(function (b) {
      var on = b.getAttribute("data-tab") === p.tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var list = DATA[p.tab];
    if (!p.id) {
      detail.hidden = true; detail.innerHTML = "";
      cards.hidden = false;
      cards.innerHTML = list.map(function (s) { return cardHtml(p.tab, s, l); }).join("");
      return;
    }
    var s = list.filter(function (x) { return x.id === p.id; })[0];
    var d = s[lang()];
    var others = list.filter(function (x) { return x.id !== p.id; });
    cards.hidden = true;
    detail.hidden = false;
    detail.innerHTML =
      '<a class="svc-back" href="#' + p.tab + '">' + BACK + " " + l.back + "</a>" +
      '<div class="svc-detail__grid">' +
      '<div class="svc-detail__media"><img src="' + IMG + s.img + '" alt="' + esc(d.name) + '" width="900" height="675" decoding="async" /></div>' +
      '<div class="svc-detail__text">' +
      '<span class="svc__ic">' + ic(s.icon) + "</span>" +
      '<h2 class="svc-detail__title">' + esc(d.name) + "</h2>" +
      '<p class="svc-detail__intro">' + esc(d.intro) + "</p>" +
      '<h3 class="svc-detail__sub">' + l.incl + "</h3>" +
      '<ul class="svc-detail__list">' + d.items.map(function (i) { return "<li>" + CHECK + "<span>" + esc(i) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="svc-cta">' +
      '<a class="btn btn--primary btn--pill" href="tel:+381640362230">' + PHONE_SVG + "<span>" + l.book + "</span></a>" +
      '<a class="btn btn--light btn--pill" href="index.html?tema=' + TOPIC[p.tab] + '#kontakt">' + l.ask + "</a>" +
      "</div></div></div>" +
      '<h3 class="svc-others__title">' + l.others + "</h3>" +
      '<div class="svc-others">' + others.map(function (o) {
        var od = o[lang()];
        return '<a class="svc-other" href="#' + p.tab + "-" + o.id + '"><span class="svc__ic">' + ic(o.icon) + '</span><span class="svc-other__t">' + esc(od.name) + "</span>" + ARROW + "</a>";
      }).join("") + "</div>";
    if (!noScroll) {
      var top = document.getElementById("svcPanel").getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo(0, Math.max(0, top));
    }
  }

  document.querySelectorAll(".svc-tab").forEach(function (b) {
    b.addEventListener("click", function () { go(b.getAttribute("data-tab"), null); });
  });
  window.addEventListener("hashchange", function () { render(false); });
  window.renderServicesForLang = function () { render(true); };

  // prvo iscrtavanje, bez skrola
  render(true);
})();

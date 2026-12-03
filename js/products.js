/* =========================================================
   Supervet Plus — proizvodi (robna marka Supervet Plus)
   Jedan izvor podataka za dve stranice:
   - početna (index.html): prikazuje top 5 u #top5Grid
   - Svi proizvodi (proizvodi.html): svih 25 + filteri u #allGrid
   Nazivi proizvoda su isti na oba jezika; opisi i kategorije se
   prevode preko window.__lang i window.I18N.
   Cene NISU izmišljane. Kada dobijemo cenovnik, dodati polje price.
   ========================================================= */

var PHONE = "+381640362230";
var IMG = "assets/images/proizvodi/";

/* Kategorije (interni ključ = SR naziv) i njihov i18n ključ */
var CATS = [
  { key: "Sve",                i18n: "cat_sve" },
  { key: "Nega i lepota",      i18n: "cat_nega" },
  { key: "Prirodna zaštita",   i18n: "cat_zastita" },
  { key: "Higijena doma",      i18n: "cat_higijena" },
  { key: "Poslastice",         i18n: "cat_poslastice" },
  { key: "Grooming za salone", i18n: "cat_grooming5" }
];

function catLabel(key) {
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].key === key) {
      return (typeof window.t === "function") ? window.t(CATS[i].i18n) : key;
    }
  }
  return key;
}

/* Bedževi (oznake) */
var BADGE_I18N = {
  ph:      "badge_ph",
  noparab: "badge_noparab",
  noalc:   "badge_noalc",
  barrier: "badge_barrier",
  pack5l:  "badge_pack5l",
  smoked:  "badge_smoked"
};
function badgeLabel(key) {
  var k = BADGE_I18N[key];
  return (k && typeof window.t === "function") ? window.t(k) : key;
}

/* PRAVI proizvodi (slike: assets/images/proizvodi/<slug>.webp) */
var PRODUCTS = [
  /* --- Nega i lepota --- */
  { slug: "basic-shampoo", name: "Basic Shampoo", cat: "Nega i lepota",
    desc: { sr: "Formulisan je za sve tipove dlake. Čini dlaku čistom i mekanom na dodir. pH neutralan, bez parabena. Pakovanje 200 ml.", en: "Formulated for all coat types. It leaves the coat clean and soft to the touch. pH-neutral and paraben-free. 200 ml pack." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "sensitive-shampoo", name: "Sensitive Shampoo", cat: "Nega i lepota", top5: true,
    desc: { sr: "Formulisan je za pse sa osetljivom kožom. Ne izaziva svrab, blaga formula koja ne šteti koži. pH neutralan, bez parabena. Pakovanje 200 ml.", en: "Formulated for dogs with sensitive skin. It does not cause itching, a gentle formula that is kind to the skin. pH-neutral and paraben-free. 200 ml pack." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "white-shampoo", name: "White Shampoo", cat: "Nega i lepota",
    desc: { sr: "Formulisan je za pse sa belom dlakom. Vraća dlaci sjaj i belinu, eliminiše žute mrlje. pH neutralan, bez parabena. Pakovanje 200 ml.", en: "Formulated for dogs with a white coat. It restores shine and whiteness and helps fade yellow stains. pH-neutral and paraben-free. 200 ml pack." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "puppy-shampoo", name: "Puppy Shampoo", cat: "Nega i lepota",
    desc: { sr: "Formulisan je za štence. Blaga formula koja poštuje nežnu kožu štenaca, nežnog mirisa. pH neutralan, bez parabena. Pakovanje 200 ml.", en: "Formulated for puppies. A gentle formula that respects a puppy's delicate skin, with a mild scent. pH-neutral and paraben-free. 200 ml pack." },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "pet-cologne", name: "Pet Cologne", cat: "Nega i lepota",
    desc: { sr: "Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca, sa hidratantnom kremom i aloe verom. Čuva higijenu ljubimca između kupanja, ne isušuje kožu, bez alkohola. Pakovanje 100 ml.", en: "A gentle scented spray for freshening your pet's coat and skin, with a moisturising cream and aloe vera. It helps keep your pet fresh between baths, does not dry the skin, and is alcohol-free. 100 ml pack." },
    badges: ["noalc", "noparab"] },
  { slug: "paw-protector", name: "Paw Protector", cat: "Nega i lepota", top5: true,
    desc: { sr: "Formulisan je da štiti šape od snega, soli i vrućeg trotoara. Sa aloe verom i uljem jojobe, održava kožu i šape hidratantnim i mekanim. Ne sadrži alkohol. Pakovanje 100 ml.", en: "Formulated to protect paws from snow, salt and hot pavement. With aloe vera and jojoba oil, it keeps the skin and paws moisturised and soft. Alcohol-free. 100 ml pack." },
    badges: ["noparab"] },
  { slug: "dental-fresh", name: "Dental Fresh", cat: "Nega i lepota", top5: true,
    desc: { sr: "Sprej za svež dah ljubimaca. Umiruje desni i pomaže u održavanju oralne higijene, sa ekstraktom kamilice i nane. Ne sadrži alkohol, nije medicinski proizvod. Pakovanje 100 ml.", en: "A spray for fresher pet breath. It soothes the gums and helps with oral hygiene, with chamomile and mint extract. Alcohol-free, not a medical product. 100 ml pack." },
    badges: ["noalc"] },
  { slug: "vlazne-maramice", name: "Vlažne maramice", nameEn: "Wet Wipes", cat: "Nega i lepota",
    desc: { sr: "VAF! vlažne maramice, smišljene za detaljno čišćenje dlake, šapa i ostalih delova tela ljubimca. Neutralizator mirisa, nežan losion bez alkohola. Pakovanje 50 kom.", en: "VAF! wet wipes, made for thorough cleaning of the coat, paws and other parts of your pet's body. An odour neutraliser, with a gentle alcohol-free lotion. Pack of 50." },
    badges: ["noalc", "noparab"] },

  /* --- Prirodna zaštita --- */
  { slug: "super-trio-protector", name: "Super-Trio Protector", cat: "Prirodna zaštita", top5: true, protective: true,
    desc: { sr: "Sprej za prirodnu zaštitu pasa od buva, krpelja i komaraca. Svojim mirisima štiti psa tokom boravka napolju. Može se koristiti i nekoliko puta dnevno, sadrži aloe veru koja čuva kožu i dlaku. Pakovanje 100 ml.", en: "A spray for natural protection of dogs from fleas, ticks and mosquitoes. Its scents help protect the dog while outdoors. It can be used several times a day, and contains aloe vera that cares for the skin and coat. 100 ml pack." },
    badges: ["barrier"] },
  { slug: "super-protector-pas", name: "Super Protector za pse", nameEn: "Super Protector for dogs", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Prirodna zaštita na bazi ulja za pse od 2-10 kg, 10-20 kg i 20+ kg, protiv buva i krpelja. Nim ulje i ulje lavande sprečavaju boravak buva i krpelja. Ne ubija ih, stvara efekat barijere.", en: "Oil-based natural protection for dogs of 2-10 kg, 10-20 kg and 20+ kg, against fleas and ticks. Neem oil and lavender oil help keep fleas and ticks away. It does not kill them, it creates a barrier effect." },
    badges: ["barrier"] },
  { slug: "super-protector-macka", name: "Super Protector za mačke", nameEn: "Super Protector for cats", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Prirodna zaštita na bazi ulja za mačke do 7 kg, protiv buva i krpelja. Neem ulje i ulje lavande sprečavaju boravak buva i krpelja. Ne ubija ih, stvara efekat barijere. Spot on 5x3 ml.", en: "Oil-based natural protection for cats up to 7 kg, against fleas and ticks. Neem oil and lavender oil help keep fleas and ticks away. It does not kill them, it creates a barrier effect. Spot-on 5x3 ml." },
    badges: ["barrier"] },
  { slug: "calming-spray", name: "Calming Spray", cat: "Prirodna zaštita", top5: true,
    desc: { sr: "Formulisan je kao dodatni proizvod za podršku, a ne medicinski tretman. Stvara umirujuću sredinu u stresnim situacijama, kao što su grmljavina, pirotehnika ili vožnja. Nežnog mirisa, sa ekstraktom kamilice i mirisom lavande. Pakovanje 100 ml.", en: "Formulated as an extra support product, not a medical treatment. It helps create a calmer setting in stressful moments, such as thunder, fireworks or a car ride. A mild scent, with chamomile extract and lavender. 100 ml pack." },
    badges: ["noalc"] },
  { slug: "super-chew-stop", name: "Super Chew Stop", cat: "Prirodna zaštita",
    desc: { sr: "Štiti područje i odbija pse od mesta koja vole da grizu, čuva stvari i nameštaj. Potpuno prirodan, bez kiselina i aroma koje mogu štetno da utiču na životinju. Ne ostavlja fleke. Pakovanje 500 ml.", en: "It protects the area and keeps dogs away from spots they like to chew, so furniture and belongings stay safe. Completely natural, with no acids or scents that could harm an animal. It does not leave stains. 500 ml pack." },
    badges: [] },
  { slug: "trening-kapi", name: "Trening kapi", nameEn: "Training Drops", cat: "Prirodna zaštita",
    desc: { sr: "Formulisano za pse i mačke kako bi naučili da vrše nuždu na mestu na kojem želite. Pakovanje 30 ml.", en: "Formulated for dogs and cats, to help them learn to toilet in the place you want. 30 ml pack." },
    badges: [] },

  /* --- Higijena doma --- */
  { slug: "universal-floor", name: "Universal Floor Cleaner", cat: "Higijena doma",
    desc: { sr: "Univerzalno sredstvo za čišćenje podova. Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja. Pakovanje 1000 ml.", en: "A universal floor cleaner. Antibacterial action, dries quickly and leaves no traces. 1000 ml pack." },
    badges: [] },
  { slug: "insect-floor", name: "Insect Stop Floor Cleaner", cat: "Higijena doma",
    desc: { sr: "Sredstvo za čišćenje podova. Svojim intenzivnim mirisom stvara neprijatnu sredinu za boravak insekata. Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja.", en: "A floor cleaner. Its strong scent makes the area unpleasant for insects to stay in. Antibacterial action, dries quickly and leaves no traces." },
    badges: ["barrier"] },
  { slug: "super-urine-stain-and-odor-eliminator", name: "Super Urine Stain and Odor Eliminator", cat: "Higijena doma",
    desc: { sr: "Uklanja mrlje i neutrališe miris mokraće. Preparat je potpuno bezbedan, bez kiselina i aroma koje mogu štetno da utiču na životinju. Ne ostavlja fleke. Pakovanje 500 ml.", en: "It removes stains and neutralises the smell of urine. The product is completely safe, with no acids or scents that could harm an animal. It does not leave stains. 500 ml pack." },
    badges: [] },

  /* --- Poslastice (prirodne dimljene) --- */
  { slug: "dimljena-svinjska-kost", name: "Dimljena svinjska kost", nameEn: "Smoked Pork Bone", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka, bez veštačkih aditiva, boja i konzervansa. Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca, kao nagrada tokom treninga ili kao svakodnevna poslastica. Pakovanje 1 kom.", en: "Naturally smoked treats made from carefully chosen, dried ingredients, with no artificial additives, colours or preservatives. Tasty, easy to digest and suited to your pet's needs, as a training reward or an everyday treat. Pack of 1." },
    badges: ["smoked"] },
  { slug: "dimljene-pilece-nogice", name: "Dimljene pileće nogice", nameEn: "Smoked Chicken Feet", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka, bez veštačkih aditiva, boja i konzervansa. Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca, kao nagrada tokom treninga ili kao svakodnevna poslastica. Pakovanje 50 kom.", en: "Naturally smoked treats made from carefully chosen, dried ingredients, with no artificial additives, colours or preservatives. Tasty, easy to digest and suited to your pet's needs, as a training reward or an everyday treat. Pack of 50." },
    badges: ["smoked"] },
  { slug: "dimljene-svinjske-usi", name: "Dimljene svinjske uši", nameEn: "Smoked Pork Ears", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka, bez veštačkih aditiva, boja i konzervansa. Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca, kao nagrada tokom treninga ili kao svakodnevna poslastica. Pakovanje 1 kom.", en: "Naturally smoked treats made from carefully chosen, dried ingredients, with no artificial additives, colours or preservatives. Tasty, easy to digest and suited to your pet's needs, as a training reward or an everyday treat. Pack of 1." },
    badges: ["smoked"] },
  { slug: "dimljeni-svinjski-papci", name: "Dimljeni svinjski papci", nameEn: "Smoked Pork Trotters", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka, bez veštačkih aditiva, boja i konzervansa. Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca, kao nagrada tokom treninga ili kao svakodnevna poslastica. Pakovanje 1 kom.", en: "Naturally smoked treats made from carefully chosen, dried ingredients, with no artificial additives, colours or preservatives. Tasty, easy to digest and suited to your pet's needs, as a training reward or an everyday treat. Pack of 1." },
    badges: ["smoked"] },

  /* --- Grooming za salone (profesionalna pakovanja 5L) --- */
  { slug: "grooming-basic", name: "Grooming Basic 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šampon visoke koncentracije, namenjen salonima i zahtevnoj nezi kućnih ljubimaca. Pakovanje od 5L razblažuje se u odnosu 4:1. Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa. Pakovanje 5000 ml.", en: "A professional, highly concentrated shampoo for salons and demanding coat care. The 5L pack is diluted 4:1. It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented. 5000 ml pack." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-sensitive", name: "Grooming Sensitive 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šampon visoke koncentracije, namenjen salonima i zahtevnoj nezi kućnih ljubimaca. Pakovanje od 5L razblažuje se u odnosu 4:1. Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa. Pakovanje 5000 ml.", en: "A professional, highly concentrated shampoo for salons and demanding coat care. The 5L pack is diluted 4:1. It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented. 5000 ml pack." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-white", name: "Grooming White 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šampon visoke koncentracije, namenjen salonima i zahtevnoj nezi kućnih ljubimaca. Pakovanje od 5L razblažuje se u odnosu 4:1. Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa. Pakovanje 5000 ml.", en: "A professional, highly concentrated shampoo for salons and demanding coat care. The 5L pack is diluted 4:1. It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented. 5000 ml pack." },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-fleas-ticks-away", name: "Grooming Fleas and Ticks Away 5L", cat: "Grooming za salone", protective: true,
    desc: { sr: "Profesionalni šampon visoke koncentracije, namenjen salonima i zahtevnoj nezi kućnih ljubimaca. Pakovanje od 5L razblažuje se u odnosu 4:1. Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa. Pakovanje 5000 ml.", en: "A professional, highly concentrated shampoo for salons and demanding coat care. The 5L pack is diluted 4:1. It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented. 5000 ml pack." },
    badges: ["pack5l", "barrier"] }
];

function productName(p) {
  return (window.__lang === "en" && p.nameEn) ? p.nameEn : p.name;
}
function productDesc(p) {
  if (p.desc && typeof p.desc === "object") return p.desc[window.__lang] || p.desc.sr;
  return p.desc || "";
}
function productImg(p) { return IMG + p.slug + ".webp"; }

function badgesHtml(p) {
  if (!p.badges || !p.badges.length) return "";
  var items = p.badges.map(function (b) {
    return '<span class="pcard__badge">' + badgeLabel(b) + "</span>";
  }).join("");
  return '<div class="pcard__badges">' + items + "</div>";
}

/* =========================================================
   POČETNA — top 5 (slika, naziv, jedna rečenica, Detaljnije)
   ========================================================= */
function renderTop5() {
  var grid = document.getElementById("top5Grid");
  if (!grid) return;
  var detail = (typeof window.t === "function") ? window.t("product_detail") : "Detaljnije";
  var list = PRODUCTS.filter(function (p) { return p.top5; });
  grid.innerHTML = list.map(function (p) {
    var href = "proizvodi.html#" + p.slug;
    return '' +
      '<article class="pcard pcard--top">' +
        '<a class="pcard__media" href="' + href + '">' +
          '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
        '</a>' +
        '<div class="pcard__body">' +
          '<h3 class="pcard__name">' + productName(p) + '</h3>' +
          '<p class="pcard__desc">' + productDesc(p) + '</p>' +
          '<a class="pcard__more" href="' + href + '">' + detail +
            ' <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</a>' +
        '</div>' +
      '</article>';
  }).join("");
  if (typeof window.observeReveals === "function") window.observeReveals();
}

/* =========================================================
   SVI PROIZVODI — grid + filteri + bedževi + „Pitajte za proizvod”
   ========================================================= */
var currentFilter = "Sve";

function productCardFull(p) {
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pitajte za proizvod";
  var note = p.protective
    ? '<p class="pcard__note">' + ((typeof window.t === "function") ? window.t("product_note") : "") + "</p>"
    : "";
  return '' +
    '<article class="pcard" id="' + p.slug + '" data-cat="' + p.cat + '">' +
      '<div class="pcard__media">' +
        badgesHtml(p) +
        '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
      '</div>' +
      '<div class="pcard__body">' +
        '<span class="pcard__cat">' + catLabel(p.cat) + '</span>' +
        '<h3 class="pcard__name">' + productName(p) + '</h3>' +
        '<p class="pcard__desc">' + productDesc(p) + '</p>' +
        note +
        '<a class="btn btn--ask" href="tel:' + PHONE + '">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z" fill="currentColor"/></svg>' +
          '<span>' + ask + "</span>" +
        "</a>" +
      "</div>" +
    "</article>";
}

function renderAll(filter) {
  var grid = document.getElementById("allGrid");
  if (!grid) return;
  filter = filter || currentFilter;
  var list = (filter === "Sve") ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === filter; });
  grid.innerHTML = list.map(productCardFull).join("");
  if (typeof window.observeReveals === "function") window.observeReveals();
}

function renderFilters() {
  var wrap = document.getElementById("allFilters");
  if (!wrap) return;
  wrap.innerHTML = CATS.map(function (c) {
    var on = c.key === currentFilter;
    return '<button class="chip' + (on ? " is-active" : "") + '" type="button" data-filter="' +
      c.key + '" aria-pressed="' + on + '">' + catLabel(c.key) + "</button>";
  }).join("");
}

function setFilter(key) {
  currentFilter = key;
  document.querySelectorAll("#allFilters .chip").forEach(function (chip) {
    var on = chip.getAttribute("data-filter") === key;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-pressed", on);
  });
  renderAll(key);
}

/* i18n poziva ovo pri promeni jezika */
window.renderProductsForLang = function () {
  renderTop5();
  renderFilters();
  renderAll(currentFilter);
};

document.addEventListener("DOMContentLoaded", function () {
  renderTop5();
  renderFilters();
  renderAll("Sve");

  var filters = document.getElementById("allFilters");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (chip) setFilter(chip.getAttribute("data-filter"));
    });
  }

  // ako je stranica otvorena sa #slug, skroluj do proizvoda
  if (document.getElementById("allGrid") && location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
  }
});

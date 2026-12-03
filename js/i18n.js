/* =========================================================
   Supervet Plus — dvojezičnost (SR / EN)
   Klik na SR|EN menja jezik bez reload-a, menja <html lang>,
   pamti izbor u localStorage. Nazivi proizvoda su u products.js.
   ========================================================= */

window.I18N = {
  sr: {
    skip: "Preskoči na proizvode",
    menu: "Meni",

    /* Navigacija */
    nav_home: "Početna",
    nav_products: "Proizvodi",
    nav_vet: "Veterinar",
    nav_grooming: "Grooming",
    nav_services: "Usluge",
    nav_contact: "Kontakt",
    nav_dist: "Distribucija",
    nav_brand: "Robna marka",
    call_btn: "Pozovite",
    call_aria: "Pozovite",

    /* Kategorije proizvoda */
    cat_sve: "Sve",
    cat_nega: "Nega i lepota",
    cat_edukacija: "Edukacija i trening",
    cat_balans: "Balans i zaštita",
    cat_aroma: "Aroma i svežina",
    cat_zastita: "Prirodna zaštita",
    cat_higijena: "Higijena i čišćenje",
    cat_poslastice: "Poslastice",
    cat_grooming5: "Specijalna ponuda za grooming salone",

    /* Bedževi */
    badge_ph: "pH neutralan",
    badge_noparab: "bez parabena",
    badge_noalc: "bez alkohola",
    badge_barrier: "prirodna barijera",
    badge_pack5l: "5L pakovanje",
    badge_smoked: "prirodno dimljeno",

    /* Hero */
    hero_eyebrow: "SUPERVET PLUS",
    hero_title: '<span style="display:block; white-space:nowrap">Sve za srećan</span><span style="display:block; white-space:nowrap">i zdrav život</span><span style="display:block; white-space:nowrap">Vašeg ljubimca.</span>',
    hero_lead: "Veterinar, pet shop i salon za šišanje u Šapcu. Tu su i naši prirodni proizvodi za pse i mačke.",
    hero_lead_short: "Veterinar, pet shop i salon za šišanje u Šapcu.",
    hero_cta: "Pogledajte proizvode",
    hero_addr: "Oslobođenja 10, Šabac",
    hero_img_alt: "Supervet Plus proizvodi za pse i mačke, u pozadini pas i mačka",

    /* Hero kartice */
    card_vet_title: "Veterinar",
    card_vet_text: "Pregledi, vakcinacija i saveti",
    card_groom_title: "Grooming",
    card_groom_text: "Šišanje, kupanje i nega dlake",
    aria_vet: "Pogledajte veterinarske usluge",
    aria_groom: "Pogledajte usluge šišanja",
    vet_img_alt: "Veterinar pregleda zlatnog retrivera",
    groom_img_alt: "Groomerka češlja belog psa u salonu",

    /* Traka prednosti */
    trust_1: "Naši prirodni proizvodi",
    trust_2: "Veterinarska ambulanta",
    trust_3: "Salon za šišanje",

    /* Proizvodi — početna (top 5) */
    products_eyebrow: "NAŠA PONUDA",
    top5_title: "Naših top 5 proizvoda",
    top5_viewall: "Pogledajte sve proizvode",
    top5_viewall_phone: "Pogledaj sve proizvode",
    product_detail: "Detaljnije",
    product_ask_btn: "Pitajte za proizvod",
    product_note: "Proizvodi nisu lek. Za zdravstvene probleme posavetujte se sa veterinarom.",
    product_close: "Zatvori",

    /* Stranica Svi proizvodi */
    pp_eyebrow: "SVI PROIZVODI",
    pp_title: "Prirodni proizvodi za pse i mačke",
    pp_intro: "Supervet plus proizvodi su nastali kao rezultat dugogodišnjeg rada u oblasti veterine, nege i higijene kućnih ljubimaca. Linija je kreirana na bazi prirodnih sastojaka, bezbednih za životinje, ljude i životnu sredinu.",
    pp_filter_label: "Filter po kategoriji",
    dist_title: "Distribucija",
    dist_text: "Radimo sa pet shopovima, ambulantama i salonima koji žele naše proizvode u ponudi. Javite se za uslove saradnje.",
    dist_btn: "Pišite nam",
    brand2_title: "Robna marka",
    brand2_text: "Možemo da napravimo proizvode pod Vašim imenom. Recite nam šta Vam treba, pa ćemo se dogovoriti.",
    brand2_btn: "Pozovite nas",
    partner_title: "Distribucija i robna marka?",
    partner_text: "Javite nam se, rešićemo zajedno.",
    partner_btn: "Kontakt",

    /* Veterinar sekcija */
    vet_tag: "Veterinarska ambulanta",
    vet_eyebrow: "VETERINAR",
    vet_title: "Veterinar za pse i mačke",
    vet_lead: "Naša veterinarska ambulanta je u Šapcu, na adresi Oslobođenja 10. U istoj zgradi su pet shop i salon za šišanje. Dođite na pregled ili nas pitajte za savet oko ishrane i zaštite od parazita.",
    vet_tick_1: "Pregledi i savet veterinara",
    vet_tick_2: "Vakcinacija i čipovanje",
    vet_tick_3: "Antiparazitska zaštita",
    vet_tick_4: "Tablete protiv glista, krpelja i buva",
    vet_cta: "Zakažite pregled",

    /* Grooming sekcija */
    groom_tag: "Salon za šišanje",
    groom_eyebrow: "GROOMING",
    groom_title: "Šišanje i nega dlake",
    groom_lead: "Šišamo i kupamo pse i mačke. Radimo strpljivo, bez žurbe, da se životinja oseća mirno. Koristimo preparate za dlaku i kožu koji ne nadražuju.",
    groom_tick_1: "Higijensko šišanje pasa i mačaka",
    groom_tick_2: "Kupanje, furminacija i trimovanje",
    groom_tick_3: "Četkanje i nega dlake i kože",
    groom_cta: "Zakažite termin",

    /* Veterinar — prednosti */
    perk1_title: "Prvi pregled je besplatan",
    perk1_text: "Za nove ljubimce prvi pregled ne naplaćujemo.",
    perk1_badge: "Novi klijenti",
    perk2_title: "Dolazimo i na kućnu adresu",
    perk2_text: "Kad ljubimac ne može da dođe, veterinar dolazi kod Vas u Šapcu.",
    perk3_title: "Porodična tradicija od 30 godina",
    perk3_text: "Već tri decenije brinemo o ljubimcima iz Šapca i okoline.",
    vet_send: "Pošaljite upit",
    see_services: "Pogledajte sve usluge",

    /* Stranica Usluge */
    us_eyebrow: "USLUGE",
    us_title: "Naše usluge",
    us_intro: "Veterinarska ambulanta i salon za šišanje u Šapcu, na adresi Oslobođenja 10.",
    us_tab_vet: "Veterinar",
    us_tab_groom: "Grooming",
    svc_book: "Zakažite",

    /* Kontakt (forma) */
    contact_eyebrow: "KONTAKT",
    form_title: "Imate pitanje?",
    form_text: "Pitajte nas sve o proizvodima, pregledu kod veterinara ili šišanju. Popunite formu ili nas pozovite, javljamo se u najkraćem mogućem roku.",
    f_name: "Ime",
    f_phone: "Telefon",
    f_email: "Email",
    f_email_opt: "(nije obavezan)",
    f_topic: "Tema",
    topic_products: "Proizvodi",
    topic_vet: "Veterinar",
    topic_grooming: "Grooming",
    topic_dist: "Distribucija",
    topic_brand: "Robna marka",
    topic_other: "Drugo",
    f_message: "Poruka",
    f_submit: "Pošaljite upit",
    f_success: "Hvala, javljamo Vam se uskoro.",
    err_name: "Unesite Vaše ime.",
    err_phone: "Unesite broj telefona.",
    contact_h: "Posetite nas ili pozovite",
    contact_hours_label: "Radno vreme",


    /* Sekcija Distribucija / Robna marka (početna) */
    dsec_eyebrow: "SARADNJA",
    dsec_title: "Distribucija i robna marka",
    dsec_lead: "Postanite deo naše distributivne mreže, ili kreirajmo proizvode koji će nositi Vašu robnu marku.",
    dsec_img_alt: "Distribucija Supervet Plus proizvoda",
    dsec_brand_img_alt: "Robna marka Supervet Plus",
    dsec_dist_t: "Zainteresovani za distribuciju?",
    dsec_dist_html: '<p>Ako prepoznajete kvalitet i želite da u svoju ponudu uvrstite proverene kozmetičke i higijenske proizvode za kućne ljubimce, rado ćemo razgovarati sa Vama.</p><p>Supervet plus je otvoren za saradnju sa distributerima, prodavnicama, salonima i veterinarskim apotekama koje žele da svojim klijentima ponude nešto više.</p><p>Postanite deo naše distributivne mreže i zajedno širimo dobar glas o proizvodima koji brinu o zdravlju i lepoti ljubimaca.</p><p>Kontaktirajte nas, radujemo se mogućoj saradnji.</p>',
    dsec_brand_t: "Vaša robna marka, naš kvalitet",
    dsec_brand_html: '<p>U kompaniji Supervet plus verujemo da kvalitet i briga za kućne ljubimce dolaze u raznim oblicima, pa i pod različitim imenima. Zato Vam nudimo mogućnost da zajedno kreiramo proizvode koji će nositi Vašu robnu marku, a biti izrađeni u skladu sa najvišim standardima koje mi svakodnevno primenjujemo.</p><p>Bez obzira da li ste već poznati na tržištu ili tek pravite svoje prve korake, tu smo da Vam pomognemo u razvoju i proizvodnji kozmetičkih i higijenskih preparata za pse i mačke, po meri Vašeg brenda.</p><p>Mi obezbeđujemo:</p>',
    dsec_brand_1: "Proveren kvalitet i sigurnost proizvoda",
    dsec_brand_2: "Fleksibilnost u formulacijama i dizajnu pakovanja",
    dsec_brand_3: "Podršku tokom celog procesa, od ideje do gotovog proizvoda",
    dsec_brand_after: '<p>Ako imate ideju, a tražite pravog partnera koji će je pretvoriti u stvarnost, Supervet plus je tu za Vas.</p><p>Kontaktirajte nas i stvorimo zajedno nešto posebno, za ljubimce koji zaslužuju najbolje.</p>',
    dsec_more: "Saznajte više o distribuciji i robnoj marki",
    brand_eyebrow: "Nega, higijena, lepota, zaštita",
    brand_title: "Kolekcija za pse i mačke",
    brand_kicker: "Prirodni proizvodi",
    brand_html: '<p>Supervet plus proizvodi su nastali kao rezultat dugogodišnjeg rada u oblasti veterine, nege i higijene kućnih ljubimaca.</p><p>Formulisali smo i proizveli prirodne proizvode za negu pasa i mačaka, njihovu higijenu i zaštitu prostora u kojem borave. Linija proizvoda je kreirana na bazi prirodnih sastojaka, bezbednih za životinje, ljude i životnu sredinu.</p><p>Zahvaljujući iskustvu i zalaganju našeg stručnog tima, nudimo efikasne i ekološke proizvode.</p>',

    /* Footer */
    footer_about: "Veterinarska ambulanta, pet shop i salon za šišanje u Šapcu. Tu su i naši prirodni proizvodi za pse i mačke.",
    footer_products_h: "Proizvodi",
    footer_services_h: "Usluge",
    footer_contact_h: "Kontakt",
    footer_allproducts: "Svi proizvodi",
    footer_addr: "Oslobođenja 10, 15000 Šabac",
    hours_weekdays: "Ponedeljak - Petak: 9-19h",
    hours_saturday: "Subota: 9-15h",
    footer_rights: "Sva prava zadržana.",
    map_title: "Otvori u Google mapama",

    /* Traka za saradnju (početna) */
    band_title: "Za pet shopove, ambulante i salone",
    band_text: "Naše proizvode možete imati u svojoj ponudi, ili ih napravimo pod Vašim imenom.",
    band_dist: "Distribucija",
    band_brand: "Robna marka"
  },

  en: {
    skip: "Skip to products",
    menu: "Menu",

    nav_home: "Home",
    nav_products: "Products",
    nav_vet: "Veterinary",
    nav_grooming: "Grooming",
    nav_services: "Services",
    nav_contact: "Contact",
    nav_dist: "Distribution",
    nav_brand: "Private label",
    call_btn: "Call us",
    call_aria: "Call us",

    cat_sve: "All",
    cat_nega: "Care and beauty",
    cat_edukacija: "Education and training",
    cat_balans: "Balance and protection",
    cat_aroma: "Aroma and freshness",
    cat_zastita: "Natural protection",
    cat_higijena: "Hygiene and cleaning",
    cat_poslastice: "Treats",
    cat_grooming5: "Special offer for grooming salons",

    badge_ph: "pH-neutral",
    badge_noparab: "paraben-free",
    badge_noalc: "alcohol-free",
    badge_barrier: "natural barrier",
    badge_pack5l: "5L pack",
    badge_smoked: "naturally smoked",

    hero_eyebrow: "SUPERVET PLUS",
    hero_title: '<span style="display:block; white-space:nowrap">Everything for a</span><span style="display:block; white-space:nowrap">happy, healthy life</span><span style="display:block; white-space:nowrap">for your pet.</span>',
    hero_lead: "A vet clinic, pet shop and grooming salon in Šabac. Our own natural products for dogs and cats are here too.",
    hero_lead_short: "A vet clinic, pet shop and grooming salon in Šabac.",
    hero_cta: "See our products",
    hero_addr: "Oslobođenja 10, Šabac",
    hero_img_alt: "Supervet Plus products for dogs and cats, with a dog and cat behind them",

    card_vet_title: "Veterinary",
    card_vet_text: "Check-ups, vaccines and advice",
    card_groom_title: "Grooming",
    card_groom_text: "Trimming, bathing and coat care",
    aria_vet: "See our vet services",
    aria_groom: "See our grooming services",
    vet_img_alt: "Veterinarian examining a golden retriever",
    groom_img_alt: "Groomer brushing a white dog in the salon",

    trust_1: "Our natural products",
    trust_2: "Veterinary clinic",
    trust_3: "Grooming salon",

    products_eyebrow: "OUR RANGE",
    top5_title: "Our top 5 products",
    top5_viewall: "View all products",
    top5_viewall_phone: "View all products",
    product_detail: "Details",
    product_ask_btn: "Ask about this product",
    product_note: "These products are not medicines. For health problems, talk to your vet.",
    product_close: "Close",

    pp_eyebrow: "ALL PRODUCTS",
    pp_title: "Natural products for dogs and cats",
    pp_intro: "Supervet Plus products are the result of many years of work in veterinary medicine, pet care and hygiene. The line is made from natural ingredients, safe for animals, people and the environment.",
    pp_filter_label: "Filter by category",
    dist_title: "Distribution",
    dist_text: "We work with pet shops, clinics and salons that want our products on their shelves. Get in touch for terms.",
    dist_btn: "Write to us",
    brand2_title: "Private label",
    brand2_text: "We can make products under your own name. Tell us what you need and we'll work it out.",
    brand2_btn: "Call us",
    partner_title: "Distribution or private label?",
    partner_text: "Get in touch and we'll sort it out together.",
    partner_btn: "Contact",

    vet_tag: "Veterinary clinic",
    vet_eyebrow: "VETERINARY",
    vet_title: "A vet for dogs and cats",
    vet_lead: "Our clinic is in Šabac, at Oslobođenja 10. The pet shop and grooming salon share the same building, so one stop takes care of everything. Come by for a check-up, or just ask us about food and parasite protection.",
    vet_tick_1: "Check-ups and vet advice",
    vet_tick_2: "Vaccination and microchipping",
    vet_tick_3: "Parasite protection",
    vet_tick_4: "Tablets for worms, ticks and fleas",
    vet_cta: "Book a check-up",

    groom_tag: "Grooming salon",
    groom_eyebrow: "GROOMING",
    groom_title: "Trimming and coat care",
    groom_lead: "We trim and bathe dogs and cats. We work patiently, without rushing, so your pet stays calm. The products we use are gentle on the coat and skin.",
    groom_tick_1: "Hygienic trimming for dogs and cats",
    groom_tick_2: "Bathing, de-shedding and trimming",
    groom_tick_3: "Brushing and coat care",
    groom_cta: "Book an appointment",

    perk1_title: "First check-up is free",
    perk1_text: "We don't charge for a first check-up for new pets.",
    perk1_badge: "New clients",
    perk2_title: "We also make house calls",
    perk2_text: "When your pet can't come in, the vet comes to you in Šabac.",
    perk3_title: "30 years of family tradition",
    perk3_text: "For three decades we've cared for pets from Šabac and the area.",
    vet_send: "Send a message",
    see_services: "View all services",

    us_eyebrow: "SERVICES",
    us_title: "Our services",
    us_intro: "A vet clinic and grooming salon in Šabac, at Oslobođenja 10.",
    us_tab_vet: "Veterinary",
    us_tab_groom: "Grooming",
    svc_book: "Book",

    contact_eyebrow: "CONTACT",
    form_title: "Have a question?",
    form_text: "Ask us anything about our products, a vet visit or grooming. Fill in the form or give us a call, we'll get back to you as soon as we can.",
    f_name: "Name",
    f_phone: "Phone",
    f_email: "Email",
    f_email_opt: "(optional)",
    f_topic: "Topic",
    topic_products: "Products",
    topic_vet: "Veterinary",
    topic_grooming: "Grooming",
    topic_dist: "Distribution",
    topic_brand: "Private label",
    topic_other: "Other",
    f_message: "Message",
    f_submit: "Send message",
    f_success: "Thanks, we'll be in touch soon.",
    err_name: "Please enter your name.",
    err_phone: "Please enter a phone number.",
    contact_h: "Visit us or call",
    contact_hours_label: "Opening hours",


    /* Distribution / private label section (home) */
    dsec_eyebrow: "PARTNERSHIP",
    dsec_title: "Distribution and private label",
    dsec_lead: "Become part of our distribution network, or let us create products that will carry your private label.",
    dsec_img_alt: "Distribution of Supervet Plus products",
    dsec_brand_img_alt: "Supervet Plus private label",
    dsec_dist_t: "Interested in distribution?",
    dsec_dist_html: '<p>If you recognise quality and want to add proven cosmetic and hygiene products for pets to your offer, we will be glad to talk with you.</p><p>Supervet Plus is open to working with distributors, shops, salons and veterinary pharmacies that want to offer their clients something more.</p><p>Become part of our distribution network, and together we can spread the word about products that care for the health and beauty of pets.</p><p>Get in touch, we look forward to a possible partnership.</p>',
    dsec_brand_t: "Your private label, our quality",
    dsec_brand_html: '<p>At Supervet Plus we believe that quality and care for pets come in many forms, and under different names. That is why we offer you the chance to create, together, products that will carry your private label, made to the same high standards we apply every day.</p><p>Whether you are already known on the market or just taking your first steps, we are here to help you develop and produce cosmetic and hygiene products for dogs and cats, tailored to your brand.</p><p>We provide:</p>',
    dsec_brand_1: "Proven product quality and safety",
    dsec_brand_2: "Flexibility in formulas and packaging design",
    dsec_brand_3: "Support through the whole process, from the idea to the finished product",
    dsec_brand_after: '<p>If you have an idea and are looking for the right partner to turn it into reality, Supervet Plus is here for you.</p><p>Get in touch, and together we can create something special, for pets who deserve the best.</p>',
    dsec_more: "Read more about distribution and private label",
    brand_eyebrow: "Care, hygiene, beauty, protection",
    brand_title: "A collection for dogs and cats",
    brand_kicker: "Natural products",
    brand_html: '<p>Supervet Plus products are the result of many years of work in veterinary medicine, pet care and hygiene.</p><p>We have formulated and produced natural products for the care of dogs and cats, their hygiene and the protection of the space they live in. The line is made from natural ingredients, safe for animals, people and the environment.</p><p>Thanks to the experience and dedication of our specialist team, we offer effective and ecological products.</p>',

    footer_about: "A vet clinic, pet shop and grooming salon in Šabac. Our own natural products for dogs and cats are here too.",
    footer_products_h: "Products",
    footer_services_h: "Services",
    footer_contact_h: "Contact",
    footer_allproducts: "All products",
    footer_addr: "Oslobođenja 10, 15000 Šabac",
    hours_weekdays: "Monday - Friday: 9am-7pm",
    hours_saturday: "Saturday: 9am-3pm",
    footer_rights: "All rights reserved.",
    map_title: "Open in Google Maps",

    band_title: "For pet shops, clinics and salons",
    band_text: "You can carry our products in your shop, or we can make them under your own name.",
    band_dist: "Distribution",
    band_brand: "Private label"
  }
};

(function () {
  "use strict";

  var STORE = "svp_lang";
  function dict() { return window.I18N[window.__lang] || window.I18N.sr; }

  function t(key) {
    var d = dict();
    return (d && d[key] != null) ? d[key] : (window.I18N.sr[key] != null ? window.I18N.sr[key] : key);
  }
  window.t = t;

  function apply(lang) {
    if (lang !== "en") lang = "sr";
    window.__lang = lang;
    document.documentElement.lang = lang;

    var d = dict();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-html")];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-ph")];
      if (v != null) el.setAttribute("placeholder", v);
    });

    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
    });

    if (typeof window.renderProductsForLang === "function") window.renderProductsForLang();
    if (typeof window.renderServicesForLang === "function") window.renderServicesForLang();
    if (typeof window.renderStatus === "function") window.renderStatus();

    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }
  window.applyLang = apply;

  function initial() {
    var saved = null;
    try { saved = localStorage.getItem(STORE); } catch (e) {}
    return saved === "en" ? "en" : "sr";
  }
  window.__lang = initial();

  document.addEventListener("DOMContentLoaded", function () {
    apply(window.__lang);
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
    });
  });
})();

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
  { key: "Sve",                    slug: "sve",                  i18n: "cat_sve" },
  { key: "Nega i lepota",          slug: "nega-i-lepota",        i18n: "cat_nega" },
  { key: "Edukacija i trening",    slug: "edukacija-i-trening",  i18n: "cat_edukacija" },
  { key: "Balans i zaštita",       slug: "balans-i-zastita",     i18n: "cat_balans" },
  { key: "Aroma i svežina",        slug: "aroma-i-svezina",      i18n: "cat_aroma" },
  { key: "Prirodna zaštita",       slug: "prirodna-zastita",     i18n: "cat_zastita" },
  { key: "Higijena i čišćenje",    slug: "higijena-i-ciscenje",  i18n: "cat_higijena" },
  { key: "Poslastice",             slug: "poslastice",           i18n: "cat_poslastice" },
  { key: "Grooming za salone",     slug: "grooming-za-salone",   i18n: "cat_grooming5" }
];

function catLabel(key) {
  if (key === "Sve" && typeof window.t === "function" && window.t("pp_cat_all") !== "pp_cat_all") {
    return window.t("pp_cat_all");
  }
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].key === key) {
      return (typeof window.t === "function") ? window.t(CATS[i].i18n) : key;
    }
  }
  return key;
}
function catSlug(key) {
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].key === key) return CATS[i].slug;
  }
  return "";
}
function catFromSlug(slug) {
  if (!slug) return null;
  slug = String(slug).toLowerCase();
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].slug === slug) return CATS[i].key;
  }
  return null;
}
function productCountLabel(n) {
  var lang = window.__lang || "sr";
  var key = (lang === "en")
    ? (n === 1 ? "pp_count_one" : "pp_count_many")
    : ((n % 10 === 1 && n % 100 !== 11) ? "pp_count_one" : "pp_count_many");
  var tmpl = (typeof window.t === "function") ? window.t(key) : (n + " proizvoda");
  return String(tmpl).replace("%s", String(n));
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
    desc: { sr: "Formulisan je za sve tipove dlake.", en: "Formulated for all coat types." },
    details: { sr: ["Formulisan je za sve tipove dlake.", "Čini dlaku čistom i mekanom na dodir.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for all coat types.", "It leaves the coat clean and soft to the touch.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "white-shampoo", name: "White Shampoo", cat: "Nega i lepota",
    desc: { sr: "Formulisan je za pse sa belom dlakom.", en: "Formulated for dogs with a white coat." },
    details: { sr: ["Formulisan je za pse sa belom dlakom.", "Vraća dlaci sjaj i belinu, eliminiše žute mrlje.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for dogs with a white coat.", "It restores shine and whiteness and helps fade yellow stains.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "puppy-shampoo", name: "Puppy Shampoo", cat: "Nega i lepota",
    desc: { sr: "Formulisan je za štence.", en: "Formulated for puppies." },
    details: { sr: ["Formulisan je za štence.", "Blaga formula koja poštuje nežnu kožu štenaca.", "Nežnog mirisa.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for puppies.", "A gentle formula that respects a puppy's delicate skin.", "A mild scent.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    badges: ["ph", "noparab", "noalc"] },
  { slug: "sensitive-shampoo", name: "Sensitive Shampoo", cat: "Nega i lepota", top5: true,
    desc: { sr: "Formulisan je za pse sa osetljivom kožom.", en: "Formulated for dogs with sensitive skin." },
    details: { sr: ["Formulisan je za pse sa osetljivom kožom.", "Ne izaziva svrab, blaga formula koja ne šteti koži.", "pH neutralan.", "Bez parabena.", "Pakovanje 200 ml."],
               en: ["Formulated for dogs with sensitive skin.", "It does not cause itching, a gentle formula that is kind to the skin.", "pH-neutral.", "Paraben-free.", "200 ml pack."] },
    badges: ["ph", "noparab", "noalc"] },
  /* --- Edukacija i trening --- */
  { slug: "super-chew-stop", name: "Super Chew Stop", cat: "Edukacija i trening",
    desc: { sr: "Štiti područje i odbija pse od mesta koja vole da grizu.", en: "It protects the area and keeps dogs away from places they like to chew." },
    details: { sr: ["Štiti područje i odbija pse od mesta koja vole da grizu.", "Čuva stvari i nameštaj.", "Preparat je potpuno prirodan, bez kiselina i aroma koje mogu štetno da utiču na životinju.", "Ne ostavlja fleke.", "Pakovanje 500 ml."],
               en: ["It protects the area and keeps dogs away from spots they like to chew.", "It helps keep belongings and furniture safe.", "The product is completely natural, with no acids or scents that could harm an animal.", "It does not leave stains.", "500 ml pack."] },
    badges: [] },
  { slug: "trening-kapi", name: "Trening kapi", nameEn: "Training Drops", cat: "Edukacija i trening",
    desc: { sr: "Formulisano za pse i mačke kako bi naučili da vrše nuždu na mestu na kojem želite.", en: "Formulated for dogs and cats, so they can learn to toilet where you want them to." },
    details: { sr: ["Formulisano za pse i mačke kako bi naučili da vrše nuždu na mestu na kojem želite.", "Pakovanje 30 ml."],
               en: ["Formulated for dogs and cats, to help them learn to toilet in the place you want.", "30 ml pack."] },
    badges: [] },
  /* --- Balans i zaštita --- */
  { slug: "dental-fresh", name: "Dental Fresh", cat: "Balans i zaštita", top5: true,
    desc: { sr: "Sprej za svež dah ljubimaca.", en: "A spray for fresh pet breath." },
    details: { sr: ["Sprej za svež dah ljubimaca.", "Umiruje desni i pomaže u održavanju oralne higijene.", "Sa ekstraktom kamilice i nane.", "Ne sadrži alkohol.", "Nije medicinski proizvod.", "Pakovanje 100 ml."],
               en: ["A spray for fresher pet breath.", "It soothes the gums and helps with oral hygiene.", "With chamomile and mint extract.", "Alcohol-free.", "Not a medical product.", "100 ml pack."] },
    badges: ["noalc"] },
  { slug: "paw-protector", name: "Paw Protector", cat: "Balans i zaštita", top5: true,
    desc: { sr: "Formulisan je da štiti šape od snega, soli, vrućeg trotoara.", en: "Formulated to protect paws from snow, salt and hot pavement." },
    details: { sr: ["Formulisan je da štiti šape od snega, soli, vrućeg trotoara.", "Sa aloe verom i uljem jojobe.", "Održava kožu i šape hidratantnim i mekanim.", "Ne sadrži alkohol.", "Pakovanje 100 ml."],
               en: ["Formulated to protect paws from snow, salt and hot pavement.", "With aloe vera and jojoba oil.", "It keeps the skin and paws moisturised and soft.", "Alcohol-free.", "100 ml pack."] },
    badges: ["noparab"] },
  { slug: "calming-spray", name: "Calming Spray", cat: "Balans i zaštita", top5: true,
    desc: { sr: "Stvara umirujuću sredinu posebno u stresnim situacijama (grmljavina, pirotehnika, vožnja autom…).", en: "It creates a calming environment especially in stressful situations (thunder, fireworks, car journeys…)." },
    details: { sr: ["Formulisan je kao dodatni proizvod za podršku, a ne medicinski tretman.", "Stvara umirujuću sredinu posebno u stresnim situacijama (grmljavina, pirotehnika, vožnja autom…).", "Nežnog mirisa sa ekstraktom kamilice i mirisom lavande.", "Pakovanje 100 ml."],
               en: ["Formulated as an extra support product, not a medical treatment.", "It helps create a calmer setting especially in stressful moments (thunder, fireworks, a car ride…).", "A mild scent, with chamomile extract and lavender.", "100 ml pack."] },
    badges: ["noalc"] },
  { slug: "vlazne-maramice", name: "Vlažne maramice", nameEn: "Wet Wipes", cat: "Balans i zaštita",
    desc: { sr: "Smišljene su za detaljno čišćenje dlake, šapa i ostalih delova tela ljubimca.", en: "They are designed for thorough cleaning of the coat, paws and other parts of the pet's body." },
    details: { sr: ["VAF! vlažne maramice.", "Smišljene su za detaljno čišćenje dlake, šapa i ostalih delova tela ljubimca.", "Neutralizator mirisa.", "Nežan losion bez alkohola.", "Pakovanje 50 kom."],
               en: ["VAF! wet wipes.", "Made for thorough cleaning of the coat, paws and other parts of your pet's body.", "An odour neutraliser.", "A gentle alcohol-free lotion.", "Pack of 50."] },
    badges: ["noalc", "noparab"] },
  /* --- Aroma i svežina --- */
  { slug: "pet-cologne", name: "Pet Cologne", cat: "Aroma i svežina",
    desc: { sr: "Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca.", en: "A mild scented spray for freshening the pet's coat and skin." },
    details: { sr: ["Blagi mirisni sprej namenjen osvežavanju dlake i kože ljubimca.", "Sa hidratantnom kremom, sadrži aloe veru.", "Čuva higijenu ljubimca između kupanja.", "Ne isušuje kožu.", "Bez alkohola.", "Pakovanje 100 ml."],
               en: ["A gentle scented spray for freshening your pet's coat and skin.", "With a moisturising cream, it contains aloe vera.", "It helps keep your pet fresh between baths.", "It does not dry the skin.", "Alcohol-free.", "100 ml pack."] },
    badges: ["noalc", "noparab"] },
  /* --- Prirodna zaštita --- */
  { slug: "super-protector-pas", name: "Super Protector za pse", nameEn: "Super Protector for dogs", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Prirodna zaštita na bazi ulja za pse od 2-10 kg / 10-20 kg / 20+ kg.", en: "Natural oil-based protection for dogs of 2-10 kg / 10-20 kg / 20+ kg." },
    details: { sr: ["Prirodna zaštita na bazi ulja za pse od 2-10 kg / 10-20 kg / 20+ kg.", "Protiv buva i krpelja.", "Nim ulje i ulje lavande koje sprečava boravak buva i krpelja.", "Ne ubija ih, stvara efekat barijere."],
               en: ["Oil-based natural protection for dogs of 2-10 kg / 10-20 kg / 20+ kg.", "Against fleas and ticks.", "Neem oil and lavender oil that help keep fleas and ticks away.", "It does not kill them, it creates a barrier effect."] },
    badges: ["barrier"] },
  { slug: "super-trio-protector", name: "Super-Trio Protector", cat: "Prirodna zaštita", top5: true, protective: true,
    desc: { sr: "Sprej za prirodnu zaštitu pasa od buva, krpelja i komaraca.", en: "A spray for the natural protection of dogs from fleas, ticks and mosquitoes." },
    details: { sr: ["Sprej za prirodnu zaštitu pasa od buva, krpelja i komaraca.", "Svojim mirisima štiti psa tokom boravka napolju od prisustva insekata.", "Može se koristiti i nekoliko puta dnevno, sadrži aloe veru koja čuva kožu i dlaku.", "Pakovanje 100 ml."],
               en: ["A spray for natural protection of dogs from fleas, ticks and mosquitoes.", "Its scents help protect the dog while outdoors from the presence of insects.", "It can be used several times a day, and contains aloe vera that cares for the skin and coat.", "100 ml pack."] },
    badges: ["barrier"] },
  { slug: "super-protector-macka", name: "Super Protector za mačke", nameEn: "Super Protector for cats", cat: "Prirodna zaštita", protective: true,
    desc: { sr: "Prirodna zaštita na bazi ulja za mačke do 7 kg protiv buva i krpelja.", en: "Natural oil-based protection for cats up to 7 kg, against fleas and ticks." },
    details: { sr: ["Prirodna zaštita na bazi ulja za mačke do 7 kg protiv buva i krpelja.", "Neem ulje i ulje lavande koje sprečava boravak buva i krpelja.", "Ne ubija ih, stvara efekat barijere.", "SPOT ON 5x3 ml."],
               en: ["Oil-based natural protection for cats up to 7 kg, against fleas and ticks.", "Neem oil and lavender oil that help keep fleas and ticks away.", "It does not kill them, it creates a barrier effect.", "Spot-on 5x3 ml."] },
    badges: ["barrier"] },
  /* --- Higijena i čišćenje --- */
  { slug: "insect-floor", name: "Insect Stop Floor Cleaner", cat: "Higijena i čišćenje",
    desc: { sr: "Svojim intenzivnim mirisom stvara neprijatnu sredinu za boravak insekata.", en: "With its strong scent it creates an unpleasant environment for insects." },
    details: { sr: ["Sredstvo za čišćenje podova.", "Svojim intenzivnim mirisom stvara neprijatnu sredinu za boravak insekata.", "Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja."],
               en: ["A floor cleaner.", "Its strong scent makes the area unpleasant for insects to stay in.", "Antibacterial action, dries quickly and leaves no traces."] },
    badges: ["barrier"] },
  { slug: "universal-floor", name: "Universal Floor Cleaner", cat: "Higijena i čišćenje",
    desc: { sr: "Univerzalno sredstvo za čišćenje podova.", en: "A universal floor cleaner." },
    details: { sr: ["Univerzalno sredstvo za čišćenje podova.", "Antibakterijsko dejstvo, brzo sušenje i bez tragova nanošenja.", "Pakovanje 1000 ml."],
               en: ["A universal floor cleaner.", "Antibacterial action, dries quickly and leaves no traces.", "1000 ml pack."] },
    badges: [] },
  { slug: "super-urine-stain-and-odor-eliminator", name: "Super Urine Stain and Odor Eliminator", cat: "Higijena i čišćenje",
    desc: { sr: "Uklanja mrlje i neutrališe miris mokraće.", en: "It removes stains and neutralises the smell of urine." },
    details: { sr: ["Uklanja mrlje i neutrališe miris mokraće.", "Preparat je potpuno bezbedan, bez kiselina i aroma koje mogu štetno da utiču na životinju.", "Ne ostavlja fleke.", "Pakovanje 500 ml."],
               en: ["It removes stains and neutralises the smell of urine.", "The product is completely safe, with no acids or scents that could harm an animal.", "It does not leave stains.", "500 ml pack."] },
    badges: [] },
  /* --- Poslastice --- */
  { slug: "dimljene-pilece-nogice", name: "Dimljene pileće nogice", nameEn: "Smoked Chicken Feet", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", en: "Naturally smoked treats made from carefully chosen, dried ingredients." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 50 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 50."] },
    badges: ["smoked"] },
  { slug: "dimljena-svinjska-kost", name: "Dimljena svinjska kost", nameEn: "Smoked Pork Bone", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", en: "Naturally smoked treats made from carefully chosen, dried ingredients." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    badges: ["smoked"] },
  { slug: "dimljene-svinjske-usi", name: "Dimljene svinjske uši", nameEn: "Smoked Pork Ears", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", en: "Naturally smoked treats made from carefully chosen, dried ingredients." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    badges: ["smoked"] },
  { slug: "dimljeni-svinjski-papci", name: "Dimljeni svinjski papci", nameEn: "Smoked Pork Trotters", cat: "Poslastice",
    desc: { sr: "Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", en: "Naturally smoked treats made from carefully chosen, dried ingredients." },
    details: { sr: ["Dimljene prirodne poslastice od pažljivo biranih, sušenih sastojaka.", "Bez veštačkih aditiva, boja i konzervansa - samo čista, nutritivno bogata užina.", "Idealne su kao nagrada tokom treninga ili kao svakodnevna poslastica.", "Ukusne, lako svarljive i prilagođene potrebama Vašeg ljubimca.", "Pakovanje 1 kom."],
               en: ["Naturally smoked treats made from carefully chosen, dried ingredients.", "No artificial additives, colours or preservatives - just a clean, nutrient-rich snack.", "Ideal as a training reward or as an everyday treat.", "Tasty, easy to digest and suited to your pet's needs.", "Pack of 1."] },
    badges: ["smoked"] },
  /* --- Grooming za salone --- */
  { slug: "grooming-white", name: "Grooming White 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", en: "Professional, highly concentrated shampoos intended for salons and demanding pet care." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-fleas-ticks-away", name: "Grooming Fleas and Ticks Away 5L", cat: "Grooming za salone", protective: true,
    desc: { sr: "Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", en: "Professional, highly concentrated shampoos intended for salons and demanding pet care." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    badges: ["pack5l", "barrier"] },
  { slug: "grooming-sensitive", name: "Grooming Sensitive 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", en: "Professional, highly concentrated shampoos intended for salons and demanding pet care." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    badges: ["ph", "pack5l"] },
  { slug: "grooming-basic", name: "Grooming Basic 5L", cat: "Grooming za salone",
    desc: { sr: "Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", en: "Professional, highly concentrated shampoos intended for salons and demanding pet care." },
    details: { sr: ["Profesionalni šamponi visoke koncentracije namenjen salonima i zahtevnoj nezi kućnih ljubimaca.", "Pakovanje od 5L razblažuje se u odnosu 4:1, što omogućava ekonomičnu potrošnju bez kompromisa u kvalitetu.", "Efikasno uklanja nečistoće, neguje dlaku i ostavlja je čistom, sjajnom i prijatnog mirisa.", "Formulisan za optimalne rezultate i sigurnu, profesionalnu upotrebu.", "Pakovanje 5000 ml."],
               en: ["Professional, highly concentrated shampoos for salons and demanding coat care.", "The 5L pack is diluted 4:1, for economical use without compromising quality.", "It removes dirt effectively, cares for the coat and leaves it clean, shiny and pleasantly scented.", "Formulated for the best results and safe professional use.", "5000 ml pack."] },
    badges: ["ph", "pack5l"] }
];

function productName(p) {
  return (window.__lang === "en" && p.nameEn) ? p.nameEn : p.name;
}
function productDesc(p) {
  if (p.desc && typeof p.desc === "object") return p.desc[window.__lang] || p.desc.sr;
  return p.desc || "";
}
function productDetails(p) {
  if (p.details && typeof p.details === "object") return p.details[window.__lang] || p.details.sr || [];
  return [];
}
function getProductBySlug(slug) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].slug === slug) return PRODUCTS[i];
  return null;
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
      '<article class="pcard pcard--top" data-slug="' + p.slug + '">' +
        '<a class="pcard__media" href="' + href + '">' +
          '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
        '</a>' +
        '<div class="pcard__body">' +
          '<span class="pcard__cat">' + catLabel(p.cat) + '</span>' +
          '<h3 class="pcard__name"><a href="' + href + '">' + productName(p) + '</a></h3>' +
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
(function readCatFromUrl() {
  try {
    var q = new URLSearchParams(location.search).get("kategorija");
    var from = catFromSlug(q);
    if (from) currentFilter = from;
  } catch (e) {}
})();

function productCardFull(p) {
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pitajte za proizvod";
  var more = (typeof window.t === "function") ? window.t("product_detail") : "Detaljnije";
  var note = p.protective
    ? '<p class="pcard__note">' + ((typeof window.t === "function") ? window.t("product_note") : "") + "</p>"
    : "";
  return '' +
    '<article class="pcard" id="' + p.slug + '" data-cat="' + p.cat + '" data-slug="' + p.slug + '">' +
      '<a class="pcard__media js-open-product" href="#' + p.slug + '" data-slug="' + p.slug + '">' +
        badgesHtml(p) +
        '<img src="' + productImg(p) + '" alt="' + productName(p) + '" loading="lazy" decoding="async" width="800" height="600" />' +
      '</a>' +
      '<div class="pcard__body">' +
        '<span class="pcard__cat">' + catLabel(p.cat) + '</span>' +
        '<h3 class="pcard__name"><a class="js-open-product" href="#' + p.slug + '" data-slug="' + p.slug + '">' + productName(p) + '</a></h3>' +
        '<p class="pcard__desc">' + productDesc(p) + '</p>' +
        note +
        '<div class="pcard__foot">' +
          '<a class="pcard__more js-open-product" href="#' + p.slug + '" data-slug="' + p.slug + '">' + more +
            ' <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</a>' +
          '<a class="btn btn--ask" href="tel:' + PHONE + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z" fill="currentColor"/></svg>' +
            '<span>' + ask + "</span>" +
          "</a>" +
        "</div>" +
      "</div>" +
    "</article>";
}

function productsInCat(filter) {
  return (filter === "Sve") ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === filter; });
}

function renderAll(filter) {
  var grid = document.getElementById("allGrid");
  if (!grid) return;
  filter = filter || currentFilter;
  var html = "";
  if (filter === "Sve") {
    CATS.forEach(function (c) {
      if (c.key === "Sve") return;
      var list = productsInCat(c.key);
      if (!list.length) return;
      html += '<section class="pp-cat" id="cat-' + c.slug + '">' +
        '<h2 class="pp-cat__title">' + catLabel(c.key) + "</h2>" +
        '<div class="pcard-grid">' + list.map(productCardFull).join("") + "</div>" +
      "</section>";
    });
  } else {
    var list = productsInCat(filter);
    html += '<section class="pp-cat">' +
      '<h2 class="pp-cat__title">' + catLabel(filter) + "</h2>" +
      '<div class="pcard-grid">' + list.map(productCardFull).join("") + "</div>" +
    "</section>";
  }
  grid.innerHTML = html;
  updateToolbar(filter);
  if (typeof window.observeReveals === "function") window.observeReveals();
}

function optionLabel(key) {
  return catLabel(key);
}

function renderFilters() {
  var list = document.getElementById("ppCatList");
  if (!list) return;
  list.innerHTML = CATS.map(function (c) {
    var on = c.key === currentFilter;
    return '<li class="pp-dd__option' + (on ? " is-active" : "") + '" role="option" tabindex="-1" data-filter="' +
      c.key + '" aria-selected="' + on + '">' + optionLabel(c.key) + "</li>";
  }).join("");
  updateToolbar(currentFilter);
}

function updateToolbar(key) {
  key = key || currentFilter;
  var value = document.getElementById("ppCatValue");
  if (value) value.textContent = optionLabel(key);
  var countEl = document.getElementById("ppCount");
  if (countEl) countEl.textContent = productCountLabel(productsInCat(key).length);
  document.querySelectorAll("#ppCatList [data-filter]").forEach(function (opt) {
    var on = opt.getAttribute("data-filter") === key;
    opt.classList.toggle("is-active", on);
    opt.setAttribute("aria-selected", on);
  });
  var btn = document.getElementById("ppCatBtn");
  if (btn) {
    var label = ((typeof window.t === "function") ? window.t("pp_cat_label") : "Kategorija:") + " " + optionLabel(key);
    btn.setAttribute("aria-label", label);
  }
}

function syncCatUrl(key) {
  if (!window.history || !history.replaceState) return;
  try {
    var url = new URL(location.href);
    if (!key || key === "Sve") url.searchParams.delete("kategorija");
    else url.searchParams.set("kategorija", catSlug(key));
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  } catch (e) {}
}

function setFilter(key, opts) {
  if (!key) return;
  currentFilter = key;
  renderFilters();
  renderAll(key);
  if (!opts || opts.updateUrl !== false) syncCatUrl(key);
  closeCatDropdown();
}

function closeCatDropdown() {
  var btn = document.getElementById("ppCatBtn");
  var list = document.getElementById("ppCatList");
  if (!btn || !list) return;
  list.hidden = true;
  btn.setAttribute("aria-expanded", "false");
  document.getElementById("allFilters") && document.getElementById("allFilters").classList.remove("is-open");
}

function openCatDropdown() {
  var btn = document.getElementById("ppCatBtn");
  var list = document.getElementById("ppCatList");
  if (!btn || !list) return;
  list.hidden = false;
  btn.setAttribute("aria-expanded", "true");
  document.getElementById("allFilters").classList.add("is-open");
  var active = list.querySelector(".is-active") || list.querySelector("[role=option]");
  if (active) active.focus({ preventScroll: true });
}

function bindCatDropdown() {
  var root = document.getElementById("allFilters");
  var btn = document.getElementById("ppCatBtn");
  var list = document.getElementById("ppCatList");
  if (!root || !btn || !list || root.getAttribute("data-bound")) return;
  root.setAttribute("data-bound", "1");

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (btn.getAttribute("aria-expanded") === "true") closeCatDropdown();
    else openCatDropdown();
  });
  list.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-filter]");
    if (opt) setFilter(opt.getAttribute("data-filter"));
  });
  document.addEventListener("click", function (e) {
    if (!root.contains(e.target)) closeCatDropdown();
  });
  document.addEventListener("keydown", function (e) {
    if (list.hidden && e.key === "ArrowDown" && document.activeElement === btn) {
      e.preventDefault();
      openCatDropdown();
      return;
    }
    if (list.hidden) {
      if (e.key === "Escape") closeCatDropdown();
      return;
    }
    var opts = [].slice.call(list.querySelectorAll("[role=option]"));
    var i = opts.indexOf(document.activeElement);
    if (e.key === "Escape") {
      e.preventDefault();
      closeCatDropdown();
      btn.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      (opts[Math.min(opts.length - 1, i + 1)] || opts[0]).focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      (opts[Math.max(0, i - 1)] || opts[0]).focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      if (opts[0]) opts[0].focus();
    } else if (e.key === "End") {
      e.preventDefault();
      if (opts[opts.length - 1]) opts[opts.length - 1].focus();
    } else if (e.key === "Enter" || e.key === " ") {
      if (i >= 0) {
        e.preventDefault();
        setFilter(opts[i].getAttribute("data-filter"));
        btn.focus();
      }
    }
  });
}


function ensureProductModal() {
  if (document.getElementById("productModal")) return;
  var close = (typeof window.t === "function") ? window.t("product_close") : "Zatvori";
  var html =
    '<div class="pmodal" id="productModal" hidden>' +
      '<div class="pmodal__backdrop" data-close="1"></div>' +
      '<div class="pmodal__dialog" role="dialog" aria-modal="true" aria-labelledby="pmodalTitle">' +
        '<button class="pmodal__close" type="button" data-close="1" aria-label="' + close + '">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        "</button>" +
        '<div class="pmodal__grid">' +
          '<div class="pmodal__media"><img id="pmodalImg" alt="" width="800" height="600" /></div>' +
          '<div class="pmodal__text">' +
            '<div class="pmodal__scroll">' +
              '<span class="pcard__cat" id="pmodalCat"></span>' +
              '<h2 class="pmodal__title" id="pmodalTitle"></h2>' +
              '<ul class="pmodal__list" id="pmodalList"></ul>' +
              '<p class="pcard__note" id="pmodalNote" hidden></p>' +
            "</div>" +
            '<a class="btn btn--ask" id="pmodalAsk" href="tel:' + PHONE + '"></a>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.insertAdjacentHTML("beforeend", html);
  var modal = document.getElementById("productModal");
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-close]")) closeProductModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeProductModal();
  });
}

function fillProductModal(p) {
  ensureProductModal();
  var ask = (typeof window.t === "function") ? window.t("product_ask_btn") : "Pitajte za proizvod";
  document.getElementById("pmodalImg").src = productImg(p);
  document.getElementById("pmodalImg").alt = productName(p);
  document.getElementById("pmodalCat").textContent = catLabel(p.cat);
  document.getElementById("pmodalTitle").textContent = productName(p);
  document.getElementById("pmodalList").innerHTML = productDetails(p).map(function (item) {
    return "<li>" + item + "</li>";
  }).join("");
  var note = document.getElementById("pmodalNote");
  if (p.protective && typeof window.t === "function" && window.t("product_note")) {
    note.hidden = false;
    note.textContent = window.t("product_note");
  } else {
    note.hidden = true;
    note.textContent = "";
  }
  document.getElementById("pmodalAsk").innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.24 1z" fill="currentColor"/></svg><span>' + ask + "</span>";
  document.getElementById("productModal").setAttribute("data-slug", p.slug);
}

function openProductModal(slug, ev) {
  var p = getProductBySlug(slug);
  if (!p) return;
  if (ev) ev.preventDefault();
  fillProductModal(p);
  var modal = document.getElementById("productModal");
  if (modal._closeTimer) {
    clearTimeout(modal._closeTimer);
    modal._closeTimer = null;
  }
  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
  });
  var closeBtn = modal.querySelector(".pmodal__close");
  if (closeBtn) closeBtn.focus();
  if (document.getElementById("allGrid")) {
    if (history.replaceState) history.replaceState(null, "", "#" + slug);
    else location.hash = slug;
  }
}

function closeProductModal() {
  var modal = document.getElementById("productModal");
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  var done = function () {
    modal.hidden = true;
    modal._closeTimer = null;
  };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    done();
  } else {
    modal._closeTimer = setTimeout(done, 280);
  }
  if (document.getElementById("allGrid") && location.hash) {
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  }
}

window.renderProductsForLang = function () {
  renderTop5();
  renderFilters();
  renderAll(currentFilter);
  var modal = document.getElementById("productModal");
  if (modal && !modal.hidden) {
    var open = modal.getAttribute("data-slug") || (location.hash ? location.hash.slice(1) : "");
    if (open && getProductBySlug(open)) fillProductModal(getProductBySlug(open));
  }
};

document.addEventListener("DOMContentLoaded", function () {
  renderTop5();
  renderFilters();
  renderAll(currentFilter);
  bindCatDropdown();
  ensureProductModal();

  document.addEventListener("click", function (e) {
    var open = e.target.closest(".js-open-product");
    if (!open) return;
    var slug = open.getAttribute("data-slug");
    if (slug) openProductModal(slug, e);
  });

  if (document.getElementById("allGrid") && location.hash) {
    var slug = location.hash.slice(1);
    if (getProductBySlug(slug)) {
      setTimeout(function () { openProductModal(slug); }, 80);
    }
  }
});

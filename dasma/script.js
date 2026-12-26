const WHATSAPP_NUMBER = "38972722060";

const events = [
  { id: "martes", title: "Martesa" },
  { id: "fejes", title: "Fejesa" },
  { id: "syneti", title: "Syneti" },
  { id: "babinja", title: "Babinja" },
  { id: "kanagjegji", title: "Vetëm Kanagjegji" },
  { id: "nata", title: "Vetëm Nata e Dhëndrrisë" },
  { id: "marja", title: "Marja e Nuses" },
];

const packageGrid = document.getElementById("packageGrid");
const eventTypeGrid = document.getElementById("eventTypeGrid");
const bookingPackages = document.getElementById("bookingPackages");
const bookingSummary = document.getElementById("bookingSummary");
let activeEvent = null;

function choiceGrid(name, options, type = "checkbox") {
  return `
    <div class="choice-grid">
      ${options.map((option) => `
        <label>
          <input type="${type}" name="${name}" value="${option}" />
          <span>${option}</span>
        </label>
      `).join("")}
    </div>`;
}

function radioCards(name, options) {
  return choiceGrid(name, options, "radio");
}

function textField(label, name, placeholder = "", options = "") {
  return `<label class="${options}">
    ${label}
    <input type="text" name="${name}" placeholder="${placeholder}" />
  </label>`;
}

function numberField(label, name, placeholder = "", min = "1") {
  return `<label>
    ${label}
    <input type="number" name="${name}" min="${min}" placeholder="${placeholder}" />
  </label>`;
}

function eventIdentityFields() {
  if (!["martes", "nata", "kanagjegji", "fejes", "syneti", "babinja"].includes(activeEvent)) return "";
  return `
    <div class="subsection">
      <h4>Të dhënat e eventit</h4>
      <div class="package-fields">
        ${textField("Emri i Dhëndrit", "emri_dhendrit", "Shkruani emrin")}
        ${textField("Emri i Nuses", "emri_nuses", "Shkruani emrin")}
        ${textField("Numri i kontaktit", "kontakt_eventit", "+389...")}
        ${["martes", "nata"].includes(activeEvent) ? `
          <label class="full-width">
            Eventi
            ${radioCards("audienca", ["Me Çifte", "Vetëm Gra", "Vetëm Burra"])}
          </label>` : ""}
      </div>
    </div>`;
}

function restaurantFields() {
  return `
    <div class="subsection">
      <h4>Banketi / Salla e dasmës</h4>
      <div class="package-fields">
        <label class="full-width">
          Propozimi i sallës / restorantit
          ${choiceGrid("restorante", ["Opsioni 1", "Opsioni 2", "Opsioni 3", "Tjetër"])}
        </label>
        ${textField("Emri i restorantit / salla", "salla_emri", "Shkruani restorantin ose sallën")}
        ${textField("Opsione të tjera restorantesh", "restorante_tjera", "Shtoni restorante të tjera")}
        ${numberField("Numri i mysafirëve", "mysafire_eventit", "P.sh. 300")}
        <label class="full-width">
          Data e banketit
          <input type="date" name="data_banketit" />
        </label>
        <label>
          Ora e banketit
          <input type="time" name="ora_banketit" />
        </label>
      </div>
    </div>`;
}

function nataLocationFields() {
  return `
    <div class="subsection">
      <h4>Vendndodhja e natës</h4>
      <div class="package-fields">
        <label class="full-width">
          Zgjidhni vendin
          ${radioCards("vend_nate", ["Restorant", "Shtëpi"])}
        </label>
        ${textField("Vendndodhja e restorantit / shtëpisë", "vendndodhja_nates", "Shkruani adresën ose emrin e vendit", "full-width")}
        ${numberField("Numri i mysafirëve", "mysafire_nate", "P.sh. 150")}
      </div>
    </div>`;
}

function musicFields() {
  return `
    <div class="subsection">
      <h4>Muzika</h4>
      <div class="package-fields">
        <label class="full-width">
          Këngëtar
          ${choiceGrid("kengetar", ["Këngëtar 1", "Këngëtar 2", "Këngëtar 3", "Tjetër"])}
        </label>
        ${textField("Emri i këngëtarit / opsion tjetër", "kengetar_tjeter", "Opsioni i dëshiruar")}
        <label class="full-width">
          DJ
          ${choiceGrid("dj", ["DJ 1", "DJ 2", "DJ 3", "Tjetër"])}
        </label>
        ${textField("Opsioni i DJ-së", "dj_tjeter", "Emri i DJ-së")}
      </div>
    </div>`;
}

function dancerFields() {
  return `
    <div class="subsection">
      <h4>Valltarë</h4>
      ${choiceGrid("valltar", ["Valltar 1", "Valltar 2", "Tjetër"])}
      ${textField("Emri i valltarit / opsion tjetër", "valltar_tjeter", "Opsioni i dëshiruar")}
    </div>`;
}

function productionFields() {
  return `
    <div class="subsection production-brand">
      <div class="production-header">
        <img src="Logo-Infinity.png" alt="Infinity Production" />
        <div>
          <h4>Produksioni i incizimeve</h4>
          <a href="https://www.infinity-production.com" target="_blank" rel="noopener noreferrer">www.infinity-production.com</a>
        </div>
      </div>
      <p class="provider-fixed">Infinity Production është përzgjedhur automatikisht.</p>
      <div class="camera-grid">
        ${cameraField("📷", "Foto-Aparat", "foto_aparat")}
        ${cameraField("🎥", "Kamer", "kamer")}
        ${cameraField("🏗️", "Kran", "kran")}
        ${cameraField("🧭", "Gimbal", "gimbal")}
      </div>
    </div>`;
}

function cameraField(icon, label, name) {
  return `
    <label class="camera-option">
      <span class="camera-icon">${icon}</span>
      <span>${label}</span>
      <input type="number" name="${name}" min="0" value="0" aria-label="Sasia e ${label}" />
    </label>`;
}

function decorFields() {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading">
        <img src="logo/472640366_17894728296158818_395438940033949233_n.jpg" alt="Kollonat Dekor" />
        <div><h4>Kollonat Dekor</h4><a href="https://www.instagram.com/kollonat_dekor/" target="_blank" rel="noopener noreferrer">Instagrami i Kollonat Dekor</a></div>
      </div>
      ${textField("Çfarë dëshironi për dekorin?", "dekori_propozimi", "Përshkruani stilin, ngjyrat dhe dekorin", "full-width")}
    </div>`;
}

function cakeFields() {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading company-only"><h4>Torta_ime</h4></div>
      ${textField("Çfarë dëshironi për tortën?", "torta_propozimi", "Përshkruani madhësinë, dizajnin dhe shijen", "full-width")}
    </div>`;
}

function carFields() {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading company-only"><h4>Vetura_me_qira</h4></div>
      <label class="full-width">
        Zgjidhni veturat
        ${choiceGrid("veturat", ["Vetura 1", "Vetura 2", "Vetura 3", "Tjetër"])}
      </label>
      ${textField("Marka / modeli i dëshiruar", "vetura_tjeter", "Opsioni i dëshiruar", "full-width")}
    </div>`;
}

function effectsFields(includeLaserAndFluska = true) {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading company-only"><h4>Loar-events</h4></div>
      <label class="full-width">
        Zgjidhni efektet
        ${choiceGrid("efekte", includeLaserAndFluska ? ["Tym", "Laser", "Fluska"] : ["Zerime"])}
      </label>
      ${includeLaserAndFluska ? "" : textField("Shënim për zerimet", "zerime_propozimi", "Përshkruani zerimet që dëshironi", "full-width")}
    </div>`;
}

function organizerFields(includeInvitations = true) {
  return `
    <div class="subsection">
      <h4>Organizuesi i dasmës</h4>
      ${radioCards("organizator", ["Po, dua organizator", "Jo, nuk dua organizator"])}
      ${includeInvitations ? `
        <h4 class="second-title">Ftesa të printuara</h4>
        ${radioCards("ftesa", ["Po", "Jo"])}
        ${numberField("Sasia e ftesave", "ftesa_sasi", "P.sh. 200")}
      ` : ""}
    </div>`;
}

function marjaFields() {
  return `
    <div class="subsection">
      <h4>Vendndodhjet</h4>
      <div class="package-fields">
        ${textField("Vendndodhja e dhëndrit", "vendndodhja_dhendrit", "Shkruani adresën")}
        ${textField("Vendndodhja e nuses", "vendndodhja_nuses", "Shkruani adresën")}
      </div>
    </div>`;
}

function buildEventFields(eventId) {
  activeEvent = eventId;
  let fields = eventIdentityFields();

  if (eventId === "martes") {
    fields += restaurantFields() + musicFields() + productionFields() + decorFields() + cakeFields() + carFields() +
      effectsFields(true) + organizerFields(true) + dancerFields();
  } else if (eventId === "nata") {
    fields += nataLocationFields() + musicFields() + productionFields() + decorFields() +
      `<div class="subsection"><h4>Tupana</h4><div class="provider-heading company-only"><h4>Tupana_ime</h4></div>` +
      choiceGrid("tupana", ["Tupana 1", "Tupana 2", "Tjetër"]) +
      textField("Opsioni i Tupana", "tupana_tjeter", "Opsioni i dëshiruar", "full-width") + `</div>` +
      effectsFields(false) + organizerFields(true);
  } else if (eventId === "marja") {
    fields += marjaFields() + musicFields() + productionFields() + decorFields() + cakeFields() +
      effectsFields(false) + organizerFields(false);
  } else if (eventId === "kanagjegji") {
    fields += restaurantFields().replace("Banketi / Salla e dasmës", "Lokacioni i Kanagjegjit") +
      textField("Vendndodhja e eventit", "vendndodhja_kanagjegji", "Shkruani vendndodhjen", "full-width") +
      musicFields() + productionFields() + decorFields() + cakeFields() +
      carFields() + effectsFields(true) + organizerFields(true) + dancerFields();
  } else {
    fields += restaurantFields() + musicFields() + productionFields() + decorFields() + cakeFields() +
      carFields() + effectsFields(true) + organizerFields(true) + dancerFields();
  }

  return fields;
}

function renderEventCards() {
  packageGrid.innerHTML = events.map((item, index) => `
    <article class="package-card event-card" data-event-card="${item.id}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${item.title}</h3>
      <p>Zgjidhni këtë event dhe plotësoni të dhënat e kërkuara.</p>
    </article>
  `).join("");

  eventTypeGrid.innerHTML = events.map((item) => `
    <label class="event-type-option">
      <input type="radio" name="lloji_eventit" value="${item.id}" required />
      <span>${item.title}</span>
    </label>
  `).join("");

  document.querySelectorAll("[data-event-card]").forEach((card) => {
    card.addEventListener("click", () => selectEvent(card.dataset.eventCard));
  });

  eventTypeGrid.querySelectorAll("input").forEach((radio) => {
    radio.addEventListener("change", () => selectEvent(radio.value));
  });
}

function selectEvent(eventId) {
  activeEvent = eventId;
  const eventTitle = events.find((item) => item.id === eventId)?.title || eventId;
  bookingPackages.innerHTML = `
    <section class="package-accordion open" data-package="${eventId}">
      <button class="package-toggle" type="button" aria-expanded="true">${eventTitle}</button>
      <div class="package-content">${buildEventFields(eventId)}</div>
    </section>`;

  const radio = eventTypeGrid.querySelector(`input[value="${eventId}"]`);
  if (radio) radio.checked = true;
  document.querySelectorAll("[data-event-card]").forEach((card) => {
    card.classList.toggle("selected", card.dataset.eventCard === eventId);
  });
  updateSummary();
  document.getElementById("rezervo").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateSummary() {
  const title = events.find((item) => item.id === activeEvent)?.title;
  bookingSummary.innerHTML = title
    ? `<strong>Eventi i zgjedhur</strong>${title}`
    : "<strong>Eventi i zgjedhur</strong>Nuk është zgjedhur ende event.";

  const floatingCount = document.getElementById("floatingCount");
  const floatingText = document.getElementById("floatingText");
  const floatingBar = document.getElementById("floatingBar");
  if (floatingCount) floatingCount.textContent = title ? "1" : "0";
  if (floatingText) floatingText.textContent = title ? "event i zgjedhur" : "evente të zgjedhura";
  if (floatingBar) floatingBar.classList.toggle("visible", Boolean(title));
}

renderEventCards();
updateSummary();

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  if (!activeEvent) {
    alert("Ju lutemi zgjidhni llojin e eventit.");
    eventTypeGrid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const value = (name) => (formData.get(name)?.toString().trim() || "");
  const values = (name) => formData.getAll(name).filter(Boolean);
  const section = (label, items) => {
    const found = items.filter((item) => item);
    if (found.length) lines.push("", label + ":", ...found.map((item) => `• ${item}`));
  };
  const eventTitle = events.find((item) => item.id === activeEvent)?.title || activeEvent;

  const emri = value("emri");
  const telefoni = value("telefoni");
  const data = value("data");
  const ora = value("ora");
  const mysafire = value("mysafire");
  const shenime = value("shenime");
  const lines = [
    "Përshëndetje! Dëshiroj të kërkoj një ofertë për eventin tim.",
    "",
    `Emri dhe mbiemri: ${emri}`,
    `Numri i kontaktit: ${telefoni}`,
    `Lloji i eventit: ${eventTitle}`,
  ];

  if (data) lines.push(`Data e dasmës: ${data}`);
  if (ora) lines.push(`Ora e eventit: ${ora}`);
  if (mysafire) lines.push(`Numri i përafërt i mysafirëve: ${mysafire}`);

  section("Të dhënat e eventit", [
    value("emri_dhendrit") ? `Emri i dhëndrit: ${value("emri_dhendrit")}` : "",
    value("emri_nuses") ? `Emri i nuses: ${value("emri_nuses")}` : "",
    value("kontakt_eventit") ? `Numri i kontaktit: ${value("kontakt_eventit")}` : "",
    values("audienca").length ? `Eventi: ${values("audienca").join(", ")}` : "",
  ]);
  section("Banketi / Salla", [
    values("restorante").length ? `Opsionet e sallës: ${values("restorante").join(", ")}` : "",
    value("salla_emri") ? `Emri i sallës/restorantit: ${value("salla_emri")}` : "",
    value("restorante_tjera") ? `Restorante të tjera: ${value("restorante_tjera")}` : "",
    value("mysafire_eventit") ? `Mysafirë: ${value("mysafire_eventit")}` : "",
    value("data_banketit") ? `Data e banketit: ${value("data_banketit")}` : "",
    value("ora_banketit") ? `Ora e banketit: ${value("ora_banketit")}` : "",
  ]);
  section("Vendndodhja e natës", [
    values("vend_nate").length ? `Zgjedhja: ${values("vend_nate").join(", ")}` : "",
    value("vendndodhja_nates") ? `Vendndodhja: ${value("vendndodhja_nates")}` : "",
    value("mysafire_nate") ? `Mysafirë: ${value("mysafire_nate")}` : "",
  ]);
  section("Vendndodhjet", [
    value("vendndodhja_dhendrit") ? `Dhëndri: ${value("vendndodhja_dhendrit")}` : "",
    value("vendndodhja_nuses") ? `Nusa: ${value("vendndodhja_nuses")}` : "",
  ]);
  section("Muzika", [
    values("kengetar").length ? `Këngëtar: ${values("kengetar").join(", ")}` : "",
    value("kengetar_tjeter") ? `Opsioni i këngëtarit: ${value("kengetar_tjeter")}` : "",
    values("dj").length ? `DJ: ${values("dj").join(", ")}` : "",
    value("dj_tjeter") ? `Opsioni i DJ-së: ${value("dj_tjeter")}` : "",
  ]);
  section("Produksioni i incizimeve", [
    "Infinity Production",
    "www.infinity-production.com",
    value("foto_aparat") && value("foto_aparat") !== "0" ? `Foto-Aparat: ${value("foto_aparat")}` : "",
    value("kamer") && value("kamer") !== "0" ? `Kamer: ${value("kamer")}` : "",
    value("kran") && value("kran") !== "0" ? `Kran: ${value("kran")}` : "",
    value("gimbal") && value("gimbal") !== "0" ? `Gimbal: ${value("gimbal")}` : "",
  ]);
  section("Dekori", [
    "Kollonat-Dekor",
    "https://www.instagram.com/kollonat_dekor/",
    value("dekori_propozimi") ? `Propozimi: ${value("dekori_propozimi")}` : "",
  ]);
  section("Torta e dasmës", [
    "Torta_ime",
    value("torta_propozimi") ? `Propozimi: ${value("torta_propozimi")}` : "",
  ]);
  section("Vetura me qira", [
    "Vetura_me_qira",
    values("veturat").length ? `Zgjedhja: ${values("veturat").join(", ")}` : "",
    value("vetura_tjeter") ? `Marka/modeli: ${value("vetura_tjeter")}` : "",
  ]);
  section("Efekte", [
    "Loar-events",
    values("efekte").length ? `Zgjedhja: ${values("efekte").join(", ")}` : "",
    value("zerime_propozimi") ? `Zerime: ${value("zerime_propozimi")}` : "",
  ]);
  section("Valltarë", [
    values("valltar").length ? `Zgjedhja: ${values("valltar").join(", ")}` : "",
    value("valltar_tjeter") ? `Opsioni: ${value("valltar_tjeter")}` : "",
  ]);
  section("Tupana", [
    "Tupana_ime",
    values("tupana").length ? `Zgjedhja: ${values("tupana").join(", ")}` : "",
    value("tupana_tjeter") ? `Opsioni: ${value("tupana_tjeter")}` : "",
  ]);
  section("Organizimi", [
    values("organizator").length ? `Organizator: ${values("organizator").join(", ")}` : "",
    values("ftesa").length ? `Ftesa: ${values("ftesa").join(", ")}` : "",
    value("ftesa_sasi") ? `Sasia e ftesave: ${value("ftesa_sasi")}` : "",
  ]);

  if (value("vendndodhja_kanagjegji")) {
    section("Lokacioni i Kanagjegjit", [`Vendndodhja: ${value("vendndodhja_kanagjegji")}`]);
  }
  if (shenime) {
    lines.push("", `Shënime shtesë: ${shenime}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
});

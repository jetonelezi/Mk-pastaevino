const WHATSAPP_NUMBER = "38972722060";

const events = [
  { id: "martes", title: "Banketi" },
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

function dynamicField(name, placeholder) {
  return `
    <label class="dynamic-field">
      <input type="text" name="${name}" placeholder="${placeholder}" />
    </label>`;
}

function dynamicRecommendations(title, name, placeholder, initialCount = 1) {
  return `
    <div class="full-width dynamic-recommendations" data-dynamic-list="${name}">
      <span class="dynamic-title">${title}</span>
      ${Array.from({ length: initialCount }, () => dynamicField(name, placeholder)).join("")}
      <button type="button" class="add-option-btn" data-add-option="${name}">+ Shto një opsion tjetër</button>
    </div>`;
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
      <h4>Banketi</h4>
      <div class="package-fields">
        <div class="full-width dynamic-recommendations" data-dynamic-list="restorante">
          <span class="dynamic-title">Propozimi i sallës / restorantit</span>
          ${dynamicField("restorante", "Emri i restorantit ose sallës")}
          <button type="button" class="add-option-btn" data-add-option="restorante">+ Shto një opsion tjetër</button>
        </div>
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
        <label>
          Data
          <input type="date" name="nata_data" />
        </label>
        <label>
          Ora
          <input type="time" name="nata_ora" />
        </label>
        <label class="full-width">
          Zgjidhni vendin
          ${radioCards("vend_nate", ["Restorant", "Shtëpi"])}
        </label>
        ${textField("Vendndodhja e restorantit / shtëpisë", "vendndodhja_nates", "Shkruani adresën ose emrin e vendit", "full-width")}
      </div>
    </div>`;
}

function musicFields() {
  return `
    <div class="subsection">
      <h4>Muzika</h4>
      <div class="package-fields">
        ${dynamicRecommendations("Këngëtar - rekomandime", "kengetar", "Emri i këngëtarit")}
        ${dynamicRecommendations("DJ - rekomandime", "dj", "Emri i DJ-së")}
      </div>
    </div>`;
}

function dancerFields() {
  return `
    <div class="subsection">
      <h4>Valltarë</h4>
      ${dynamicRecommendations("Opsionet e valltarëve", "valltar", "Emri i valltarit", 3)}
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
        ${cameraField("🚁", "Dron", "dron")}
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
        ${choiceGrid("veturat", ["Vetura 1 - 100€", "Vetura 2 - 150€", "Vetura 3 - 200€", "Vetura 4 - 300€"], "radio")}
      </label>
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
      <h4>Të dhënat e eventit</h4>
      <div class="package-fields">
        <label>
          Data
          <input type="date" name="marja_data" />
        </label>
        <label>
          Ora
          <input type="time" name="marja_ora" />
        </label>
        ${textField("Vendndodhja e dhëndrit", "vendndodhja_dhendrit", "Shkruani adresën")}
        ${textField("Vendndodhja e nuses", "vendndodhja_nuses", "Shkruani adresën")}
      </div>
    </div>`;
}

function kanagjegjiFields() {
  return `
    <div class="subsection">
      <h4>Të dhënat e eventit</h4>
      <div class="package-fields">
        <label>
          Data
          <input type="date" name="kanagjegji_data" />
        </label>
        <label>
          Ora
          <input type="time" name="kanagjegji_ora" />
        </label>
        ${numberField("Numri i mysafirëve", "kanagjegji_mysafire", "P.sh. 100")}
        ${textField("Vendndodhja e eventit", "vendndodhja_kanagjegji", "Shkruani vendndodhjen", "full-width")}
      </div>
    </div>`;
}

function optionalEvent(title, name, content) {
  return `
    <div class="optional-event">
      <label class="optional-event-toggle">
        <input type="checkbox" name="${name}" value="Po" />
        <span><strong>${title}</strong></span>
      </label>
      <div class="optional-event-content">${content}</div>
    </div>`;
}

function buildEventFields(eventId) {
  activeEvent = eventId;
  let fields = eventIdentityFields();

  if (eventId === "martes") {
    fields += restaurantFields() + musicFields() + productionFields() + decorFields() + cakeFields() + carFields() +
      effectsFields(true) + organizerFields(true) + dancerFields();
    fields += optionalEvent(
      "Marja e Nuses",
      "include_marja",
      marjaFields() + musicFields() + productionFields() + decorFields() + effectsFields(false),
    );
    fields += optionalEvent(
      "Nata e Dhëndrrisë",
      "include_nata",
      nataLocationFields() + musicFields() + productionFields() + decorFields() +
        `<div class="subsection"><h4>Tupana</h4><div class="provider-heading company-only"><h4>Tupana_ime</h4></div>` +
        choiceGrid("tupana", ["Tupana 1", "Tupana 2", "Tjetër"]) +
        textField("Opsioni i Tupana", "tupana_tjeter", "Opsioni i dëshiruar", "full-width") + `</div>` +
        effectsFields(false),
    );
    fields += optionalEvent(
      "Kanagjegji i Nuses",
      "include_kanagjegji",
      kanagjegjiFields() + musicFields() + productionFields() + decorFields() + cakeFields() +
        effectsFields(true) + organizerFields(true) + dancerFields(),
    );
  } else if (eventId === "nata") {
    fields += nataLocationFields() + musicFields() + productionFields() + decorFields() +
      `<div class="subsection"><h4>Tupana</h4><div class="provider-heading company-only"><h4>Tupana_ime</h4></div>` +
      choiceGrid("tupana", ["Tupana 1", "Tupana 2", "Tjetër"]) +
      textField("Opsioni i Tupana", "tupana_tjeter", "Opsioni i dëshiruar", "full-width") + `</div>` +
      effectsFields(false);
  } else if (eventId === "marja") {
    fields += marjaFields() + musicFields() + productionFields() + decorFields() + effectsFields(false);
  } else if (eventId === "kanagjegji") {
    fields += kanagjegjiFields() +
      musicFields() + productionFields() + decorFields() + cakeFields() +
      effectsFields(true) + organizerFields(true) + dancerFields();
  } else {
    fields += restaurantFields();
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
  bookingPackages.innerHTML = `
    <section class="package-accordion open" data-package="${eventId}">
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

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-option]");
  if (!button) return;

  const name = button.dataset.addOption;
  const list = button.closest("[data-dynamic-list]");
  const field = document.createElement("label");
  field.className = "dynamic-field";

  const input = document.createElement("input");
  input.type = "text";
  input.name = name;
  input.placeholder =
    name === "restorante"
      ? "Emri i restorantit ose sallës"
      : name === "kengetar"
        ? "Emri i këngëtarit"
        : name === "dj"
          ? "Emri i DJ-së"
          : "Emri i valltarit";

  field.appendChild(input);
  list.insertBefore(field, button);
  input.focus();
});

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
    if (found.length) lines.push("", "-----------", label + ":", ...found.map((item) => `• ${item}`));
  };
  const eventTitle = events.find((item) => item.id === activeEvent)?.title || activeEvent;

  const emri = value("emri");
  const telefoni = value("telefoni");
  const shenime = value("shenime");
  const lines = [
    "Përshëndetje! Dëshiroj të kërkoj një ofertë për eventin tim.",
    "",
    `Emri dhe mbiemri: ${emri}`,
    `Numri i kontaktit: ${telefoni}`,
    `Lloji i eventit: ${eventTitle}`,
  ];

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
    value("mysafire_eventit") ? `Mysafirë: ${value("mysafire_eventit")}` : "",A
    value("data_banketit") ? `Data e banketit: ${value("data_banketit")}` : "",
    value("ora_banketit") ? `Ora e banketit: ${value("ora_banketit")}` : "",
  ]);
  if (activeEvent === "nata" || values("include_nata").length) {
    section("Nata e Dhëndrrisë", [
      value("nata_data") ? `Data: ${value("nata_data")}` : "",
      value("nata_ora") ? `Ora: ${value("nata_ora")}` : "",
      values("vend_nate").length ? `Zgjedhja: ${values("vend_nate").join(", ")}` : "",
      value("vendndodhja_nates") ? `Vendndodhja: ${value("vendndodhja_nates")}` : "",
    ]);
  }
  if (activeEvent === "marja" || values("include_marja").length) {
    section("Marja e Nuses", [
      value("marja_data") ? `Data: ${value("marja_data")}` : "",
      value("marja_ora") ? `Ora: ${value("marja_ora")}` : "",
      value("vendndodhja_dhendrit") ? `Dhëndri: ${value("vendndodhja_dhendrit")}` : "",
      value("vendndodhja_nuses") ? `Nusa: ${value("vendndodhja_nuses")}` : "",
    ]);
  }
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
    value("dron") && value("dron") !== "0" ? `Dron: ${value("dron")}` : "",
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
  section("Evente shtesë të zgjedhura", [
    values("include_marja").length ? "Marja e Nuses" : "",
    values("include_nata").length ? "Nata e Dhëndrrisë" : "",
    values("include_kanagjegji").length ? "Kanagjegji" : "",
  ]);
  section("Kanagjegji", [
    value("kanagjegji_data") ? `Data: ${value("kanagjegji_data")}` : "",
    value("kanagjegji_ora") ? `Ora: ${value("kanagjegji_ora")}` : "",
    value("kanagjegji_mysafire") ? `Mysafirë: ${value("kanagjegji_mysafire")}` : "",
  ]);
  if (shenime) {
    lines.push("", `Shënime shtesë: ${shenime}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
});

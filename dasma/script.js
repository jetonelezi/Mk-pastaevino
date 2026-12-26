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

function musicFields(prefix = "", includeDj = true) {
  return `
    <div class="subsection">
      <h4>Muzika</h4>
      <div class="package-fields">
        ${dynamicRecommendations("Këngëtar - rekomandime", `${prefix}kengetar`, "Emri i këngëtarit")}
        ${includeDj ? dynamicRecommendations("DJ - rekomandime", `${prefix}dj`, "Emri i DJ-së") : ""}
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

function productionFields(prefix = "") {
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
        ${cameraField("📷", "Foto-Aparat", `${prefix}foto_aparat`)}
        ${cameraField("🎥", "Kamer", `${prefix}kamer`)}
        ${cameraField("🏗️", "Kran", `${prefix}kran`)}
        ${cameraField("🧭", "Gimbal", `${prefix}gimbal`)}
        ${cameraField("🚁", "Dron", `${prefix}dron`)}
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

function decorFields(prefix = "") {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading">
        <img src="logo/472640366_17894728296158818_395438940033949233_n.jpg" alt="Kollonat Dekor" />
        <div><h4>Kollonat Dekor</h4><a href="https://www.instagram.com/kollonat_dekor/" target="_blank" rel="noopener noreferrer">Instagrami i Kollonat Dekor</a></div>
      </div>
      ${textField("Çfarë dëshironi për dekorin?", `${prefix}dekori_propozimi`, "Përshkruani stilin, ngjyrat dhe dekorin", "full-width")}
    </div>`;
}

function cakeFields(prefix = "") {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading company-only"><h4>Torta_ime</h4></div>
      ${radioCards(`${prefix}torta_deshira`, ["Po, dua tortë", "Jo, nuk dua tortë"])}
      ${textField("Çfarë dëshironi për tortën?", `${prefix}torta_propozimi`, "Përshkruani madhësinë, dizajnin dhe shijen", "full-width")}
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

function effectsFields(includeLaserAndFluska = true, prefix = "") {
  return `
    <div class="subsection provider-section">
      <div class="provider-heading company-only"><h4>Loar-events</h4></div>
      ${radioCards(`${prefix}efekte_deshira`, ["Po, dua efektet", "Jo, nuk dua efektet"])}
      <label class="full-width">
        Zgjidhni efektet
        ${choiceGrid(`${prefix}efekte`, includeLaserAndFluska ? ["Tym", "Laser", "Fluska"] : ["Zerime"])}
      </label>
      ${includeLaserAndFluska ? "" : textField("Shënim për zerimet", `${prefix}zerime_propozimi`, "Përshkruani zerimet që dëshironi", "full-width")}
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
    </div>
    ${carFields()}`;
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

function categoryNotes(label, name, placeholder) {
  return `
    <label class="full-width">
      ${label}
      <textarea name="${name}" rows="3" placeholder="${placeholder}"></textarea>
    </label>`;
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
    fields += restaurantFields() + musicFields() + productionFields() + decorFields() + cakeFields() +
      effectsFields(true) + organizerFields(true) + dancerFields() +
      categoryNotes("Shënime shtesë për Banketin", "banketi_shenime", "Shënime shtesë për banketin");
    fields += optionalEvent(
      "Marja e Nuses",
      "include_marja",
      marjaFields() + musicFields("marja_", false) + productionFields("marja_") + decorFields("marja_") +
        effectsFields(false, "marja_") +
        categoryNotes("Shënime shtesë për Marjen e Nuses", "marja_shenime", "Shënime shtesë për këtë event"),
    );
    fields += optionalEvent(
      "Nata e Dhëndrrisë",
      "include_nata",
      nataLocationFields() + musicFields("nata_", false) + productionFields("nata_") + decorFields("nata_") +
        `<div class="subsection"><h4>Tupana</h4><div class="provider-heading company-only"><h4>Tupana_ime</h4></div>` +
        radioCards("tupana", ["Po, dua Tupana", "Jo, nuk dua Tupana"]) + `</div>` +
        effectsFields(false, "nata_") +
        categoryNotes("Shënime shtesë për Natën e Dhëndrrisë", "nata_shenime", "Shënime shtesë për natën"),
    );
    fields += optionalEvent(
      "Kanagjegji i Nuses",
      "include_kanagjegji",
      kanagjegjiFields() + musicFields("kanagjegji_", false) + productionFields("kanagjegji_") + decorFields("kanagjegji_") + cakeFields("kanagjegji_") +
        effectsFields(true, "kanagjegji_") + organizerFields(true) + dancerFields() +
        categoryNotes("Shënime shtesë për Kanagjegjin", "kanagjegji_shenime", "Shënime shtesë për Kanagjegjin"),
    );
  } else if (eventId === "nata") {
    fields += nataLocationFields() + musicFields("nata_", false) + productionFields("nata_") + decorFields("nata_") +
      `<div class="subsection"><h4>Tupana</h4><div class="provider-heading company-only"><h4>Tupana_ime</h4></div>` +
      radioCards("tupana", ["Po, dua Tupana", "Jo, nuk dua Tupana"]) + `</div>` +
      effectsFields(false, "nata_") +
      categoryNotes("Shënime shtesë për Natën e Dhëndrrisë", "nata_shenime", "Shënime shtesë për natën");
  } else if (eventId === "marja") {
    fields += marjaFields() + musicFields("marja_", false) + productionFields("marja_") + decorFields("marja_") +
      effectsFields(false, "marja_") +
      categoryNotes("Shënime shtesë për Marjen e Nuses", "marja_shenime", "Shënime shtesë për këtë event");
  } else if (eventId === "kanagjegji") {
    fields += kanagjegjiFields() +
      musicFields("kanagjegji_", false) + productionFields("kanagjegji_") + decorFields("kanagjegji_") + cakeFields("kanagjegji_") +
      effectsFields(true, "kanagjegji_") + organizerFields(true) + dancerFields() +
      categoryNotes("Shënime shtesë për Kanagjegjin", "kanagjegji_shenime", "Shënime shtesë për Kanagjegjin");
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
    values("audienca").length ? `Eventi: ${values("audienca").join(", ")}` : "",
  ]);
  
  if (activeEvent === "martes" || ["fejes", "syneti", "babinja"].includes(activeEvent)) {
    section("Banketi", [
      value("data_banketit") ? `Data: ${value("data_banketit")}` : "",
      value("ora_banketit") ? `Ora: ${value("ora_banketit")}` : "",
      values("restorante").length ? `Opsionet e sallës:\n${values("restorante").map((item) => `• ${item}`).join("\n")}` : "",
      value("mysafire_eventit") ? `Mysafirë: ${value("mysafire_eventit")}` : "",
      values("kengetar").length ? `Këngëtarë:\n${values("kengetar").map((item) => `• ${item}`).join("\n")}` : "",
      values("dj").length ? `DJ:\n${values("dj").map((item) => `• ${item}`).join("\n")}` : "",
      value("foto_aparat") && value("foto_aparat") !== "0" ? `Foto-Aparat: ${value("foto_aparat")}` : "",
      value("kamer") && value("kamer") !== "0" ? `Kamer: ${value("kamer")}` : "",
      value("kran") && value("kran") !== "0" ? `Kran: ${value("kran")}` : "",
      value("gimbal") && value("gimbal") !== "0" ? `Gimbal: ${value("gimbal")}` : "",
      value("dron") && value("dron") !== "0" ? `Dron: ${value("dron")}` : "",
      value("dekori_propozimi") ? `Dekori: ${value("dekori_propozimi")}` : "",
      values("efekte_deshira").length ? `Efektet: ${values("efekte_deshira").join(", ")}` : "",
      values("efekte").length ? `Efekte:\n${values("efekte").map((item) => `• ${item}`).join("\n")}` : "",
      value("torta_propozimi") ? `Torta: ${value("torta_propozimi")}` : "",
      values("torta_deshira").length ? `Torta: ${values("torta_deshira").join(", ")}` : "",
      values("valltar").length ? `Valltarë:\n${values("valltar").map((item) => `• ${item}`).join("\n")}` : "",
      values("organizator").length ? `Organizator: ${values("organizator").join(", ")}` : "",
      values("ftesa").length ? `Ftesa: ${values("ftesa").join(", ")}` : "",
      value("ftesa_sasi") ? `Sasia e ftesave: ${value("ftesa_sasi")}` : "",
      value("banketi_shenime") ? `Shënime: ${value("banketi_shenime")}` : "",
    ]);
  }

  if (activeEvent === "marja" || values("include_marja").length) {
    section("Marja e Nuses", [
      value("marja_data") ? `Data: ${value("marja_data")}` : "",
      value("marja_ora") ? `Ora: ${value("marja_ora")}` : "",
      value("vendndodhja_dhendrit") ? `Vendndodhja e dhëndrit: ${value("vendndodhja_dhendrit")}` : "",
      value("vendndodhja_nuses") ? `Vendndodhja e nuses: ${value("vendndodhja_nuses")}` : "",
      values("veturat").length ? `Vetura: ${values("veturat").join(", ")}` : "",
      values("marja_kengetar").length ? `Këngëtarë:\n${values("marja_kengetar").map((item) => `• ${item}`).join("\n")}` : "",
      values("marja_dj").length ? `DJ:\n${values("marja_dj").map((item) => `• ${item}`).join("\n")}` : "",
      value("marja_foto_aparat") && value("marja_foto_aparat") !== "0" ? `Foto-Aparat: ${value("marja_foto_aparat")}` : "",
      value("marja_kamer") && value("marja_kamer") !== "0" ? `Kamer: ${value("marja_kamer")}` : "",
      value("marja_kran") && value("marja_kran") !== "0" ? `Kran: ${value("marja_kran")}` : "",
      value("marja_gimbal") && value("marja_gimbal") !== "0" ? `Gimbal: ${value("marja_gimbal")}` : "",
      value("marja_dron") && value("marja_dron") !== "0" ? `Dron: ${value("marja_dron")}` : "",
      value("marja_dekori_propozimi") ? `Dekori: ${value("marja_dekori_propozimi")}` : "",
      values("marja_efekte_deshira").length ? `Efektet: ${values("marja_efekte_deshira").join(", ")}` : "",
      values("marja_efekte").length ? `Efekte:\n${values("marja_efekte").map((item) => `• ${item}`).join("\n")}` : "",
      value("marja_shenime") ? `Shënime: ${value("marja_shenime")}` : "",
    ]);
  }

  if (activeEvent === "nata" || values("include_nata").length) {
    section("Nata e Dhëndrrisë", [
      value("nata_data") ? `Data: ${value("nata_data")}` : "",
      value("nata_ora") ? `Ora: ${value("nata_ora")}` : "",
      values("vend_nate").length ? `Vendndodhja: ${values("vend_nate").join(", ")}` : "",
      value("vendndodhja_nates") ? `Detajet e vendit: ${value("vendndodhja_nates")}` : "",
      values("nata_kengetar").length ? `Këngëtarë:\n${values("nata_kengetar").map((item) => `• ${item}`).join("\n")}` : "",
      values("nata_dj").length ? `DJ:\n${values("nata_dj").map((item) => `• ${item}`).join("\n")}` : "",
      value("nata_foto_aparat") && value("nata_foto_aparat") !== "0" ? `Foto-Aparat: ${value("nata_foto_aparat")}` : "",
      value("nata_kamer") && value("nata_kamer") !== "0" ? `Kamer: ${value("nata_kamer")}` : "",
      value("nata_kran") && value("nata_kran") !== "0" ? `Kran: ${value("nata_kran")}` : "",
      value("nata_gimbal") && value("nata_gimbal") !== "0" ? `Gimbal: ${value("nata_gimbal")}` : "",
      value("nata_dron") && value("nata_dron") !== "0" ? `Dron: ${value("nata_dron")}` : "",
      value("nata_dekori_propozimi") ? `Dekori: ${value("nata_dekori_propozimi")}` : "",
      values("tupana").length ? `Tupana: ${values("tupana").join(", ")}` : "",
      values("nata_efekte_deshira").length ? `Efektet: ${values("nata_efekte_deshira").join(", ")}` : "",
      values("nata_efekte").length ? `Efekte:\n${values("nata_efekte").map((item) => `• ${item}`).join("\n")}` : "",
      value("nata_shenime") ? `Shënime: ${value("nata_shenime")}` : "",
    ]);
  }

  if (activeEvent === "kanagjegji" || values("include_kanagjegji").length) {
    section("Kanagjegji", [
      value("kanagjegji_data") ? `Data: ${value("kanagjegji_data")}` : "",
      value("kanagjegji_ora") ? `Ora: ${value("kanagjegji_ora")}` : "",
      value("kanagjegji_mysafire") ? `Mysafirë: ${value("kanagjegji_mysafire")}` : "",
      value("vendndodhja_kanagjegji") ? `Vendndodhja: ${value("vendndodhja_kanagjegji")}` : "",
      values("kanagjegji_kengetar").length ? `Këngëtarë:\n${values("kanagjegji_kengetar").map((item) => `• ${item}`).join("\n")}` : "",
      values("kanagjegji_dj").length ? `DJ:\n${values("kanagjegji_dj").map((item) => `• ${item}`).join("\n")}` : "",
      value("kanagjegji_foto_aparat") && value("kanagjegji_foto_aparat") !== "0" ? `Foto-Aparat: ${value("kanagjegji_foto_aparat")}` : "",
      value("kanagjegji_kamer") && value("kanagjegji_kamer") !== "0" ? `Kamer: ${value("kanagjegji_kamer")}` : "",
      value("kanagjegji_kran") && value("kanagjegji_kran") !== "0" ? `Kran: ${value("kanagjegji_kran")}` : "",
      value("kanagjegji_gimbal") && value("kanagjegji_gimbal") !== "0" ? `Gimbal: ${value("kanagjegji_gimbal")}` : "",
      value("kanagjegji_dron") && value("kanagjegji_dron") !== "0" ? `Dron: ${value("kanagjegji_dron")}` : "",
      value("kanagjegji_dekori_propozimi") ? `Dekori: ${value("kanagjegji_dekori_propozimi")}` : "",
      value("kanagjegji_torta_propozimi") ? `Torta: ${value("kanagjegji_torta_propozimi")}` : "",
      values("kanagjegji_torta_deshira").length ? `Torta: ${values("kanagjegji_torta_deshira").join(", ")}` : "",
      values("kanagjegji_efekte_deshira").length ? `Efektet: ${values("kanagjegji_efekte_deshira").join(", ")}` : "",
      values("valltar").length ? `Valltarë:\n${values("valltar").map((item) => `• ${item}`).join("\n")}` : "",
      value("kanagjegji_shenime") ? `Shënime: ${value("kanagjegji_shenime")}` : "",
    ]);
  }
  if (shenime) {
    lines.push("", `Shënime shtesë: ${shenime}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
});

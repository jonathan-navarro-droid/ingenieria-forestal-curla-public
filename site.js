"use strict";

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const dark = document.body.dataset.theme !== "dark";
    document.body.dataset.theme = dark ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(dark));
  });
}

const menuToggle = document.querySelector(".preview-header .nav-toggle");
const menu = document.querySelector("#preview-menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("open", !expanded);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    }
  });
}

const experienceCards = [...document.querySelectorAll(".experience-tile")];
const experienceFilters = [...document.querySelectorAll("[data-experience-filter]")];

experienceFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.experienceFilter;
    experienceFilters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    experienceCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const librarySearch = document.querySelector("#library-search");
const libraryCards = [...document.querySelectorAll(".resource-card")];
const libraryCategories = [...document.querySelectorAll("[data-library-category]")];
const libraryEmpty = document.querySelector("#library-empty");
let selectedLibraryCategory = "all";

const filterLibrary = () => {
  const query = librarySearch.value.trim().toLocaleLowerCase("es");
  let visible = 0;
  libraryCards.forEach((card) => {
    const categoryMatches = selectedLibraryCategory === "all" || card.dataset.category.split(" ").includes(selectedLibraryCategory);
    const queryMatches = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("es").includes(query);
    const show = categoryMatches && queryMatches;
    card.hidden = !show;
    if (show) visible += 1;
  });
  libraryEmpty.hidden = visible > 0;
};

librarySearch.addEventListener("input", filterLibrary);
libraryCategories.forEach((button) => {
  button.addEventListener("click", () => {
    selectedLibraryCategory = button.dataset.libraryCategory;
    libraryCategories.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    filterLibrary();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    librarySearch.focus();
  }
});

const lightbox = document.querySelector("#preview-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.lightbox;
    lightboxImage.alt = button.dataset.alt;
    lightboxCaption.textContent = button.dataset.alt;
    lightbox.showModal();
  });
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const documentViewer = document.querySelector("#document-viewer");
const documentViewerFrame = document.querySelector("#document-viewer-frame");
const documentViewerTitle = document.querySelector("#document-viewer-title");
const documentViewerLink = document.querySelector("#document-viewer-link");

document.querySelectorAll("[data-document-viewer]").forEach((button) => {
  button.addEventListener("click", () => {
    documentViewerTitle.textContent = button.dataset.documentTitle;
    documentViewerFrame.title = `Vista previa de ${button.dataset.documentTitle}`;
    documentViewerFrame.src = button.dataset.documentViewer;
    documentViewerLink.href = button.dataset.documentViewer;
    documentViewer.showModal();
  });
});

documentViewer.addEventListener("close", () => {
  documentViewerFrame.src = "";
  documentViewerLink.removeAttribute("href");
});

documentViewer.addEventListener("click", (event) => {
  if (event.target === documentViewer) documentViewer.close();
});

const calculators = {
  basal(form) {
    const diameter = Number(form.elements.diameter.value) / 100;
    const stems = Number(form.elements.stems.value);
    const area = Math.PI * diameter ** 2 / 4 * stems;
    return `${area.toFixed(4)} m² de área basal total`;
  },
  volume(form) {
    const diameter = Number(form.elements.diameter.value) / 100;
    const length = Number(form.elements.height.value);
    const formFactor = Number(form.elements.formFactor.value);
    const volume = Math.PI * diameter ** 2 / 4 * length * formFactor;
    return `${volume.toFixed(4)} m³ estimados`;
  },
  slope(form) {
    const rise = Number(form.elements.rise.value);
    const run = Number(form.elements.run.value);
    const percent = rise / run * 100;
    const degrees = Math.atan(rise / run) * 180 / Math.PI;
    return `${percent.toFixed(2)} % · ${degrees.toFixed(2)}°`;
  },
  density(form) {
    const stems = Number(form.elements.stems.value);
    const area = Number(form.elements.area.value);
    return `${(stems * 10000 / area).toFixed(1)} árboles/ha`;
  }
};

document.querySelectorAll("[data-calculator]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const output = form.querySelector(".calc-result");
    if (!form.reportValidity()) return;

    const values = [...form.querySelectorAll("input")].map((input) => Number(input.value));
    if (values.some((value) => !Number.isFinite(value))) {
      output.value = "Revisa los valores ingresados.";
      output.dataset.state = "error";
      return;
    }

    output.value = calculators[form.dataset.calculator](form);
    delete output.dataset.state;
  });
});

const converterFactors = {
  "m-ft": { factor: 3.28084, from: "m", to: "pies" },
  "ha-ac": { factor: 2.47105, from: "ha", to: "acres" },
  "m3-ft3": { factor: 35.3147, from: "m³", to: "pies³" },
  "cm-in": { factor: 0.393701, from: "cm", to: "pulgadas" }
};
const convertValue = document.querySelector("#convert-value");
const convertUnit = document.querySelector("#convert-unit");
const convertResult = document.querySelector("#convert-result");

const updateConversion = () => {
  const value = Number(convertValue.value);
  if (!Number.isFinite(value)) {
    convertResult.value = "Ingresa un número válido.";
    return;
  }
  const conversion = converterFactors[convertUnit.value];
  convertResult.value = `${value} ${conversion.from} = ${(value * conversion.factor).toLocaleString("es-HN", { maximumFractionDigits: 4 })} ${conversion.to}`;
};

convertValue.addEventListener("input", updateConversion);
convertUnit.addEventListener("change", updateConversion);

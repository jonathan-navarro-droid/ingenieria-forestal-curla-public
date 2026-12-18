const year = document.querySelector("#year");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#menu-principal");
const gallery = document.querySelector("#vista-galeria");
const contactForm = document.querySelector("#formulario-contacto");
const formStatus = document.querySelector("#estado-formulario");
const shareButton = document.querySelector("#compartir-sitio");
const shareStatus = document.querySelector("#estado-compartir");
const imageViewer = document.querySelector("#visor-imagen");
const enlargedImage = document.querySelector("#imagen-ampliada");
const imageDescription = document.querySelector("#descripcion-imagen");

document.title = "Ingeniería Forestal CURLA";

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
      navToggle.focus();
    }
  });
}

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const observedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
      sectionLinks.forEach((link) => link.classList.remove("active"));
      return;
    }

    sectionLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

if (gallery && imageViewer && enlargedImage && imageDescription) {
  const openImage = (image) => {
    enlargedImage.src = image.currentSrc || image.src;
    enlargedImage.alt = image.alt;
    imageDescription.textContent = image.alt;
    imageViewer.showModal();
  };

  gallery.addEventListener("click", (event) => {
    const image = event.target.closest("img");
    if (image) openImage(image);
  });

  gallery.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("img")) {
      event.preventDefault();
      openImage(event.target);
    }
  });

  imageViewer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      imageViewer.close();
    }
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent = "Esta página no envía consultas. Usa el enlace al portal oficial de CURLA para contactar a la carrera.";
    contactForm.reset();
  });
}

if (shareButton && shareStatus) {
  shareButton.addEventListener("click", async () => {
    const shareUrl = window.location.href;

    const shareData = {
      title: "Ingeniería Forestal CURLA",
      text: "Sitio de Ingeniería Forestal CURLA",
      url: shareUrl
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        shareStatus.textContent = "Sitio compartido correctamente.";
      } catch (error) {
        if (error.name !== "AbortError") {
          shareStatus.textContent = `Dirección del sitio: ${shareUrl}`;
        }
      }
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        shareStatus.textContent = "Dirección copiada. Puedes enviarla a otro dispositivo.";
        return;
      } catch (error) {
        shareStatus.textContent = `Dirección del sitio: ${shareUrl}`;
      }
      return;
    }

    shareStatus.textContent = `Dirección del sitio: ${shareUrl}`;
  });
}

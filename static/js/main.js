const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navPanel = document.querySelector("[data-nav-panel]");
const langToggle = document.querySelector("[data-lang-toggle]");
const loader = document.querySelector("[data-loader]");
const doc = document.documentElement;

const translations = {
  es: {
    skip: "Saltar al contenido",
    nav: { home: "Inicio", distillery: "Destiladora", tours: "Tours", hotel: "Hotel", gallery: "Galeria", contact: "Contacto", reserve: "Reservar" },
    hero: {
      title: "Hacienda Destiladora El Imperio",
      ctaTours: "Ver tours",
      ctaHotel: "Ver habitaciones",
      statTours: "niveles de tour",
      statRooms: "habitaciones",
      statPlace: "corazon de Jalisco"
    },
    distillery: {
      kicker: "Destiladora",
      title: "Del campo de agave al ritual de la copa.",
      copy1: "En Hacienda Destiladora El Imperio, la visita se vive de cerca: hornos, piñas, molienda, fermentacion, alambiques y barricas se convierten en una ruta sensorial por el proceso del tequila.",
      copy2: "La experiencia combina tradicion, explicacion clara y un ambiente de hacienda mexicana. La fabrica abre de 10 am a 7 pm y los recorridos duran aproximadamente de 2 a 3 horas.",
      elevator: "La fabrica cuenta con elevador para una visita mas comoda.",
      step1: "Agave",
      step2: "Coccion",
      step3: "Destilacion",
      step4: "Cata"
    },
    tours: {
      kicker: "Tours",
      title: "Tres formas de vivir El Imperio.",
      t1: { level: "Esencial", title: "Ruta de Hacienda", copy: "Recorrido introductorio por la destiladora, historia del agave y degustacion guiada." },
      t2: { level: "Premium", title: "Cata El Imperio", copy: "Proceso completo, mesa de cata, explicacion de perfiles y atencion ideal para turistas." },
      t3: { level: "Reserva", title: "Barrica Privada", copy: "Una experiencia mas pausada para conocer maduracion, aromas de madera y selecciones especiales." }
    },
    advantages: {
      kicker: "Experiencia premium",
      title: "Todo listo para vivir Tequila con comodidad.",
      copy: "Una visita pensada para turistas, grupos y viajeros internacionales que buscan una experiencia clara, comoda y memorable en Jalisco.",
      a1: { title: "Atencion en ingles", copy: "Informacion por WhatsApp para visitantes internacionales y apoyo para coordinar recorridos en ingles." },
      a2: { title: "Fabrica con elevador", copy: "La fabrica cuenta con elevador para que el recorrido sea mas comodo durante la visita." },
      a3: { title: "Hotel con elevador", copy: "Hotel El Imperio ofrece una estancia practica y confortable a 5 minutos del centro de Tequila." },
      a4: { title: "Tour + hospedaje", copy: "Combina destiladora, cata y descanso en una sola visita para aprovechar mejor tu viaje." }
    },
    hotel: {
      kicker: "Hotel",
      title: "Hotel El Imperio",
      copy: "Disfruta del mejor confort y comodidad a 5 minutos del centro de Tequila, Jalisco. El hotel cuenta con elevador, atencion 24 horas y camas de gran comodidad para descansar como se debe en Tequila."
    },
    rooms: {
      single: "Sencilla", singleCopy: "Ideal para una estancia practica y confortable.",
      king: "Doble King", kingCopy: "Espacio comodo para descansar con amplitud.",
      triple: "Triple", tripleCopy: "Pensada para amigos o familia pequena.",
      quad: "Cuadruple", quadCopy: "Una solucion funcional para grupos.",
      family: "Familiar 5 personas", familyCopy: "Practica para viajar juntos sin complicaciones.",
      suite: "Suite El Imperio", suiteCopy: "La opcion especial para una visita memorable."
    },
    gallery: { title: "Agave, fuego, barrica y celebracion.", reelTitle: "Carrusel El Imperio" },
    faq: {
      kicker: "Preguntas frecuentes",
      title: "Antes de reservar tu visita.",
      copy: "Respuestas rapidas para planear recorridos, hotel, horarios, cotizaciones y atencion para turistas internacionales.",
      q1: "Hay recorridos en ingles?",
      a1: "Si. Hay informacion y recorridos en ingles para visitantes internacionales. Puedes solicitar detalles por WhatsApp.",
      q2: "Como reservo un tour por la fabrica?",
      a2: "Para fabrica y recorridos, comunicate al +52 374 100 9164. Las cotizaciones se manejan por WhatsApp.",
      q3: "La fabrica cuenta con elevador?",
      a3: "Si. La fabrica cuenta con elevador para que el recorrido sea mas comodo.",
      q4: "El hotel esta cerca del centro de Tequila?",
      a4: "Si. Hotel El Imperio esta a 5 minutos del centro de Tequila, Jalisco, y cuenta con elevador.",
      q5: "Que telefono uso para atencion en ingles?",
      a5: "Para atencion en ingles, escribe por WhatsApp al +52 1 374 101 1687.",
      q6: "Cuales son los horarios?",
      a6: "La fabrica atiende de 10 am a 7 pm. Hotel El Imperio opera las 24 horas.",
      q7: "Cuanto dura el recorrido?",
      a7: "El recorrido dura aproximadamente de 2 a 3 horas."
    },
    contact: {
      kicker: "Contacto",
      title: "Planea tu visita a Tequila.",
      copy: "Escribenos por WhatsApp para coordinar tours, disponibilidad del hotel y recomendaciones para tu viaje.",
      factoryTitle: "Fabrica",
      factoryCopy: "Informacion de fabrica y recorridos: +52 374 100 9164",
      hotelTitle: "Hotel",
      hotelCopy: "Hotel El Imperio: +52 1 374 117 8661",
      whatsappTitle: "WhatsApp",
      whatsappCopy: "Atencion en ingles: +52 1 374 101 1687",
      englishToursTitle: "Recorridos en ingles",
      englishToursCopy: "Tours y fabrica: +52 374 100 9164",
      mapFactory: "Mapa fabrica",
      mapHotel: "Mapa hotel"
    },
    footer: { copy: "Hacienda Destiladora El Imperio - Tequila, Jalisco, Mexico." }
  },
  en: {
    skip: "Skip to content",
    nav: { home: "Home", distillery: "Distillery", tours: "Tours", hotel: "Hotel", gallery: "Gallery", contact: "Contact", reserve: "Book" },
    hero: {
      title: "Hacienda Destiladora El Imperio",
      ctaTours: "View tours",
      ctaHotel: "View rooms",
      statTours: "tour levels",
      statRooms: "rooms",
      statPlace: "heart of Jalisco"
    },
    distillery: {
      kicker: "Distillery",
      title: "From the agave field to the ritual of the glass.",
      copy1: "At Hacienda Destiladora El Imperio, guests see the process up close: ovens, agave hearts, milling, fermentation, stills, and barrels become a sensory route through tequila making.",
      copy2: "The experience combines tradition, clear storytelling, and the atmosphere of a Mexican hacienda. The factory is open from 10 am to 7 pm and tours last approximately 2 to 3 hours.",
      elevator: "The factory has an elevator for a more comfortable visit.",
      step1: "Agave",
      step2: "Cooking",
      step3: "Distillation",
      step4: "Tasting"
    },
    tours: {
      kicker: "Tours",
      title: "Three ways to experience El Imperio.",
      t1: { level: "Essential", title: "Hacienda Route", copy: "An introductory walk through the distillery, agave history, and guided tasting." },
      t2: { level: "Premium", title: "El Imperio Tasting", copy: "The full process, tasting table, flavor profile guidance, and tourist-friendly attention." },
      t3: { level: "Reserve", title: "Private Barrel", copy: "A slower experience focused on maturation, wood aromas, and special selections." }
    },
    advantages: {
      kicker: "Premium experience",
      title: "Everything ready to enjoy Tequila comfortably.",
      copy: "A visit designed for tourists, groups, and international travelers looking for a clear, comfortable, memorable experience in Jalisco.",
      a1: { title: "English attention", copy: "WhatsApp information for international visitors and support to coordinate English tours." },
      a2: { title: "Factory elevator", copy: "The factory has an elevator to make the visit more comfortable." },
      a3: { title: "Hotel elevator", copy: "Hotel El Imperio offers a practical and comfortable stay 5 minutes from downtown Tequila." },
      a4: { title: "Tour + hotel", copy: "Combine distillery, tasting, and lodging in one visit to make the most of your trip." }
    },
    hotel: {
      kicker: "Hotel",
      title: "Hotel El Imperio",
      copy: "Enjoy comfort and convenience just 5 minutes from downtown Tequila, Jalisco. The hotel has an elevator, 24-hour service, and very comfortable beds for a proper rest in Tequila."
    },
    rooms: {
      single: "Single", singleCopy: "Ideal for a practical and comfortable stay.",
      king: "Double King", kingCopy: "A comfortable room with generous space to rest.",
      triple: "Triple", tripleCopy: "Designed for friends or a small family.",
      quad: "Quadruple", quadCopy: "A functional solution for groups.",
      family: "Family 5 Guests", familyCopy: "Practical for traveling together without complications.",
      suite: "El Imperio Suite", suiteCopy: "The special option for a memorable visit."
    },
    gallery: { title: "Agave, fire, barrel, and celebration.", reelTitle: "El Imperio Carousel" },
    faq: {
      kicker: "FAQ",
      title: "Before booking your visit.",
      copy: "Quick answers to plan tours, hotel stays, hours, quotes, and service for international travelers.",
      q1: "Are English tours available?",
      a1: "Yes. Information and English tours are available for international visitors. You can request details by WhatsApp.",
      q2: "How do I book a factory tour?",
      a2: "For factory and tour information, contact +52 374 100 9164. Quotes are handled by WhatsApp.",
      q3: "Does the factory have an elevator?",
      a3: "Yes. The factory has an elevator for a more comfortable visit.",
      q4: "Is the hotel close to downtown Tequila?",
      a4: "Yes. Hotel El Imperio is 5 minutes from downtown Tequila, Jalisco, and has an elevator.",
      q5: "Which number should I use for English attention?",
      a5: "For English attention, message us on WhatsApp at +52 1 374 101 1687.",
      q6: "What are the hours?",
      a6: "The factory is open from 10 am to 7 pm. Hotel El Imperio operates 24 hours.",
      q7: "How long does the tour last?",
      a7: "The tour lasts approximately 2 to 3 hours."
    },
    contact: {
      kicker: "Contact",
      title: "Plan your visit to Tequila.",
      copy: "Message us on WhatsApp to coordinate tours, hotel availability, and travel recommendations.",
      factoryTitle: "Factory",
      factoryCopy: "Factory and tour information: +52 374 100 9164",
      hotelTitle: "Hotel",
      hotelCopy: "Hotel El Imperio: +52 1 374 117 8661",
      whatsappTitle: "WhatsApp",
      whatsappCopy: "English attention: +52 1 374 101 1687",
      englishToursTitle: "English tours",
      englishToursCopy: "Tours and factory: +52 374 100 9164",
      mapFactory: "Factory map",
      mapHotel: "Hotel map"
    },
    footer: { copy: "Hacienda Destiladora El Imperio - Tequila, Jalisco, Mexico." }
  }
};

function getValue(path, lang) {
  return path.split(".").reduce((value, key) => value?.[key], translations[lang]);
}

function setLanguage(lang) {
  doc.lang = lang;
  doc.dataset.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getValue(element.dataset.i18n, lang);
    if (value) element.textContent = value;
  });
  if (langToggle) langToggle.textContent = lang === "es" ? "EN" : "ES";
  localStorage.setItem("imperio-lang", lang);
}

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  navPanel?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

navToggle?.addEventListener("click", () => {
  const isOpen = navPanel?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navPanel?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

langToggle?.addEventListener("click", () => {
  setLanguage(doc.dataset.lang === "es" ? "en" : "es");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: "0px 0px -40px" });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const galleryTrack = document.querySelector("[data-gallery-track]");
const moveGallery = (direction) => {
  if (!galleryTrack) return;
  const amount = Math.max(320, galleryTrack.clientWidth * 0.82);
  galleryTrack.scrollBy({ left: amount * direction, behavior: "smooth" });
};

document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => moveGallery(-1));
document.querySelector("[data-gallery-next]")?.addEventListener("click", () => moveGallery(1));

const lightbox = document.querySelector("[data-lightbox-modal]");
const lightboxImage = lightbox?.querySelector("img");

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = button.dataset.lightbox;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox?.classList.remove("is-open");
  lightbox?.setAttribute("aria-hidden", "true");
  if (lightboxImage) lightboxImage.src = "";
}

document.querySelector("[data-lightbox-close]")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeMenu();
  }
});

document.body.classList.add("is-loading");
window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.remove("is-loading");
    loader?.remove();
  }, 3400);
});

setLanguage(localStorage.getItem("imperio-lang") || "es");

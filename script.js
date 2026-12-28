const carouselSlides = {
  combustibles: [
    { file: "1.png", alt: "Portada sobre las alzas del combustible y su impacto en el costo de la vida." },
    { file: "2.png", alt: "Aumentos de gasolina y diésel, y su efecto en el precio de los combustibles." },
    { file: "3.png", alt: "Cómo el MEPCO amortigua las variaciones del precio internacional del petróleo." },
    { file: "4.png", alt: "Efecto del precio del diésel en el transporte, los alimentos y las empresas regionales." },
    { file: "5.png", alt: "Propuesta de tope al precio del combustible y estimaciones de impacto fiscal." },
    { file: "6.png", alt: "Críticas parlamentarias a la propuesta de limitar el alza de los combustibles." },
    { file: "7.png", alt: "Propuestas para proteger los hogares, el transporte y las regiones." },
    { file: "8.png", alt: "Movilización de transportistas en la Ruta 68 por el costo de los combustibles." },
    { file: "9.png", alt: "Indicadores de opinión pública y malestar asociado al costo de la vida." },
    { file: "10.webp", alt: "Cierre del análisis sobre combustibles y su impacto en la economía regional." },
  ],
  empleo: [
    { file: "01-portada.png", alt: "Portada del carrusel de empleo: Chile supera el millón de personas desocupadas." },
    { file: "02-desocupados.png", alt: "Lámina 2 del carrusel de empleo de Valparaíso y Chile." },
    { file: "03-tasa-mujeres.png", alt: "Desocupación de mujeres: 10,5% en Valparaíso frente a 9,3% en hombres." },
    { file: "04-jovenes.png", alt: "Desocupación juvenil de 23,5%, frente a una tasa nacional de 9,5%." },
    { file: "05-ocupados-informalidad.png", alt: "Ocupación informal: 26,4% total país, 28,2% mujeres y 25,1% hombres." },
    { file: "06-valparaiso.png", alt: "Desocupación de 9,9% en Valparaíso frente a 9,8% en el país." },
    { file: "07-valparaiso-mujeres-informalidad.png", alt: "Desocupación e informalidad en Valparaíso, desglosadas por sexo y comparadas con el país." },
    { file: "08-opinion-bencinazo-recortes.png", alt: "Lámina de opinión sobre el bencinazo y los recortes." },
    { file: "09-opinion-medidas.png", alt: "Lámina de opinión con propuestas de medidas." },
    { file: "10-cierre.png", alt: "Lámina de cierre del carrusel de empleo." },
  ],
  seguridad: [
    { file: "WhatsApp Image 2026-11-05 at 19.59.20.jpeg", alt: "Portada del carrusel del PNUD sobre miedo al delito en Chile." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.24.jpeg", alt: "El estudio del PNUD y las dimensiones emocional, cognitiva y conductual del miedo." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.28.jpeg", alt: "La percepción de aumento de la delincuencia y la victimización entre 2015 y 2025." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.34.jpeg", alt: "Evolución del riesgo percibido, la evitación de conductas y la sensación de inseguridad." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.36.jpeg", alt: "Comparación de seguridad percibida entre Chile y el mundo y conductas evitadas por temor." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.39.jpeg", alt: "Factores que explican el miedo al delito: barrio, percepción, edad y género." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.44.jpeg", alt: "Lámina 7 del carrusel del PNUD sobre miedo al delito." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.46.jpeg", alt: "Lámina 8 del carrusel del PNUD sobre miedo al delito." },
    { file: "WhatsApp Image 2026-11-05 at 19.59.52.jpeg", alt: "Propuestas para abordar el miedo al delito y fuente PNUD (2026)." },
  ],
};

const carouselPath = {
  combustibles: "Redes sociales/Carrusel 3/",
  empleo: "Redes sociales/Carrusel 1/",
  seguridad: "Redes sociales/Carrusel 2/",
};

const countdownStart = {
  year: 2026,
  month: 11,
  day: 23,
  hour: 0,
  minute: 0,
  second: 0,
  timeZone: "America/Santiago",
};

const countdownTarget = {
  year: 2027,
  month: 3,
  day: 11,
  hour: 0,
  minute: 0,
  second: 0,
  timeZone: "America/Santiago",
};

function getZonedTimestamp(target) {
  const targetAsUtc = Date.UTC(
    target.year,
    target.month - 1,
    target.day,
    target.hour,
    target.minute,
    target.second,
  );
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: target.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  let timestamp = targetAsUtc;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(timestamp))
        .filter((part) => part.type !== "literal")
        .map((part) => [part.type, Number(part.value)]),
    );
    const observedAsUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    );
    timestamp += targetAsUtc - observedAsUtc;
  }

  return timestamp;
}

const countdown = document.querySelector("[data-countdown]");

if (countdown) {
  const startTime = getZonedTimestamp(countdownStart);
  const deadline = getZonedTimestamp(countdownTarget);
  const totalWindow = Math.max(1, deadline - startTime);
  const countdownDays = countdown.querySelector("[data-countdown-days]");
  const countdownHours = countdown.querySelector("[data-countdown-hours]");
  const countdownMinutes = countdown.querySelector("[data-countdown-minutes]");
  const countdownSeconds = countdown.querySelector("[data-countdown-seconds]");
  const editorial = document.querySelector("[data-countdown-editorial]");
  const inlineDays = document.querySelector("[data-countdown-days-inline]");
  const inlineDaysWord = document.querySelector("[data-countdown-days-word]");
  const expiredMessage = countdown.querySelector("[data-countdown-expired]");
  const progressBar = document.querySelector("[data-countdown-progress-bar]");
  const progressFill = document.querySelector("[data-countdown-progress-fill]");
  const progressLabel = document.querySelector("[data-countdown-progress-label]");
  let countdownInterval = null;

  function updateProgress(now) {
    const rawPercent = ((now - startTime) / totalWindow) * 100;
    const clampedPercent = Math.min(100, Math.max(0, Math.round(rawPercent)));
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(clampedPercent));
    if (progressFill) progressFill.style.width = `${clampedPercent}%`;
    if (progressLabel) progressLabel.textContent = `${clampedPercent}% transcurrido`;
  }

  function updateCountdown() {
    const now = Date.now();
    const remaining = deadline - now;
    updateProgress(now);

    if (remaining <= 0) {
      if (countdownInterval !== null) window.clearInterval(countdownInterval);
      countdown.dataset.expired = "true";
      if (expiredMessage) expiredMessage.hidden = false;
      countdownDays.textContent = "0";
      countdownHours.textContent = "00";
      countdownMinutes.textContent = "00";
      countdownSeconds.textContent = "00";
      if (editorial) {
        editorial.textContent = "Se cumplió el plazo del 11 de marzo de 2027: revisemos los compromisos frente a los resultados.";
      }
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    countdownDays.textContent = String(days);
    countdownHours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    countdownMinutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    countdownSeconds.textContent = String(totalSeconds % 60).padStart(2, "0");
    if (inlineDays) inlineDays.textContent = String(days);
    if (inlineDaysWord) inlineDaysWord.textContent = days === 1 ? "día" : "días";
  }

  updateCountdown();
  if (Date.now() < deadline) countdownInterval = window.setInterval(updateCountdown, 1000);
}

const activitiesList = document.querySelector("#activities-list");
const activityEmbedObserver = new ResizeObserver((entries) => {
  entries.forEach((entry) => {
    const frame = entry.target.querySelector("iframe");
    const scale = Math.min(1, entry.contentRect.width / frame.width);
    frame.style.transform = `scale(${scale})`;
    entry.target.style.height = `${frame.height * scale}px`;
  });
});

function createActivityElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function appendActivitySection(parent, title) {
  const section = createActivityElement("section", "activity-media-section");
  section.append(createActivityElement("h4", "", title));
  const list = createActivityElement("div", "activity-media-grid");
  section.append(list);
  parent.append(section);
  return { section, list };
}

function addActivityEmptyMessage(section, message) {
  section.list.replaceChildren(createActivityElement("p", "activity-empty", message));
}

function createExternalLink(label, href) {
  const url = new URL(href, window.location.href);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new TypeError(`El enlace «${label}» debe usar HTTP o HTTPS.`);
  }

  const link = createActivityElement("a", "text-link", label);
  link.href = url.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createInstagramEmbed(embedUrl, title) {
  const url = new URL(embedUrl, window.location.href);
  if (url.protocol !== "https:" || url.hostname !== "www.instagram.com" || !url.pathname.endsWith("/embed/")) {
    throw new TypeError(`El embed «${title}» debe ser una URL HTTPS válida de Instagram.`);
  }

  const wrapper = createActivityElement("div", "activity-embed-wrapper");
  const frame = createActivityElement("iframe", "activity-embed");
  frame.src = url.href;
  frame.width = 540;
  frame.height = 900;
  frame.title = title;
  frame.loading = "lazy";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture";
  frame.allowFullscreen = true;
  wrapper.append(frame);
  activityEmbedObserver.observe(wrapper);
  return wrapper;
}

function renderActivities(activities) {
  if (!Array.isArray(activities)) {
    throw new TypeError("El archivo de actividades debe contener una lista.");
  }

  activitiesList.replaceChildren();

  if (activities.length === 0) {
    activitiesList.append(createActivityElement("p", "event-empty", "Aún no hay actividades para mostrar."));
    activitiesList.setAttribute("aria-busy", "false");
    return;
  }

  activities.forEach((activity) => {
    if (!Array.isArray(activity.photos) || !Array.isArray(activity.videos) || !Array.isArray(activity.press)) {
      throw new TypeError(`La ficha «${activity.title || activity.id}» debe incluir listas de fotos, videos y prensa.`);
    }

    const card = createActivityElement("article", "event-card launch-card");
    const content = createActivityElement("div", "event-content");
    const tags = createActivityElement("div", "event-tags");
    tags.append(createActivityElement("span", "", activity.category || "Actividad"));
    content.append(tags, createActivityElement("h3", "", activity.title));
    content.append(createActivityElement("p", "activity-description", activity.description || ""));

    const details = createActivityElement("dl", "event-details");
    const dateLabel = createActivityElement("dt", "", "Fecha");
    const dateValue = createActivityElement("dd");
    if (activity.date) {
      const time = createActivityElement("time", "", new Date(`${activity.date}T12:00:00`).toLocaleDateString("es-CL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "America/Santiago",
      }));
      time.dateTime = activity.date;
      dateValue.append(time);
    } else {
      dateValue.textContent = "Por confirmar";
    }
    details.append(dateLabel, dateValue);
    if (activity.time) {
      details.append(
        createActivityElement("dt", "", "Hora"),
        createActivityElement("dd", "", `${activity.time} · hora de Chile`),
      );
    }
    const locationLabel = createActivityElement("dt", "", "Lugar");
    const locationValue = createActivityElement("dd", "", activity.location || "Por confirmar");
    details.append(locationLabel, locationValue);
    content.append(details);

    const photos = appendActivitySection(content, "Galería de fotos");
    if (activity.photos.length) {
      photos.list.classList.add("activity-photo-grid");
      activity.photos.forEach((photo) => {
        const button = createActivityElement("button", "activity-photo-button");
        button.type = "button";
        button.dataset.lightboxSrc = photo.src;
        button.dataset.lightboxAlt = photo.alt || photo.caption || activity.title;
        const image = createActivityElement("img");
        image.src = photo.src;
        image.alt = photo.alt || photo.caption || activity.title;
        image.loading = "lazy";
        image.decoding = "async";
        button.append(image);
        if (photo.caption) button.append(createActivityElement("span", "", photo.caption));
        photos.list.append(button);
      });
    }
    if (activity.photoGallery) {
      const galleryEmbed = createActivityElement("div", "activity-media-grid activity-media-grid--embed");
      galleryEmbed.append(createInstagramEmbed(activity.photoGallery.embedUrl, activity.photoGallery.title || activity.title));
      galleryEmbed.append(createExternalLink("Abrir carrusel completo en Instagram ↗", activity.photoGallery.url));
      photos.section.append(galleryEmbed);
    } else if (!activity.photos.length) {
      addActivityEmptyMessage(photos, "Fotografías pendientes de publicación.");
    }

    const videos = appendActivitySection(content, "Videos");
    if (activity.videos.length) {
      activity.videos.forEach((video) => {
        const item = createActivityElement("div", "activity-video");
        const title = video.title || `Video del ${activity.title}`;
        if (video.embedUrl) {
          item.append(createInstagramEmbed(video.embedUrl, title));
        } else if (video.src) {
          const player = createActivityElement("video");
          player.controls = true;
          player.preload = "metadata";
          player.src = video.src;
          if (video.poster) player.poster = video.poster;
          player.setAttribute("aria-label", title);
          const fallback = createActivityElement("p", "activity-empty", "Este video aún no está disponible. Intenta nuevamente más tarde.");
          fallback.hidden = true;
          player.addEventListener("error", () => {
            player.hidden = true;
            fallback.hidden = false;
          });
          item.append(player, fallback);
        } else {
          item.append(createActivityElement("p", "activity-empty", "El video se consulta en su publicación original."));
        }

        item.append(createActivityElement("p", "activity-caption", title));
        if (video.url) item.append(createExternalLink("Abrir video original ↗", video.url));
        videos.list.append(item);
      });
    } else {
      addActivityEmptyMessage(videos, "Videos pendientes de publicación.");
    }

    const press = appendActivitySection(content, "Notas de prensa");
    if (activity.press.length) {
      const list = createActivityElement("ul", "press-list");
      activity.press.forEach((note) => {
        const item = createActivityElement("li", "press-item");
        const meta = createActivityElement("p", "press-meta", `${note.medium || "Medio por confirmar"} · ${note.date || "Fecha por confirmar"}`);
        const link = createExternalLink(note.title, note.url);
        item.append(meta, link, createActivityElement("p", "press-excerpt", note.excerpt || ""));
        list.append(item);
      });
      press.list.append(list);
    } else {
      addActivityEmptyMessage(press, "Notas de prensa pendientes de publicación.");
    }

    card.append(content);
    activitiesList.append(card);
  });
  activitiesList.setAttribute("aria-busy", "false");
}

if (activitiesList) {
  fetch("data/actividades.json")
    .then((response) => {
      if (!response.ok) throw new Error(`No se pudo cargar actividades (HTTP ${response.status}).`);
      return response.json();
    })
    .then(renderActivities)
    .catch((error) => {
      console.error("Error al cargar las actividades:", error);
      activitiesList.replaceChildren(createActivityElement(
        "p",
        "event-empty",
        "No se pudieron cargar las actividades. Revisa data/actividades.json e inténtalo nuevamente.",
      ));
      activitiesList.setAttribute("aria-busy", "false");
    });
}

const lightbox = document.querySelector("#activity-lightbox");
const lightboxImage = lightbox.querySelector("[data-lightbox-image]");
const lightboxCaption = lightbox.querySelector("[data-lightbox-caption]");

activitiesList.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-lightbox-src]");
  if (!trigger) return;

  lightboxImage.src = trigger.dataset.lightboxSrc;
  lightboxImage.alt = trigger.dataset.lightboxAlt;
  lightboxCaption.textContent = trigger.dataset.lightboxAlt;
  lightbox.showModal();
  lightbox.querySelector("[data-lightbox-close]").focus();
});

lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = carouselSlides[carousel.dataset.carousel];
  if (!slides) return;

  const image = carousel.querySelector("[data-carousel-image]");
  const caption = carousel.querySelector("[data-carousel-caption]");
  const status = carousel.querySelector("[data-carousel-status]");
  const openLink = carousel.querySelector("[data-carousel-open]");
  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    const source = `${carouselPath[carousel.dataset.carousel]}${slide.file}`;
    image.src = encodeURI(source);
    image.alt = slide.alt;
    caption.textContent = `Lámina ${currentIndex + 1} de ${slides.length}: ${slide.alt}`;
    status.textContent = `Lámina ${currentIndex + 1} de ${slides.length}`;
    openLink.href = encodeURI(source);
  }

  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });
  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });
});

let dialogOpener = null;

document.querySelectorAll("[data-dialog-open]").forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.dialogOpen);
  if (!dialog) return;

  trigger.addEventListener("click", () => {
    dialogOpener = trigger;
    dialog.showModal();
    dialog.querySelector("[data-dialog-close]").focus();
  });
});

document.querySelectorAll(".info-dialog").forEach((dialog) => {
  dialog.querySelector("[data-dialog-close]").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialogOpener?.focus();
    dialogOpener = null;
  });
});

const contactForm = document.querySelector("#contact-form");
const contactFormNotice = document.querySelector("#contact-form-notice");
const contactSubmitButton = contactForm.querySelector('button[type="submit"]');
const contactRequestIdInput = contactForm.querySelector("#contact-request-id");
const contactResponseFrame = document.querySelector("#contact-response-frame");
const contactEndpoint = contactForm.dataset.endpoint.trim();
const contactEndpointIsConfigured = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(contactEndpoint);
let pendingContactRequestId = null;
let contactResponseTimer = null;

contactSubmitButton.disabled = !contactEndpointIsConfigured;

if (contactEndpointIsConfigured) {
  contactForm.action = contactEndpoint;
  contactSubmitButton.textContent = "Enviar consulta";
  contactFormNotice.dataset.state = "ready";
  contactFormNotice.textContent = "Tus datos se enviarán a la hoja de Contactos para responder a esta consulta.";
}

function createContactRequestId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactEndpointIsConfigured) {
    contactFormNotice.dataset.state = "error";
    contactFormNotice.textContent = "El formulario todavía no está conectado a Google Sheets; tus datos no se enviaron.";
    return;
  }

  const requestId = createContactRequestId();
  pendingContactRequestId = requestId;
  contactRequestIdInput.value = requestId;
  contactSubmitButton.disabled = true;
  contactSubmitButton.textContent = "Enviando...";
  contactFormNotice.dataset.state = "pending";
  contactFormNotice.textContent = "Enviando tu consulta...";

  contactResponseTimer = window.setTimeout(() => {
    if (pendingContactRequestId !== requestId) return;

    pendingContactRequestId = null;
    contactSubmitButton.disabled = false;
    contactSubmitButton.textContent = "Enviar consulta";
    contactFormNotice.dataset.state = "error";
    contactFormNotice.textContent = "No recibimos confirmación del envío. No podemos verificar si se guardó; antes de reenviar, contáctanos por Instagram para evitar duplicados.";
  }, 15000);

  HTMLFormElement.prototype.submit.call(contactForm);
});

window.addEventListener("message", (event) => {
  const isGoogleOrigin = event.origin === "https://script.google.com" ||
    event.origin.endsWith(".googleusercontent.com");

  if (
    !isGoogleOrigin ||
    !pendingContactRequestId ||
    !event.data ||
    event.data.type !== "contenido-publico-contact-response" ||
    event.data.requestId !== pendingContactRequestId
  ) {
    return;
  }

  window.clearTimeout(contactResponseTimer);
  contactResponseTimer = null;
  pendingContactRequestId = null;
  contactSubmitButton.disabled = false;
  contactSubmitButton.textContent = "Enviar consulta";

  if (event.data.ok) {
    contactForm.reset();
    contactFormNotice.dataset.state = "success";
    contactFormNotice.textContent = event.data.message || "Recibimos tu consulta. Gracias.";
    return;
  }

  contactFormNotice.dataset.state = "error";
  contactFormNotice.textContent = event.data.message || "No se pudo procesar la consulta. Inténtalo nuevamente.";
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");

function closeMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  siteNavigation.classList.remove("is-open");
  if (returnFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  siteNavigation.classList.toggle("is-open", !isExpanded);
});

siteNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu({ returnFocus: true });
    return;
  }

  document.querySelector("dialog[open]")?.close();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

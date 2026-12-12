(() => {
  "use strict";

  const site = window.gepiclub;
  const trips = window.gepiclubCatalog;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const select = (name) => document.querySelector(name);
  const image = (filename) => `assets/images/${filename}`;
  const catalogImage = (filename) => `assets/${filename}`;
  const whatsAppLink = (message) => `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
  const safe = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character]));
  const country = (id) => trips.countries.find((item) => item.id === id);
  const packageById = (id) => trips.packages.find((item) => item.id === id);
  const featured = () => trips.featured.map(packageById);
  const normalized = (value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
  const destinationPath = (id) => `destinos/${id}/${location.protocol === "file:" ? "index.html" : ""}`;

  function localLink(path, values = {}) {
    const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
    const suffix = query.toString();
    return suffix ? `${path}?${suffix}` : path;
  }

  function readTravelParams() {
    return Object.fromEntries(["origen", "salida", "regreso", "personas"].map((name) => [name, params.get(name) || ""]));
  }

  function renderNavigation() {
    const entries = [
      ["home", "index.html", "Inicio"],
      ["packages", "paquetes.html", "Paquetes"],
      ["promotions", "promociones.html", "Promociones"],
      ["services", "servicios.html", "Servicios"],
      ["guide", "informacion.html", "Información de viaje"],
      ["contact", "contacto.html", "Contáctanos"],
    ];
    const pageForNav = { detail: "packages", country: "destinations" }[page] || page;
    const anchor = ([id, url, name]) => `<a href="${url}"${pageForNav === id ? ' aria-current="page"' : ""}>${name}</a>`;
    const brand = `<a class="brand" href="index.html" aria-label="Inicio de Viajes Gepiclub">
      <img class="brand-logo" src="${image("gepiclub-simbolo.png")}" alt="" width="48" height="48">
      <span class="brand-name">Gepiclub <small>Viajes</small></span>
    </a>`;
    const advisor = ["contact", "complaints"].includes(page) ? "" : `
      <div class="advisor-widget">
        <button class="advisor-toggle" type="button" aria-expanded="false" aria-controls="asesoria-viaje" aria-label="Cotizar por WhatsApp">
          <span class="advisor-avatar"><img src="${image("advisor.jpg")}" alt="" width="60" height="60"></span>
          <span class="advisor-whatsapp"><img class="whatsapp-icon" src="${image("whatsapp.png")}" alt="" width="15" height="15"></span>
        </button>
        <section class="advisor-panel" id="asesoria-viaje" aria-labelledby="asesoria-titulo" hidden>
          <button class="advisor-close" type="button" aria-label="Cerrar asesoría">×</button>
          <div class="advisor-header">
            <span class="advisor-avatar"><img src="${image("advisor.jpg")}" alt="" width="46" height="46"></span>
            <div><h2 id="asesoria-titulo">Asesoría de viajes</h2><p>Viajes Gepiclub</p></div>
          </div>
          <p class="advisor-message">¡Hola! Cuéntanos a dónde quieres viajar y te ayudamos con tu cotización.</p>
          <a class="button button-whatsapp" href="${whatsAppLink("Hola, quisiera cotizar un viaje con Viajes Gepiclub.")}" target="_blank" rel="noopener noreferrer">
            <img class="whatsapp-icon" src="${image("whatsapp.png")}" alt="" width="18" height="18"> Chatear por WhatsApp
          </a>
        </section>
      </div>`;

    select("#encabezado").innerHTML = `<header class="site-header">
      <div class="shell header-inner">
        ${brand}
        <button class="menu-toggle" type="button" aria-controls="nav-principal" aria-expanded="false">Menú</button>
        <nav id="nav-principal" class="nav" aria-label="Navegación principal">
          ${anchor(entries[0])}
          <details>
            <summary${pageForNav === "destinations" ? ' aria-current="page"' : ""}>Destinos</summary>
            <div class="nav-dropdown">
              <a href="destinos.html">Todos los destinos</a>
              ${trips.destinations.filter((item) => item.menu).map((item) =>
                `<a href="${destinationPath(item.id)}"${document.body.dataset.country === item.id ? ' aria-current="page"' : ""}>${safe(item.name)}</a>`
              ).join("")}
            </div>
          </details>
          ${entries.slice(1).map(anchor).join("")}
        </nav>
        <a class="button button-pink header-quote" href="contacto.html">Cotiza tu viaje</a>
      </div>
    </header>`;

    const menu = select(".menu-toggle");
    const nav = select("#nav-principal");
    menu.addEventListener("click", () => {
      menu.setAttribute("aria-expanded", String(nav.classList.toggle("is-open")));
    });
    nav.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    });

    select("#pie").innerHTML = `<footer class="site-footer">
      <div class="shell">
        <div class="footer-inner">
          <div class="footer-intro">${brand}<p>Paquetes, vuelos, alojamiento y asesoría para organizar tu viaje.</p></div>
          <nav class="footer-links" aria-label="Enlaces del sitio">
            <h2>Explora</h2>
            <a href="destinos.html">Destinos</a>
            <a href="paquetes.html">Paquetes</a>
            <a href="informacion.html">Información de viaje</a>
          </nav>
          <div class="footer-links">
            <h2>Contacto</h2>
            <a href="contacto.html">Prepara una cotización</a>
            <a href="tel:+${site.phone}">${site.phoneDisplay}</a>
            <a href="${site.hotelPortal}" target="_blank" rel="noopener noreferrer">GEPI Digital Club</a>
            <a class="footer-book" href="libro-de-reclamaciones.html"${page === "complaints" ? ' aria-current="page"' : ""}>Libro de Reclamaciones</a>
          </div>
        </div>
        <p class="footer-note">Viajes Gepiclub · Lima, Perú</p>
      </div>
    </footer>
    ${advisor}`;
  }

  function initializeAdvisor() {
    const widget = select(".advisor-widget");
    if (!widget) return;

    const toggle = widget.querySelector(".advisor-toggle");
    const panel = widget.querySelector(".advisor-panel");
    const close = widget.querySelector(".advisor-close");

    function setOpen(open, focus) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (focus) (open ? close : toggle).focus();
    }

    toggle.addEventListener("click", () => setOpen(panel.hidden, true));
    close.addEventListener("click", () => setOpen(false, true));
    document.addEventListener("keydown", (event) => {
      if (!panel.hidden && event.key === "Escape") setOpen(false, widget.contains(document.activeElement));
    });
    document.addEventListener("click", (event) => {
      if (!panel.hidden && !widget.contains(event.target)) setOpen(false, widget.contains(document.activeElement));
    });
  }

  function tripCard(trip, travel = {}) {
    const url = localLink(`paquetes/${trip.id}.html`, travel);
    return `<article class="card">
      <img class="card-photo" src="${safe(catalogImage(trip.image))}" alt="${safe(trip.imageAlt)}" loading="lazy" width="480" height="290">
      <div class="card-body">
        <p class="trip-meta">${safe(trip.countries.join(" · "))} · ${safe(trip.duration)}</p>
        <h3>${safe(trip.name)}</h3>
        <p>${safe(trip.summary)}</p>
        <a class="text-link" href="${safe(url)}" aria-label="Ver paquete ${safe(trip.name)}">Ver paquete</a>
      </div>
    </article>`;
  }

  function destinationCard(item) {
    return `<a class="destination-card" href="${destinationPath(item.id)}">
      <img src="${safe(catalogImage(item.image))}" alt="" loading="lazy" width="480" height="480">
      <div class="destination-text"><h3>${safe(item.name)}</h3><p>${safe(item.note)}</p></div>
    </a>`;
  }

  function setDates(form) {
    const { salida, regreso } = form.elements;
    if (!salida || !regreso) return;

    function validate() {
      regreso.min = salida.value;
      const invalid = regreso.value && salida.value && regreso.value < salida.value;
      regreso.setCustomValidity(invalid ? "El regreso debe ser el mismo día o posterior a la salida." : "");
    }

    salida.addEventListener("input", validate);
    regreso.addEventListener("input", validate);
    form.addEventListener("submit", validate);
    validate();
  }

  function home() {
    select("#servicios-destacados").innerHTML = site.services.map((service) => `<article class="card">
      <img class="card-photo" src="${image(service.image)}" alt="" loading="lazy" width="480" height="290">
      <div class="card-body"><h3>${safe(service.name)}</h3><p>${safe(service.summary)}</p>
      <a class="text-link" href="servicios.html#${service.id}" aria-label="Ver servicio ${safe(service.name)}">Ver servicio</a></div>
    </article>`).join("");
    select("#inicio-paquetes").innerHTML = featured().map((trip) => tripCard(trip)).join("");
    select("#inicio-destinos").innerHTML = trips.destinations.filter((item) => item.featured).map(destinationCard).join("");
    setupFeatureRails();
    homeTrust();
    select("#compartir-experiencia").href = whatsAppLink("Hola, Gepiclub. Quisiera compartir mi experiencia de viaje con ustedes.");

    const firstPhoto = select(".hero-photo");
    const photos = site.slides.map(({ image: filename }, index) => {
      if (index === 0) return firstPhoto;
      const photo = new Image();
      photo.className = "hero-photo";
      photo.alt = "";
      photo.fetchPriority = "low";
      photo.src = image(filename);
      firstPhoto.before(photo);
      return photo;
    });
    const caption = select("#hero-caption");
    const slideButtons = document.querySelectorAll("[data-slide]");
    let currentSlide = 0;
    let request = 0;

    for (const button of slideButtons) {
      button.addEventListener("click", async () => {
        const nextSlide = Number(button.dataset.slide);
        const nextPhoto = photos[nextSlide];
        const selection = ++request;
        if (nextSlide === currentSlide) return;
        try {
          await nextPhoto.decode();
        } catch {
          return;
        }
        if (selection !== request) return;

        for (const photo of photos) photo.classList.remove("is-previous");
        photos[currentSlide].classList.replace("is-current", "is-previous");
        nextPhoto.classList.add("is-current");
        currentSlide = nextSlide;
        caption.textContent = site.slides[currentSlide].place;
        for (const control of slideButtons) control.setAttribute("aria-pressed", String(control === button));
      });
    }
    const search = select("#buscador");
    setDates(search);
    search.addEventListener("submit", (event) => {
      const values = new FormData(search);
      const destination = values.get("destino");
      if (!destination || country(destination)) return;
      event.preventDefault();
      values.delete("destino");
      location.assign(localLink(destinationPath(destination), Object.fromEntries(values)));
    });
  }

  function setupFeatureRails() {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    for (const section of document.querySelectorAll("[data-feature-section]")) {
      const rail = section.querySelector(".feature-rail");
      const [first, second] = rail.children;
      if (!second) continue;

      const controls = section.querySelector(".feature-controls");
      const [previous, next] = controls.querySelectorAll("[data-step]");

      function updateControls() {
        previous.setAttribute("aria-disabled", String(rail.scrollLeft <= 1));
        next.setAttribute("aria-disabled", String(rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1));
      }

      for (const button of [previous, next]) {
        button.addEventListener("click", () => {
          if (button.getAttribute("aria-disabled") === "true") return;
          const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
          rail.scrollBy({
            left: Number(button.dataset.step) * distance,
            behavior: reducedMotion.matches ? "auto" : "smooth",
          });
        });
      }

      rail.addEventListener("scroll", updateControls, { passive: true });
      if ("ResizeObserver" in window) new ResizeObserver(updateControls).observe(rail);
      updateControls();
      controls.hidden = false;
    }
  }

  function homeTrust() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const metrics = select("#indicadores-viaje");
    const counters = [...metrics.querySelectorAll("[data-count-up]")].map((node) => {
      const label = node.textContent.trim();
      const amount = Number.parseInt(label, 10);
      const suffix = label.slice(String(amount).length);
      const readable = document.createElement("span");
      readable.className = "trust-number-label";
      readable.textContent = label;
      const visible = document.createElement("span");
      visible.setAttribute("aria-hidden", "true");
      visible.textContent = label;
      node.replaceChildren(readable, visible);
      return { amount, suffix, visible };
    });

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let started;
      function tick(time) {
        started ??= time;
        const progress = Math.min((time - started) / 900, 1);
        const position = 1 - (1 - progress) ** 3;
        for (const { amount, suffix, visible } of counters) {
          visible.textContent = Math.round(amount * position) + suffix;
        }
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: .2 });
    observer.observe(metrics);
  }

  function destinations() {
    const regions = new Set(trips.destinations.map((item) => item.region));
    select("#todos-destinos").innerHTML = [...regions].map((region, index) => {
      const cards = trips.destinations.filter((item) => item.region === region).map(destinationCard).join("");
      return `<section class="section" aria-labelledby="destinos-region-${index}">
        <div class="section-head"><h2 id="destinos-region-${index}">${safe(region)}</h2></div>
        <div class="destination-grid">${cards}</div>
      </section>`;
    }).join("");
  }

  function countryGuide() {
    const id = document.body.dataset.country;
    const circuits = select("#circuitos-destino");
    if (circuits) {
      const related = trips.packages.filter((trip) => trip.countryIds.includes(id));
      const preferred = related.sort((first, second) => first.countryIds.length - second.countryIds.length);
      circuits.innerHTML = preferred.slice(0, 4).map((trip) => tripCard(trip)).join("");
    }
    for (const link of document.querySelectorAll("[data-destination-jump]")) {
      link.href = location.href.split("#")[0] + new URL(link.href).hash;
    }
    const travel = readTravelParams();
    for (const link of document.querySelectorAll("[data-destination-quote]")) {
      const service = new URL(link.href).searchParams.get("servicio");
      link.href = localLink("contacto.html", { servicio: service, ...travel });
    }
  }

  function revealSections() {
    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll([
      ".section-head", ".service-grid > .card", ".trip-grid:not(#catalogo) > .card", ".feature-rail > .card",
      ".destination-card", ".story > *", ".filter-bar", ".service-line",
      ".faq > details", ".contact-grid > *", ".package-figure", ".package-aside", ".package-hotels",
      ".guide-grid > article", ".guide-tip-list > li", ".guide-aside", ".claim-layout > *",
      ".country-gallery > figure",
    ].join(", "));

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("motion-entered");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -7% 0px" });
    for (const target of targets) observer.observe(target);
  }

  function catalog() {
    const pageSize = 12;
    const container = select("#catalogo");
    const filter = select("#filtro-destino");
    const search = select("#busqueda-catalogo");
    const status = select("#resultado-filtros");
    const regions = select("#filtros-region");
    const pagination = select("#paginacion-catalogo");
    const previous = select("#anterior-catalogo");
    const next = select("#siguiente-catalogo");
    const pageNumber = select("#pagina-catalogo");
    const travel = readTravelParams();
    let region = trips.regions.find((item) => item.id === params.get("region"))?.id || "";
    let currentPage = 1;
    filter.value = country(params.get("destino"))?.id || "";
    search.value = (params.get("q") || "").slice(0, 100);
    const searchable = trips.packages.map((trip) => ({
      trip, words: normalized([trip.name, ...trip.countries, ...trip.stops].join(" ")),
    }));
    regions.innerHTML = [{ id: "", name: "Todos" }, ...trips.regions].map((item) =>
      `<button type="button" class="chip" data-region="${item.id}" aria-pressed="false">${safe(item.name)}</button>`
    ).join("");

    function render() {
      const keywords = normalized(search.value).split(/\s+/).filter(Boolean);
      const results = searchable.filter(({ trip, words }) =>
        (!filter.value || trip.countryIds.includes(filter.value)) &&
        (!region || trip.regions.includes(region)) &&
        keywords.every((keyword) => words.includes(keyword))
      ).map(({ trip }) => trip);
      const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
      currentPage = Math.min(currentPage, totalPages);
      const start = (currentPage - 1) * pageSize;
      const end = Math.min(start + pageSize, results.length);
      for (const button of regions.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.dataset.region === region));
      }
      const count = `${results.length} ${results.length === 1 ? "paquete encontrado" : "paquetes encontrados"}`;
      status.textContent = totalPages > 1 ? `${count} · mostrando ${start + 1} a ${end}` : count;
      container.innerHTML = results.length
        ? results.slice(start, end).map((trip) => tripCard(trip, travel)).join("")
        : '<div class="empty"><p>Prueba con otra palabra, región o país.</p><a class="text-link" href="contacto.html">Preparar un viaje a medida</a></div>';
      pagination.hidden = totalPages < 2;
      pageNumber.textContent = `Página ${currentPage} de ${totalPages}`;
      previous.disabled = currentPage === 1;
      next.disabled = currentPage === totalPages;
    }

    function reconcileFilters(resultToKeep) {
      if (!region || !filter.value) return;
      const compatible = trips.packages.some((trip) => trip.regions.includes(region) && trip.countryIds.includes(filter.value));
      if (!compatible && resultToKeep === "region") filter.value = "";
      if (!compatible && resultToKeep === "country") region = "";
    }

    const resetPage = () => {
      currentPage = 1;
      render();
    };

    function movePage(delta) {
      currentPage += delta;
      render();
      status.scrollIntoView({ block: "center" });
    }

    regions.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-region]");
      if (!button) return;
      region = button.dataset.region;
      reconcileFilters("region");
      resetPage();
    });
    filter.addEventListener("change", () => {
      reconcileFilters("country");
      resetPage();
    });
    search.addEventListener("input", resetPage);
    previous.addEventListener("click", () => movePage(-1));
    next.addEventListener("click", () => movePage(1));
    reconcileFilters("country");
    render();
  }

  function detail() {
    const target = select("#ficha-paquete");
    const id = target.dataset.packageId;
    const trip = packageById(id || params.get("id"));
    if (!trip) {
      target.innerHTML = '<div class="empty"><h1>Paquete no disponible</h1><p>Vuelve al catálogo para ver las otras opciones.</p><a class="text-link" href="paquetes.html">Ver paquetes</a></div>';
      return;
    }
    const travel = readTravelParams();
    if (!id) {
      location.replace(localLink(`paquetes/${trip.id}.html`, travel));
      return;
    }
    select("[data-package-quote]").href = localLink("contacto.html", { paquete: trip.id, ...travel });
    select(".skip-link").href = location.href.split("#")[0] + "#contenido";
  }

  function services() {
    select("#lista-servicios").innerHTML = site.services.map((service) => `<article class="service-line" id="${service.id}">
      <img src="${image(service.image)}" alt="" loading="lazy" width="560" height="330">
      <div><h2>${safe(service.name)}</h2><p class="lead">${safe(service.summary)}</p>
      <ul class="aside-list">${service.points.map((point) => `<li>${safe(point)}</li>`).join("")}</ul>
      <a class="text-link" href="${safe(service.external ? site.hotelPortal : service.url)}"${service.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${safe(service.action)}</a></div>
    </article>`).join("");
    const section = document.getElementById(location.hash.slice(1));
    if (section) requestAnimationFrame(() => section.scrollIntoView());
  }

  function contact() {
    const form = select("#cotizacion");
    const draft = select("#borrador");
    const text = select("#texto-consulta");
    const submit = select("#enviar-consulta");
    const status = select("#estado-consulta");
    const trip = packageById(params.get("paquete"));
    const travel = readTravelParams();
    form.elements.destino.value = trip?.name || (params.get("servicio") || "").slice(0, 100);
    for (const name of ["origen", "salida", "regreso"]) {
      if (travel[name]) form.elements[name].value = travel[name].slice(0, 50);
    }
    const people = Number(travel.personas);
    if (Number.isInteger(people) && people >= 1 && people <= 30) form.elements.personas.value = people;
    if (trip) {
      select("#paquete-elegido").textContent = `Paquete elegido: ${trip.name}`;
      select("#paquete-elegido").hidden = false;
    }
    setDates(form);

    function ready() {
      submit.href = whatsAppLink(text.value.trim());
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = new FormData(form);
      const val = (name) => String(fields.get(name) || "").trim();
      if (!val("destino")) {
        form.elements.destino.focus();
        return;
      }
      text.value = [
        val("nombre") ? `Hola, soy ${val("nombre")}.` : "Hola, Viajes Gepiclub.",
        "Quisiera cotizar un viaje.",
        `Destino o servicio: ${val("destino")}`,
        val("origen") && `Ciudad de salida: ${val("origen")}`,
        val("salida") && `Salida aproximada: ${val("salida")}`,
        val("regreso") && `Regreso aproximado: ${val("regreso")}`,
        `Personas: ${val("personas")}`,
        val("mensaje"),
      ].filter(Boolean).join("\n");
      draft.hidden = false;
      status.textContent = "";
      ready();
      text.focus();
    });
    text.addEventListener("input", ready);
    select("#copiar-consulta").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text.value);
        status.textContent = "Mensaje copiado.";
      } catch {
        text.focus();
        text.select();
        status.textContent = "El mensaje está seleccionado para que lo copies.";
      }
    });
  }

  function complaints() {
    if (!site.complaintsUrl) return;
    const url = new URL(site.complaintsUrl, location.href);
    if (url.protocol !== "https:") return;

    select("#abrir-libro").href = url.href;
    select("#libro-canal").hidden = false;
    select("#libro-vista-previa").hidden = true;
    select("#libro-consulta").hidden = true;
  }

  renderNavigation();
  initializeAdvisor();
  for (const field of document.querySelectorAll("[data-destination-select]")) {
    const options = field.dataset.destinationSelect === "directory" ? trips.destinations : trips.countries;
    for (const item of options) field.add(new Option(item.name, item.id));
  }
  for (const phone of document.querySelectorAll("[data-tel]")) {
    phone.href = `tel:+${site.phone}`;
    phone.textContent = site.phoneDisplay;
  }
  for (const link of document.querySelectorAll("[data-hotel-portal]")) link.href = site.hotelPortal;

  const initialize = {
    home, packages: catalog, detail, services, contact, complaints, destinations, country: countryGuide,
    promotions() {
      select("#promociones-lista").innerHTML = featured().map((trip) => tripCard(trip)).join("");
    },
  }[page];
  if (initialize) initialize();
  revealSections();
})();

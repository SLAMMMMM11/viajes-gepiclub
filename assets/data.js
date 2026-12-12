/* Identidad de Viajes Gepiclub y canales de atención. */
window.gepiclub = {
  phone: "51995695000",
  phoneDisplay: "+51 995 695 000",
  hotelPortal: "https://gepidigitalclub.com/es",
  complaintsUrl: "",
  slides: [
    { image: "hero-excursiones.jpg", place: "Machu Picchu, Perú" },
    { image: "cancun-resort.jpg", place: "Cancún, México" },
    { image: "madrid.jpg", place: "Madrid, España" },
  ],
  services: [
    {
      id: "paquetes", name: "Paquetes turísticos", image: "caribbean-resort.jpg",
      summary: "Combina hospedaje, traslados y actividades en un mismo viaje.",
      points: ["Escapadas y viajes de varios días.", "Opciones para parejas, familias y grupos."],
      action: "Ver paquetes", url: "paquetes.html",
    },
    {
      id: "vuelos", name: "Boletos aéreos", image: "flight-window.jpg",
      summary: "Consulta rutas, horarios y opciones de equipaje para tu destino.",
      points: ["Vuelos nacionales e internacionales.", "Cotización según ruta y fecha."],
      action: "Cotizar un vuelo", url: "contacto.html?servicio=Boletos+a%C3%A9reos",
    },
    {
      id: "hoteles", name: "Hoteles y resorts", image: "hotel-suite.jpg",
      summary: "Busca un alojamiento que encaje con tu destino y tu presupuesto.",
      points: ["Selección según zona y tipo de estadía.", "Búsqueda en el portal externo GEPI Digital Club."],
      action: "Abrir buscador de hoteles", external: true,
    },
    {
      id: "tours", name: "Tours y excursiones", image: "machu-picchu.jpg",
      summary: "Añade visitas guiadas y actividades en tu destino.",
      points: ["Recorridos culturales y al aire libre.", "Actividades según las fechas y el grupo."],
      action: "Consultar un tour", url: "contacto.html?servicio=Tours+y+excursiones",
    },
    {
      id: "cruceros", name: "Cruceros", image: "cruise.jpg",
      summary: "Explora rutas con varias paradas y diferentes tipos de camarote.",
      points: ["Fechas, ruta y puertos según el operador.", "Opciones para grupos y familias."],
      action: "Consultar un crucero", url: "contacto.html?servicio=Cruceros",
    },
    {
      id: "asesoria", name: "Viajes a medida", image: "advisor.jpg",
      summary: "Arma un itinerario de acuerdo con tus fechas y el tipo de viaje que buscas.",
      points: ["Combinaciones de vuelos, estadía y paseos.", "Consulta por WhatsApp para ajustar la propuesta."],
      action: "Preparar un viaje", url: "contacto.html?servicio=Viaje+a+medida",
    },
  ],
};

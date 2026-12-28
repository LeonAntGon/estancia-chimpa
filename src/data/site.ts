const whatsapp = "5493874123990";
// Dirección provisoria en Cloudflare: cambiarla (o definir NEXT_PUBLIC_SITE_URL) al pasar al dominio propio.
const url = "https://estancia-chimpa.leotuc.workers.dev";

export const site = {
  name: "Estancia Chimpa",
  url: process.env.NEXT_PUBLIC_SITE_URL || url,
  description:
    "Casa de campo a 14 km de Cafayate, Salta. Cinco habitaciones con desayuno casero, pileta, quincho, animales y bodega familiar entre viñas.",
  address: "Ruta Nacional 68, km 9,5, Cafayate, Salta",
  geo: { lat: -26.0855444, lng: -65.8880658 },
  mapsHref: "https://maps.app.goo.gl/qRkqURmvti2qW39V6",
  instagramHref: "https://www.instagram.com/estanciachimpa/",
  tripadvisorHref:
    "https://www.tripadvisor.es/ShowUserReviews-g317027-d2069110-r1046977323-Estancia_Chimpa_Casa_de_Campo-Cafayate_Province_of_Salta_Northern_Argentina.html",
  whatsapp,
  whatsappLabel: "+54 9 3874 12-3990",
  nav: [
    { href: "/#habitaciones", label: "Habitaciones" },
    { href: "/#campo", label: "La estancia" },
    { href: "/#bodega", label: "Bodega y cocina" },
    { href: "/#resenas", label: "Reseñas" },
    { href: "/#como-llegar", label: "Cómo llegar" },
  ],
};

export const contactHref = (message: string, numero = whatsapp) => `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;

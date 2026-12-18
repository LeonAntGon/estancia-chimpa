import { site } from "./site";

export const rating = { value: "4,7", count: "Más de 150 reseñas en Google" };

export type Review = { author: string; text: string; source: "Google" | "Tripadvisor"; href: string };

const google = (author: string, text: string): Review => ({ author, text, source: "Google", href: site.mapsHref });
const trip = (author: string, text: string): Review => ({ author, text, source: "Tripadvisor", href: site.tripadvisorHref });

/** Textuales. "(…)" marca un corte. */
export const reviews: Review[] = [
  google("Benjamín Ibáñez", "Pasamos dos noches inolvidables en Estancia Chimpa con mi familia. El lugar es un verdadero oasis de tranquilidad en medio del campo (…). El desayuno fue abundante y riquísimo, con productos frescos y caseros."),
  google("Marilia Villarreal Garza", "Una experiencia auténtica, estar enmedio de la naturaleza, sentir la energía de todo lo que rodea la finca es un gran regalo. No se lo pierdan. El desayuno fue el mejor de todo mi viaje."),
  google("Lucas Chesaux", "nuestra estadía en chimpa fue hermosa. el lugar es realmente increíble, muy cómodo, tranquilo y con unos paisajes espectaculares. (…)"),
  google("Julia Della Santa", "Las habitaciones, el desayuno, la pileta, el quincho... Todo es hermoso, pero lo más destacado es la atención de Tere. (…) Hicimos también una cabalgata muy bonita."),
  google("Eve B", "Esta estancia es ideal para chicos que disfrutan los animales como el mío que quedó encantado con las perritas, las llamas y los caballos. Se puede caminar por las viñas y disfrutar el paisaje."),
  trip("mariaflorenciac228", "El lugar es soñado, una estancia llena de rincones divinos, pileta, quincho con un hogar super calido, las habitaciones rusticas acordes al lugar (…)"),
  trip("V7692HIlorenac", "Hermoso sitio para descansar y vivir la naturaleza. Excelente atención y servicio. Las habitaciones muy cómodas, pileta con una vista increible y el desayuno muy rico."),
  trip("monicasM7445YL", "Realmente nos apenamos de haber pasado solo una noche. El lugar es hermoso en todos sus rincones. Bien mantenido, bien decorado. (…)"),
];

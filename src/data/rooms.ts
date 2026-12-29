import { photo, type Photo } from "./photos";

export type Room = {
  /** También es el slug de la habitación en Zentt. */
  slug: string;
  name: string;
  type: string;
  capacity: number;
  summary: string;
  photos: Photo[];
  /** Fotos de la primera carga en Zentt, en orden. Mientras el panel siga con estas, se muestran las de acá, que son mejores. */
  firstUpload: string;
};

export const rooms: Room[] = [
  {
    slug: "la-esperanza",
    name: "La Esperanza",
    type: "Doble matrimonial con baño privado",
    capacity: 2,
    summary: "Para dos. Cama matrimonial y baño propio.",
    photos: [
      photo("09-la-esperanza-01", "La Esperanza: cama matrimonial con luz cálida y puerta de madera"),
      photo("09-la-esperanza-02", "La Esperanza: cama, cortinas verdes y mueble rústico"),
      photo("09-la-esperanza-03", "La Esperanza: cabecera tapizada y tapiz de macramé"),
    ],
    firstUpload: "09-la-esperanza-01 09-la-esperanza-02 09-la-esperanza-03",
  },
  {
    slug: "los-frutales",
    name: "Los Frutales",
    type: "Doble matrimonial o triple",
    capacity: 3,
    summary: "Para dos o tres, con techo alto y piso de ladrillo.",
    photos: [
      photo("08-los-frutales-05", "Los Frutales: la habitación completa, con cama matrimonial, banco de madera y lámpara tejida"),
      photo("08-los-frutales-03", "Los Frutales: cama matrimonial bajo una lámpara de alambre"),
      photo("08-los-frutales-04", "Los Frutales: techo de tejuelas y puerta abierta a la galería"),
      photo("08-los-frutales-01", "Los Frutales: cama con manta a rayas y nichos con cestos"),
      photo("08-los-frutales-02", "Los Frutales: detalle de almohadones y lámparas"),
    ],
    firstUpload: "08-los-frutales-03 08-los-frutales-04 08-los-frutales-01 08-los-frutales-02",
  },
  {
    slug: "el-martillo",
    name: "El Martillo",
    type: "Unidad familiar para cuatro",
    capacity: 4,
    summary: "Dos habitaciones dobles con el baño al centro.",
    photos: [
      photo("10-el-martillo-03", "El Martillo: cama matrimonial con manta tejida y tapiz"),
      photo("10-el-martillo-01", "El Martillo: habitación con dos camas y detalles en la pared"),
      photo("10-el-martillo-02", "El Martillo: dos camas individuales con una lámpara en el medio y tapiz de macramé"),
      photo("10-el-martillo-04", "El Martillo: detalle de la cama y la lámpara"),
    ],
    firstUpload: "10-el-martillo-03 10-el-martillo-01 10-el-martillo-02 10-el-martillo-04",
  },
  {
    slug: "las-canitas",
    name: "Las Cañitas",
    type: "Loft familiar para cinco",
    capacity: 5,
    summary: "Un solo ambiente amplio, con techo de cañas y vigas.",
    photos: [
      photo("07-las-canitas-01", "Las Cañitas: cama matrimonial y sillón colgante bajo el techo de cañas"),
      photo("07-las-canitas-02", "Las Cañitas: el ambiente completo con varias camas"),
      photo("07-las-canitas-04", "Las Cañitas: vigas de madera y sillón colgante"),
      photo("07-las-canitas-03", "Las Cañitas: cama con almohadones y macramé"),
    ],
    firstUpload: "07-las-canitas-01 07-las-canitas-02 07-las-canitas-04 07-las-canitas-03",
  },
  {
    slug: "la-cortada",
    name: "La Cortada",
    type: "Doble matrimonial o triple",
    capacity: 3,
    summary: "Para dos o tres, con cabecera de hierro y tonos tierra.",
    photos: [
      photo("06-la-cortada-01", "La Cortada: cama con cabecera de hierro y platos de fibra en la pared"),
      photo("06-la-cortada-02", "La Cortada: cama matrimonial con manta a rayas"),
      photo("06-la-cortada-04", "La Cortada: almohadones color tabaco y lámpara encendida"),
    ],
    firstUpload: "06-la-cortada-01 06-la-cortada-02 06-la-cortada-03 06-la-cortada-04",
  },
];

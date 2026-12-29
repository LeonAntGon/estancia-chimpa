import sizes from "./photo-sizes.json";

export type Photo = { src: string; alt: string; w: number; h: number };

export const photo = (name: keyof typeof sizes, alt: string): Photo => ({
  src: `/img/${name}.webp`,
  alt,
  w: sizes[name].w,
  h: sizes[name].h,
});

export const arcade: Photo[] = [
  photo("maps-caballo-blanco", "Caballo de pelaje claro con los cerros de Cafayate detrás"),
  photo("04-estancia-chimpa-09", "Hileras de viñas con los cerros en la bruma"),
  photo("02-exteriores-01", "Galería blanca de arcos en punta de la casa, al sol"),
  photo("02-exteriores-03", "Atardecer rosado visto desde un arco de la galería"),
  photo("09-la-esperanza-01", "Habitación con cama de dos plazas y luz cálida"),
];

export const house = photo("casa-galeria-cardon", "Galería blanca de arcos en punta con techo de tejas y un cardón alto delante");

export const commons: Photo[] = [
  photo("casa-sala", "Sala con sillón claro, puffs de mimbre y tapiz de macramé"),
  photo("quincho-asador", "Rincón del asador bajo un algarrobo, con un cartel que dice “Un aplauso para el asador”"),
  photo("casa-estar", "Estar con sillones claros, mesa de madera y techo de cañas"),
  photo("casa-arcoiris", "Arcoíris sobre la galería de arcos después de la lluvia"),
];

export const breakfast: Photo[] = [
  photo("01-desayuno-11", "Mesa de desayuno con panes, dulces y jugo de naranja frente al hogar encendido"),
  photo("01-desayuno-12", "Plato de frutas frescas, fiambre, quesos y jugo de naranja"),
  photo("01-desayuno-07", "Mesa de desayuno con panes, medialunas, jugo y dulces en canastas"),
  photo("01-desayuno-04", "Jugo de naranja, panes caseros, manteca y dulce"),
  photo("01-desayuno-02", "Comedor de la casa con la mesa puesta para el desayuno"),
  photo("01-desayuno-08", "Desayuno servido frente al hogar encendido"),
  photo("01-desayuno-01", "Botella de jugo y lavanda en la mesa, con el fuego detrás"),
  photo("01-desayuno-09", "Mesa con fiambres, frutas y panes variados"),
  photo("01-desayuno-03", "Canasta de medialunas y jarra de jugo"),
  photo("01-desayuno-10", "Canastas de tortas y panes sobre mantel blanco"),
  photo("01-desayuno-05", "Panera de mimbre con plantas y jarra de jugo"),
  photo("01-desayuno-06", "Detalle de la panera y las copas"),
];

export const pool = photo("maps-foto-wow-en-la-pileta", "Dos copas de jugo al borde de la pileta, con reposeras y árboles detrás");
export const quincho = photo("quincho-hogar", "Quincho con hogar de ladrillo encendido, sillones y estantes con vajilla");

export const fields: Photo[] = [
  photo("campo-potrillo", "Potrillo colorado con una mancha blanca en la frente"),
  photo("campo-vinas-rayos", "Rayos de sol entre las nubes sobre las viñas y los álamos"),
  photo("campo-llama", "Llama de lana clara mirando de frente"),
  photo("02-exteriores-02", "Flor de cardón abriéndose entre espinas"),
  photo("campo-cabras", "Cabra y cabrito con las cabezas juntas"),
  photo("11-entorno-05", "Tropilla de caballos pastando al amanecer frente a los cerros"),
  photo("campo-camino-alamos", "Camino de tierra junto a una fila de álamos, con el sol alto"),
  photo("11-entorno-06", "Ternero colorado de cara blanca"),
  photo("campo-siluetas", "Siluetas de una persona, un caballo y un perro contra el cielo nublado"),
  photo("11-entorno-08", "Dos caballos detrás de un cerco de troncos"),
  photo("campo-vinas-cerros", "Viñas verdes bajo un cielo despejado, con los cerros detrás"),
  photo("campo-caballo-oscuro", "Caballo oscuro mirando de frente detrás del alambrado"),
  photo("campo-ojo-caballo", "El ojo de un caballo colorado, muy de cerca"),
  photo("11-entorno-03", "Perro blanco y negro caminando en un campo verde"),
  photo("11-entorno-07", "Rayos de sol entre nubes sobre álamos y cerros"),
  photo("maps-1", "La galería de la casa a lo largo, con sus arcos en punta"),
  photo("maps-caballos-2", "Caballos galopando y levantando polvo en un camino"),
  photo("04-estancia-chimpa-08", "Flores amarillas de brea"),
  photo("04-estancia-chimpa-07", "Viñedo amplio al pie de la montaña"),
  photo("11-entorno-04", "Camino de tierra entre álamos rumbo a los cerros"),
  photo("02-exteriores-04", "Flor blanca de cactus"),
  photo("04-estancia-chimpa-05", "Sol alto sobre el camino y la finca"),
  photo("11-entorno-09", "Vaca de cara blanca y cuernos cortos"),
  photo("04-estancia-chimpa-01", "Sol sobre los algarrobos y el suelo de arena"),
  photo("04-estancia-chimpa-06", "Arcos de la galería bajo las ramas de un árbol"),
  photo("04-estancia-chimpa-03", "Tronco de algarrobo en el patio"),
  photo("04-estancia-chimpa-04", "Brote de vid en primavera"),
  photo("04-estancia-chimpa-02", "Flor de cardón en primer plano"),
  photo("11-entorno-01", "Sombra y luz sobre un arco en punta"),
  photo("11-entorno-02", "Ramas secas contra el atardecer"),
];

export const kite = photo("maps-elanio-comun-elanus-leucurus", "Elanio común posado en la punta de una rama contra el cielo azul");

export const winery: Photo[] = [
  photo("05-bodega-tierra-colorada-06", "Cava de piedra con mesa de degustación, araña y botellas apiladas"),
  photo("maps-copa", "Vino tinto sirviéndose en una copa sobre las barricas"),
  photo("05-bodega-tierra-colorada-02", "Cartel de Bodega Tierra Colorada con una parra delante"),
  photo("05-bodega-tierra-colorada-01", "Sala de barricas y tanques de acero"),
  photo("05-bodega-tierra-colorada-05", "Cava con banquetas, barril y paredes de botellas"),
  photo("maps-foto-de-un-barril-en-la-bodega-vino", "Barril de roble con la marca Tierra Colorada"),
  photo("05-bodega-tierra-colorada-03", "Botellas de vinos de altura en exhibidor"),
  photo("05-bodega-tierra-colorada-04", "Pared de botellas estibadas bajo un muro de piedra"),
  photo("05-bodega-tierra-colorada-07", "Ingreso de la bodega con un barril pintado"),
];

export const kitchen: Photo[] = [
  photo("03-brea-cocina-04", "Picada con quesos, aceitunas, tomates y salsas"),
  photo("03-brea-cocina-01", "Fachada de Brea Cocina detrás de las ramas de un árbol"),
  photo("03-brea-cocina-05", "Tabla de quesos, aceitunas y tostadas"),
  photo("03-brea-cocina-02", "Plato con hojas verdes, tomates y quesos"),
  photo("03-brea-cocina-03", "Tabla con queso azul, nueces y romero"),
];

export const wines = photo("vinos-tierra-colorada", "Seis botellas de Bodega Tierra Colorada: cinco Desvarío y un Jorge Nanni");

export const bathroom = photo("maps-bano-hermoso", "Baño con mesada de madera, espejo grande y toallas blancas");

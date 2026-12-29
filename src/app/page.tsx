import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { LazyBookingForm } from "@/components/lazy-booking-form";
import { Gallery } from "@/components/gallery";
import { Picture } from "@/components/picture";
import { RoomsGrid } from "@/components/rooms-grid";
import { arcade, bathroom, breakfast, commons, fields, house, kitchen, kite, pool, quincho, winery, wines } from "@/data/photos";
import { rating, reviews } from "@/data/reviews";
import { contactHref, site } from "@/data/site";
import { getRooms } from "@/lib/rooms-server";

// Las fotos son 3:4 y se recortan a lo ancho: el ancho que hace falta es 3/4 del alto del arco, no el del arco.
const arcadeSizes = "(min-width: 1041px) 270px, (min-width: 701px) 28vw, 48vw";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const facts = [
  ["5 habitaciones", "De dos a cinco personas cada una"],
  ["Desayuno casero", "Panes, dulces y jugo en el comedor"],
  ["Pileta y quincho", "Con hogar y mesa larga para compartir"],
  ["Caballos y llamas", "También vacas, cabras y perros en el campo"],
  ["Bodega familiar", "Tierra Colorada, a 4 km dentro de la finca"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}${house.src}`,
  address: { "@type": "PostalAddress", streetAddress: "Ruta Nacional 68, km 9,5", addressLocality: "Cafayate", addressRegion: "Salta", addressCountry: "AR" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapsHref,
  telephone: `+${site.whatsapp}`,
  numberOfRooms: 5,
  sameAs: [site.instagramHref],
};

export default async function Home() {
  const rooms = await getRooms();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero wrap" aria-labelledby="titulo">
        <h1 id="titulo">Una casa de campo entre viñas, en el valle de Cafayate</h1>
        <p className="lead">Cinco habitaciones, desayuno casero y la calma del campo, a 14 km del pueblo.</p>
        <div className="actions">
          <Link className="btn btn-primary btn-lg" href="#reservar">Consultar disponibilidad</Link>
          <Link className="btn btn-line btn-lg" href="#habitaciones">Ver las habitaciones</Link>
        </div>
        <ul className="arcade">
          {arcade.map((p, i) => {
            // Las de los extremos no se ven en el celular: ahí no se descargan; en el resto se precargan aparte.
            const edge = i === 0 || i === 4;
            const { props } = getImageProps({ src: p.src, alt: p.alt, fill: true, sizes: arcadeSizes });
            return (
              <li key={p.src}>
                {edge && <link rel="preload" as="image" media="(min-width: 701px)" imageSrcSet={props.srcSet} imageSizes={arcadeSizes} fetchPriority="high" />}
                <div className="arch">
                  <Image src={p.src} alt={p.alt} fill loading={edge ? "lazy" : "eager"} fetchPriority="high" sizes={arcadeSizes} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="casa">
        <div className="split">
          <div>
            <h2 id="casa">La casa de la galería blanca</h2>
            <p>Chimpa es una casa de campo atendida por su propia dueña. Arcos blancos, techos altos, piso de ladrillo y, alrededor, viñas y cerros sin construcciones que corten la vista.</p>
            <p>De día se camina por la finca. De noche se ven las estrellas y, a lo lejos, las luces de Cafayate.</p>
          </div>
          <div className="cover cover-house">
            <Picture src={house.src} alt={house.alt} sizes="(min-width: 860px) 50vw, 100vw" />
          </div>
        </div>
        <Gallery photos={commons} className="gallery-feature gallery-commons" label="Fotos de los espacios comunes" />
        <ul className="facts">
          {facts.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ul>
      </section>

      <section id="habitaciones" className="section wrap" aria-labelledby="hab-t">
        <div className="head">
          <h2 id="hab-t">Habitaciones</h2>
          <p className="lead">Cada una tiene su nombre y su forma. Entrá para ver todas las fotos.</p>
        </div>
        <RoomsGrid rooms={rooms} />
      </section>

      <section className="section adobe" aria-labelledby="des-t">
        <div className="wrap">
          <div className="head">
            <h2 id="des-t">El desayuno, con tiempo</h2>
            <p className="lead">Mesa puesta, productos frescos y caseros, y el hogar encendido cuando refresca.</p>
          </div>
          <Gallery photos={breakfast} limit={5} className="gallery-feature" label="Fotos del desayuno" />
        </div>
      </section>

      <section id="campo" className="section wrap" aria-labelledby="campo-t">
        <div className="head">
          <h2 id="campo-t">La estancia</h2>
          <p className="lead">Animales, álamos, algarrobos y cardones en flor. Lo que rodea la casa es parte de la estadía.</p>
        </div>
        <Gallery photos={fields} limit={9} className="gallery-feature" label="Fotos del campo y los animales" />

        <ul className="amenities" style={{ marginTop: 64 }}>
          <li>
            <div className="cover"><Picture src={pool.src} alt={pool.alt} sizes="(min-width: 700px) 50vw, 100vw" /></div>
            <h3>Pileta</h3>
            <p>Con reposeras, sombra de árboles y vista a los cerros.</p>
          </li>
          <li>
            <div className="cover"><Picture src={quincho.src} alt={quincho.alt} sizes="(min-width: 700px) 50vw, 100vw" /></div>
            <h3>Quincho</h3>
            <p>Espacio común con hogar para cocinar y compartir.</p>
          </li>
        </ul>

        <div className="kite">
          <div className="cover"><Picture src={kite.src} alt={kite.alt} sizes="200px" /></div>
          <div>
            <h3>Un vecino: el elanio común</h3>
            <p><i lang="la">Elanus leucurus</i> es una pequeña rapaz gris y blanca de vuelo suave. Vigila el terreno en busca de roedores e insectos y ayuda al equilibrio de estos campos.</p>
          </div>
        </div>
      </section>

      <section id="bodega" className="section dark wine" aria-labelledby="bod-t">
        <div className="wrap">
          <div className="head">
            <h2 id="bod-t">Bodega Tierra Colorada</h2>
            <p className="lead">La bodega familiar está en la misma propiedad, a 4 km del alojamiento.</p>
            <blockquote className="wine-quote">
              <p>“Porque un gran vino no empieza en la bodega… empieza en la tierra.”</p>
            </blockquote>
          </div>
          <Gallery photos={winery} limit={6} className="gallery-wide" label="Fotos de la bodega" />

          <div className="wines">
            <Image src={wines.src} alt={wines.alt} width={wines.w} height={wines.h} sizes="(min-width: 761px) 480px, 80vw" />
            <div>
              <h3>Los vinos de la casa</h3>
              <p>Desvarío, en varias etiquetas, y Jorge Nanni, un corte de tannat y malbec.</p>
            </div>
          </div>

          <div className="brea">
            <div className="head">
              <h2>Brea Cocina</h2>
              <p className="lead">El espacio gastronómico de la finca, a 4 km del alojamiento. Abre solo al mediodía y con reserva.</p>
            </div>
            <Gallery photos={kitchen} className="gallery-feature" label="Fotos de Brea Cocina" />
            <a className="btn btn-line" href={contactHref("Hola! Quiero reservar un almuerzo en Brea Cocina.")} target="_blank" rel="noopener">
              Reservar almuerzo por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="resenas" className="section wrap" aria-labelledby="res-t">
        <h2 id="res-t">Lo que cuentan los huéspedes</h2>
        <p className="score">
          <strong>{rating.value}</strong>
          <span>de 5 en Google. <a href={site.mapsHref} target="_blank" rel="noopener">{rating.count}</a></span>
        </p>
        <ul className="reviews">
          {reviews.map((r) => (
            <li key={r.author}>
              <blockquote>“{r.text}”</blockquote>
              <p><strong translate="no">{r.author}</strong>, en <a href={r.href} target="_blank" rel="noopener">{r.source}</a></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="como-llegar" className="section adobe" aria-labelledby="llegar-t">
        <div className="wrap split">
          <div>
            <h2 id="llegar-t">Cómo llegar</h2>
            <p>{site.address}.</p>
            <ol className="steps">
              <li>Tomá la Ruta Nacional 68 hasta el km 9,5: es el único acceso.</li>
              <li>Desde ahí son 4 km de camino rural hasta la casa.</li>
            </ol>
            <p>Conviene llegar en vehículo propio.</p>
            <div className="actions" style={{ justifyContent: "flex-start" }}>
              <a className="btn btn-primary" href={site.mapsHref} target="_blank" rel="noopener">Abrir en Google Maps</a>
            </div>
          </div>
          <iframe className="map" title="Mapa de Estancia Chimpa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=13&hl=es&output=embed`} />
        </div>
      </section>

      <section id="reservar" className="section wrap" aria-labelledby="reserva-t">
        <div className="booking">
          <div>
            <h2 id="reserva-t">Consultá disponibilidad</h2>
            <p className="lead">Elegí habitación y fechas. La consulta llega directo a la estancia.</p>
            <div className="cover"><Picture src={bathroom.src} alt={bathroom.alt} sizes="(min-width: 900px) 40vw, 1px" /></div>
          </div>
          <div className="panel"><LazyBookingForm rooms={rooms} /></div>
        </div>
      </section>
    </>
  );
}

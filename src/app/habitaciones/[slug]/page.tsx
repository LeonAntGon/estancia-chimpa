import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LazyBookingForm } from "@/components/lazy-booking-form";
import { Gallery } from "@/components/gallery";
import { ArrowLeft } from "@/components/icons";
import { rooms } from "@/data/rooms";
import { getRooms } from "@/lib/rooms-server";

export const revalidate = 60;
export const dynamicParams = false;
export const generateStaticParams = () => rooms.map((r) => ({ slug: r.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  const description = `${room.type} en Estancia Chimpá, Cafayate. ${room.summary}`;
  return {
    title: room.name,
    description,
    alternates: { canonical: `/habitaciones/${slug}` },
    openGraph: { title: `${room.name} | Estancia Chimpá`, description, images: [room.photos[0].src] },
  };
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const all = await getRooms();
  const room = all.find((r) => r.slug === slug);
  if (!room) notFound();

  return (
    <>
      <section className="section wrap" aria-labelledby="nombre" style={{ paddingTop: 32 }}>
        <Link className="crumb" href="/#habitaciones"><ArrowLeft width={18} height={18} /> Todas las habitaciones</Link>
        <div className="room-head">
          <h1 id="nombre">{room.name}</h1>
          <p>{room.type}. {room.summary} Hasta {room.capacity} personas, con desayuno.</p>
        </div>
        <Gallery photos={room.photos} className="gallery-feature" label={`Fotos de ${room.name}`} />
        <h2 style={{ marginTop: 56, fontSize: "1.6rem" }}>Otras habitaciones</h2>
        <ul className="others">
          {all.filter((r) => r.slug !== slug).map((r) => (
            <li key={r.slug}><Link className="btn btn-line" href={`/habitaciones/${r.slug}`}>{r.name}</Link></li>
          ))}
        </ul>
      </section>
      <section id="reservar" className="section adobe" aria-label="Consultar disponibilidad">
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2 style={{ marginBottom: 24 }}>Consultá disponibilidad</h2>
          <div className="panel"><LazyBookingForm key={slug} rooms={all} initial={slug} /></div>
        </div>
      </section>
    </>
  );
}

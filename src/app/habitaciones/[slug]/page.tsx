import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LazyBookingForm } from "@/components/lazy-booking-form";
import { ArrowLeft } from "@/components/icons";
import { RoomDetail } from "@/components/room-detail";
import { rooms } from "@/data/rooms";
import { getRooms } from "@/lib/rooms-server";

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map((r) => ({ slug: r.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  const description = `${room.type} en Estancia Chimpa, Cafayate. ${room.summary}`;
  return {
    title: room.name,
    description,
    alternates: { canonical: `/habitaciones/${slug}` },
    openGraph: { title: `${room.name} | Estancia Chimpa`, description, images: [room.photos[0].src] },
  };
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const all = await getRooms();
  if (!all.some((r) => r.slug === slug)) notFound();

  return (
    <>
      <section className="section wrap" aria-labelledby="nombre" style={{ paddingTop: 32 }}>
        <Link className="crumb" href="/#habitaciones"><ArrowLeft width={18} height={18} /> Todas las habitaciones</Link>
        <RoomDetail rooms={all} slug={slug} />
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

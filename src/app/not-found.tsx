import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section wrap">
      <h1>Esta página no existe</h1>
      <p className="lead" style={{ margin: "16px 0 28px" }}>Puede que el enlace haya cambiado.</p>
      <Link className="btn btn-primary" href="/">Ir al inicio</Link>
    </section>
  );
}

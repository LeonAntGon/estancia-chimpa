import Image from "next/image";
import { contactHref, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <Image src="/img/logo-cal.png" alt="Estancia Chimpá, casa de campo desde 1896" width={170} height={192} />
        <div>
          <h2>Viví la calma del campo</h2>
          <p>{site.address}</p>
          <ul>
            <li><a href={contactHref("Hola! Quiero consultar disponibilidad.")} target="_blank" rel="noopener">WhatsApp {site.whatsappLabel}</a></li>
            <li><a href={site.instagramHref} target="_blank" rel="noopener">Instagram @estanciachimpa</a></li>
            <li><a href={site.mapsHref} target="_blank" rel="noopener">Ver en Google Maps</a></li>
            <li><a href={site.tripadvisorHref} target="_blank" rel="noopener">Opiniones en Tripadvisor</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

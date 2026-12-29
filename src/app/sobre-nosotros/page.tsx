import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description: `Descubre cómo investigamos, comparamos y evaluamos termos, botellas térmicas, materiales y repuestos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function AboutPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-10">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Cómo investigamos y evaluamos cada termo en {SITE_DOMAIN}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/82">
            Publicación especializada propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}). Nuestro objetivo es ayudar a estudiantes, trabajadores,
            deportistas y viajeros a elegir recipientes reutilizables duraderos, seguros y acordes a
            su uso real.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">
            1. Criterios técnicos que verificamos en cada modelo
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#100d0c]/85">
            <li>
              <strong>Rendimiento térmico real vs ficha oficial:</strong> diferenciamos retención de
              calor (&gt; 60 °C), agua fría y hielo en bloque, analizando el papel del tapón (rosca
              maciza, botón Autoseal, boquilla FreeSip o pajita abierta).
            </li>
            <li>
              <strong>Metalurgia y seguridad alimentaria:</strong> contrastamos acero inoxidable
              18/8 (AISI 304), 18/10, 316, recubrimientos cerámicos interiores, titanio puro y
              certificaciones libres de BPA/ftalatos en tapas y siliconas.
            </li>
            <li>
              <strong>Ergonomía y compatibilidad física:</strong> medimos diámetros de base para
              posavasos de coche (≤ 7,6 cm), portabidones de bicicleta (74 mm), altura bajo
              cafeteras espresso (≤ 14–16 cm) y peso total con el recipiente lleno.
            </li>
            <li>
              <strong>Higiene y disponibilidad de repuestos:</strong> premiamos marcas con juntas
              extraíbles, fácil acceso con cepillo y tapas, pajitas o botas protectoras disponibles
              en Amazon España y Amazon USA/Latam.
            </li>
          </ul>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            2. Independencia editorial y financiación
          </h2>
          <p className="text-sm leading-relaxed text-[#100d0c]/85">
            {SITE_DOMAIN} se financia mediante publicidad de Google AdSense y comisiones del
            Programa de Afiliados de Amazon. Ninguna marca paga para aparecer en nuestros rankings ni
            condiciona los puntos negativos señalados en cada reseña.
          </p>

          <p className="text-sm leading-relaxed text-[#100d0c]/85">
            Para consultas, correcciones técnicas o sugerencias de análisis, escríbenos a{" "}
            <a
              href={`mailto:${LEGAL_OWNER.email}`}
              className="font-bold text-[#c8101a] underline"
            >
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

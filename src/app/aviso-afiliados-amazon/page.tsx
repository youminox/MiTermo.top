import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Información transparente sobre la participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Transparencia Comercial
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Aviso de Afiliados de Amazon
        </h1>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el <strong>Programa de Afiliados de Amazon</strong>, un programa de
          publicidad para afiliados diseñado para ofrecer a los sitios web un modo de obtener
          comisiones por publicidad, publicitando e incluyendo enlaces a{" "}
          <strong>Amazon.es</strong> y <strong>Amazon.com</strong>.
        </p>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          ¿Qué implica esto para ti como lector?
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#100d0c]/85">
          <li>
            El precio que pagas en Amazon es exactamente el mismo compres o no a través de nuestros
            enlaces; nunca supone un recargo adicional.
          </li>
          <li>
            Todos los enlaces salientes hacia Amazon llevan los atributos HTML{" "}
            <code>rel=&quot;nofollow sponsored&quot;</code> y <code>target=&quot;_blank&quot;</code>{" "}
            cumpliendo las directrices oficiales de Google y Amazon.
          </li>
          <li>
            Los precios y la disponibilidad mostrados en nuestras comparativas son orientativos y
            pueden variar en tiempo real dentro de la plataforma oficial de Amazon.
          </li>
        </ul>
      </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${SITE_DOMAIN}`,
  description: `Condiciones de uso del sitio web ${SITE_DOMAIN}, propiedad intelectual y limitación de responsabilidad.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TermsPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
          Condiciones de Uso
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Términos y Condiciones de {SITE_DOMAIN}
        </h1>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          El acceso y uso de <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address} ·{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación de estos términos.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">1. Naturaleza informativa</h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          Todos los artículos, fichas técnicas, recomendaciones de conservación, guías de limpieza y
          resultados del recomendador interactivo tienen carácter informativo y orientativo.{" "}
          {SITE_DOMAIN} no vende productos directamente ni procesa pagos; las compras se realizan
          íntegramente en Amazon bajo sus condiciones de venta, envío y garantía.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">2. Propiedad intelectual</h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          Los textos, estructura editorial, código fuente e ilustraciones originales de{" "}
          {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas comerciales mencionadas (Stanley,
          YETI, Thermos, Hydro Flask, Contigo, Owala, Zojirushi y demás fabricantes) pertenecen a
          sus respectivos titulares y se citan únicamente con fines descriptivos y comparativos.
        </p>
      </div>
      </div>
    </section>
  );
}

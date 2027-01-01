import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos legales del titular y canales oficiales de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function LegalNoticePage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Identificación Legal y Contacto
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Aviso Legal y Contacto de {SITE_DOMAIN}
        </h1>
        <ul className="space-y-2 text-sm leading-relaxed text-[#100d0c]/85">
          <li>
            <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Propietario legal y responsable editorial:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto directo:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          Para dudas sobre cualquiera de nuestras guías de termos y botellas térmicas, solicitudes
          de rectificación, derechos de privacidad o consultas editoriales, escríbenos directamente
          al correo indicado.
        </p>
      </div>
      </div>
    </section>
  );
}

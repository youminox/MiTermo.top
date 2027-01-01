import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, cookies, publicidad de Google AdSense y enlaces de afiliados de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
          Privacidad y Protección de Datos
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Política de Privacidad de {SITE_DOMAIN}
        </h1>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          El titular y responsable del tratamiento de datos de <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>
          , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">1. Datos recopilados y finalidad</h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          {SITE_DOMAIN} no requiere registro de usuario para leer sus guías ni para utilizar el
          recomendador interactivo. Si utilizas voluntariamente nuestro chat de asesoría técnica o
          nos escribes por correo electrónico, procesamos únicamente el contenido de tu consulta para
          responderte y mejorar la calidad de las guías. Asimismo, registramos métricas agregadas y
          anónimas de clics salientes hacia tiendas de Amazon para evaluar la utilidad de nuestras
          comparativas.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          2. Cookies, Google AdSense y Amazon Afiliados
        </h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          Este sitio emplea almacenamiento local del navegador para recordar tu tienda Amazon
          preferida (España o USA/Latam) y utiliza servicios de terceros como{" "}
          <strong>Google AdSense</strong>, que pueden utilizar cookies para mostrar anuncios
          relevantes según tus visitas anteriores. Al hacer clic en enlaces hacia Amazon, dicha
          plataforma aplica su propia política de privacidad y cookies de afiliación.
        </p>

        <h2 className="pt-2 text-xl font-black text-[#100d0c]">3. Derechos del usuario</h2>
        <p className="text-sm leading-relaxed text-[#100d0c]/85">
          Puedes solicitar en cualquier momento el acceso, rectificación o eliminación de cualquier
          comunicación enviada escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}

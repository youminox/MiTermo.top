import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio | ${SITE_DOMAIN}`,
  description: `Índice HTML completo de todas las páginas, categorías y guías activas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function HtmlSitemapPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-10">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
            Arquitectura HTML Indexable
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#ece0d8]/80">
            Acceso directo a todas las secciones principales, los 8 clusters temáticos y las{" "}
            <strong>{published.length}</strong> guías y comparativas actualmente publicadas e
            indexables.
          </p>
        </header>

        <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#100d0c]">Páginas principales y legales</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/", label: "Inicio — MiTermo.top" },
              { href: "/recomendador-termos/", label: "Recomendador Interactivo de Termos" },
              { href: "/guias/", label: "Todas las Guías y Comparativas" },
              { href: "/carlos-eden-lingan-borja/", label: "Propietario: CARLOS EDEN LINGAN BORJA" },
              { href: "/sobre-nosotros/", label: "Sobre Nosotros y Metodología Editorial" },
              { href: "/aviso-afiliados-amazon/", label: "Aviso de Afiliados de Amazon" },
              { href: "/politica-de-privacidad/", label: "Política de Privacidad" },
              { href: "/terminos-y-condiciones/", label: "Términos y Condiciones" },
              { href: "/aviso-legal/", label: "Aviso Legal y Contacto" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-bold text-[#0a2a9c] underline hover:text-[#c8101a]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {CLUSTERS.map((cluster) => {
          const items = published.filter((a) => a.cluster === cluster.id);
          return (
            <div
              key={cluster.id}
              className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-[#100d0c]">
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                    {cluster.icon} {cluster.name}
                  </Link>
                </h2>
                <span className="font-mono text-xs text-[#100d0c]/60">
                  {items.length} activas
                </span>
              </div>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {items.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/${a.slug}/`}
                      className="text-[#100d0c]/85 underline-offset-4 hover:text-[#c8101a] hover:underline"
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

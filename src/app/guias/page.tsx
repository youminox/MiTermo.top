import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Termos y Botellas | ${SITE_DOMAIN}`,
  description:
    "Explora el catálogo completo de guías técnicas de conservación, limpieza y comparativas de termos, botellas térmicas, vasos tumbler y accesorios en Amazon.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuidesIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ pagina?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Math.max(1, Number.parseInt(sp?.pagina || "1", 10) || 1);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      badge="Archivo Editorial Activo"
      title="Todas las guías y comparativas de MiTermo.top"
      description="Rankings pilares, análisis modelo por modelo de Stanley, Owala, YETI, Hydro Flask, Contigo, Thermos y Zojirushi, junto a guías técnicas de mantenimiento y conservación."
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}

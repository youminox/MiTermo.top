import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const cfg = getClusterById(cluster);
  if (!cfg) return {};

  return {
    title: `${cfg.name} — Comparativas y Guías | ${SITE_DOMAIN}`,
    description: cfg.description,
    alternates: { canonical: `${SITE_URL}/categoria/${cfg.id}/` },
  };
}

export default async function ClusterPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ pagina?: string }>;
}) {
  const { cluster } = await params;
  const sp = await searchParams;
  const cfg = getClusterById(cluster);
  if (!cfg) notFound();

  const pageNum = Math.max(1, Number.parseInt(sp?.pagina || "1", 10) || 1);
  const articles = getPublishedArticlesByCluster(cfg.id);

  return (
    <ClusterHubView
      badge={`Categoría Especializada · ${cfg.icon} ${cfg.shortName}`}
      title={cfg.name}
      description={cfg.description}
      articles={articles}
      currentPage={pageNum}
      basePath={`/categoria/${cfg.id}`}
    />
  );
}

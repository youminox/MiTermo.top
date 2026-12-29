import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ThermosRecommender from "@/components/ThermosRecommender";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Recomendador Interactivo de Termos y Botellas Térmicas | ${SITE_DOMAIN}`,
  description:
    "Encuentra tu termo o botella térmica ideal filtrando por capacidad (ml/oz), horas de frío y calor, material interior (acero 18/8, cerámica, titanio), posavasos de coche, hermeticidad y presupuesto.",
  alternates: { canonical: `${SITE_URL}/recomendador-termos/` },
};

export default function RecommenderPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-20">
      <ThermosRecommender publishedSlugs={publishedSlugs} />
    </div>
  );
}

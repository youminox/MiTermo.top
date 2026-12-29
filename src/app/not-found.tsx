import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36 text-center">
      <div className="wrap max-w-2xl space-y-5">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404
        </p>
        <h1 className="ravel-h text-5xl sm:text-7xl">Página no encontrada.</h1>
        <p className="text-base text-[#100d0c]/80">
          La guía o comparativa que buscas no existe o fue movida. Puedes volver al inicio o usar
          nuestro recomendador interactivo de termos y botellas térmicas.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className="btn">
            Volver al inicio
          </Link>
          <Link href="/recomendador-termos/" className="more">
            Abrir recomendador
          </Link>
        </div>
      </div>
    </section>
  );
}

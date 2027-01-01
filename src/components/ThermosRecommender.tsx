"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  pickBestLiveItem,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import {
  THERMOS_RECOMMENDER_MODELS,
  type RecommenderThermosModel,
  type ThermosBudget,
  type ThermosMaterial,
  type ThermosUseCase,
} from "@/lib/thermos-recommender-data";

const TIER_LABELS: Record<Exclude<ThermosBudget, "all">, string> = {
  economico: "Gama económica",
  medio: "Gama media",
  premium: "Gama premium",
};

const USE_OPTIONS: { id: ThermosUseCase; label: string; icon: string }[] = [
  { id: "all", label: "Cualquier uso", icon: "✨" },
  { id: "oficina-estudio", label: "Estudio / Oficina", icon: "💻" },
  { id: "cafe-mochila", label: "Café antifugas", icon: "☕" },
  { id: "deporte-bici", label: "Deporte / Bici", icon: "🏃" },
  { id: "coche", label: "Coche / Posavasos", icon: "🚗" },
  { id: "comida", label: "Comida caliente", icon: "🍲" },
  { id: "montana-mate", label: "Montaña / Mate", icon: "⛰️" },
  { id: "infantil-bebe", label: "Colegio / Bebé", icon: "🎒" },
];

const CAPACITY_BANDS = [
  { id: "all", label: "Cualquier capacidad", min: 0, max: 9999 },
  { id: "compacto", label: "Compacto (250–450 ml)", min: 250, max: 450 },
  { id: "estandar", label: "Estándar (460–650 ml)", min: 460, max: 650 },
  { id: "jornada", label: "Jornada (700–960 ml)", min: 700, max: 960 },
  { id: "xl", label: "Gran formato (1 L – 1,2 L+)", min: 980, max: 9999 },
];

interface ScoredModel {
  model: RecommenderThermosModel;
  score: number;
  reasons: string[];
}

export default function ThermosRecommender({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [useCase, setUseCase] = useState<ThermosUseCase>("oficina-estudio");
  const [capacityBand, setCapacityBand] = useState<string>("all");
  const [minColdHours, setMinColdHours] = useState<number>(12);
  const [minHotHours, setMinHotHours] = useState<number>(0);
  const [material, setMaterial] = useState<ThermosMaterial>("all");
  const [budget, setBudget] = useState<ThermosBudget>("all");
  const [mustFitCupHolder, setMustFitCupHolder] = useState<boolean>(false);
  const [mustBeLeakproof, setMustBeLeakproof] = useState<boolean>(true);
  const [mustFitEspresso, setMustFitEspresso] = useState<boolean>(false);
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveSearches, setLiveSearches] = useState<Record<string, AmazonLiveItem[]>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const rankedResults = useMemo<ScoredModel[]>(() => {
    const cap = CAPACITY_BANDS.find((b) => b.id === capacityBand) || CAPACITY_BANDS[0];

    const scored = THERMOS_RECOMMENDER_MODELS.map((model) => {
      let score = 50;
      const reasons: string[] = [];

      if (useCase === "all" || model.uses.includes(useCase)) {
        score += 24;
        if (useCase !== "all") reasons.push("Encaja con tu perfil de uso");
      } else {
        score -= 22;
      }

      if (model.capacityMl >= cap.min && model.capacityMl <= cap.max) {
        score += 12;
        if (capacityBand !== "all") reasons.push(`Capacidad ideal (${model.capacityLabel})`);
      } else {
        score -= 14;
      }

      if (model.coldHours >= minColdHours) {
        score += 8;
        if (minColdHours >= 24) reasons.push(`Aguanta ${model.coldHours} h frío`);
      } else {
        score -= 12;
      }

      if (minHotHours > 0) {
        if (model.hotHours >= minHotHours) {
          score += 12;
          reasons.push(`Conserva calor ${model.hotHours} h`);
        } else {
          score -= 24;
        }
      }

      if (material === "all" || model.material === material) {
        score += 8;
        if (material !== "all") reasons.push(model.materialLabel);
      } else {
        score -= 26;
      }

      if (budget === "all" || model.priceTier === budget) {
        score += 7;
      } else if (
        (budget === "economico" && model.priceTier === "premium") ||
        (budget === "medio" && model.priceTier === "premium")
      ) {
        score -= 18;
      } else {
        score -= 6;
      }

      if (mustFitCupHolder) {
        if (model.fitsCupHolder) {
          score += 10;
          reasons.push(`Base ${model.baseDiameterCm} cm (cabe en posavasos)`);
        } else {
          score -= 28;
        }
      }

      if (mustBeLeakproof) {
        if (model.leakproofBackpack) {
          score += 10;
          reasons.push("100% hermético en mochila");
        } else {
          score -= 32;
        }
      }

      if (mustFitEspresso) {
        if (model.fitsEspressoMachine) {
          score += 14;
          reasons.push(`Altura ${model.heightCm} cm (cabe bajo cafetera)`);
        } else {
          score -= 28;
        }
      }

      return {
        model,
        score: Math.max(12, Math.min(99, Math.round(score))),
        reasons: reasons.slice(0, 3),
      };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 4);
  }, [
    useCase,
    capacityBand,
    minColdHours,
    minHotHours,
    material,
    budget,
    mustFitCupHolder,
    mustBeLeakproof,
    mustFitEspresso,
  ]);

  const topWinner = rankedResults[0];
  const rankedQueryKey = rankedResults.map((r) => r.model.queryES).join("|");

  useEffect(() => {
    if (region !== "ES" || rankedResults.length === 0) {
      setLiveSearches({});
      return;
    }
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: rankedResults.map((r) => r.model.queryES),
      country: "ES",
    }).then((res) => {
      if (!cancelled) setLiveSearches(res.searches || {});
    });
    return () => {
      cancelled = true;
    };
  }, [region, rankedQueryKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const topWinnerLive =
    region === "ES" && topWinner
      ? pickBestLiveItem(liveSearches[topWinner.model.queryES])
      : null;

  const fullWeightKg = topWinner
    ? ((topWinner.model.emptyWeightG + topWinner.model.capacityMl) / 1000).toFixed(2)
    : "0.00";

  return (
    <section
      id="recomendador"
      className="relative z-10 scroll-mt-24 bg-[#100d0c] py-16 text-[#ece0d8] sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Herramienta Interactiva · 28 Modelos Reales Amazon
          </span>
          <h2 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.045em] text-white sm:text-6xl">
            Recomendador de termos y botellas térmicas.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/80">
            Ajusta tu uso diario, capacidad en mililitros/onzas, horas reales de frío o calor,
            material interior, dimensiones (posavasos de coche o altura bajo cafetera) y
            presupuesto para descubrir qué modelo real encaja sin fallos.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 rounded-[2rem] border border-white/12 bg-white/[0.04] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff9da2]">
                1. ¿Para qué lo vas a usar principalmente?
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {USE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setUseCase(opt.id);
                      if (opt.id === "cafe-mochila") {
                        setMinHotHours(5);
                        setMustBeLeakproof(true);
                      } else if (opt.id === "comida") {
                        setMinHotHours(8);
                        setMustBeLeakproof(true);
                        setMustFitCupHolder(false);
                      } else if (opt.id === "coche") {
                        setMustFitCupHolder(true);
                      }
                    }}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-colors ${
                      useCase === opt.id
                        ? "border-[#c8101a] bg-[#c8101a] text-white"
                        : "border-white/15 bg-white/5 text-[#ece0d8]/85 hover:border-white/35"
                    }`}
                  >
                    <span aria-hidden="true">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                  2. Capacidad deseada
                </span>
                <select
                  value={capacityBand}
                  onChange={(e) => setCapacityBand(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/20 bg-[#1c1715] px-3 py-2.5 text-sm font-bold text-white"
                >
                  {CAPACITY_BANDS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                  3. Material interior
                </span>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value as ThermosMaterial)}
                  className="mt-2 w-full rounded-xl border border-white/20 bg-[#1c1715] px-3 py-2.5 text-sm font-bold text-white"
                >
                  <option value="all">Cualquier material seguro</option>
                  <option value="acero-18-8">Acero inoxidable 18/8 (AISI 304)</option>
                  <option value="ceramica">Interior cerámico (cero sabor metal)</option>
                  <option value="titanio">Titanio puro ultraligero</option>
                  <option value="sin-plastico">100% sin contacto plástico</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                  <span>Frío mínimo</span>
                  <strong className="text-sky-300">{minColdHours} h</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={48}
                  step={6}
                  value={minColdHours}
                  onChange={(e) => setMinColdHours(Number(e.target.value))}
                  className="mt-2 w-full accent-[#c8101a]"
                />
              </label>

              <label className="block">
                <span className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                  <span>Calor mínimo</span>
                  <strong className="text-amber-300">{minHotHours} h</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={24}
                  step={2}
                  value={minHotHours}
                  onChange={(e) => setMinHotHours(Number(e.target.value))}
                  className="mt-2 w-full accent-[#c8101a]"
                />
              </label>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                4. Dimensiones críticas y hermeticidad
              </p>
              <div className="mt-2.5 space-y-2 text-sm">
                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <input
                    type="checkbox"
                    checked={mustBeLeakproof}
                    onChange={(e) => setMustBeLeakproof(e.target.checked)}
                    className="h-4 w-4 accent-[#c8101a]"
                  />
                  <span>100% hermético antifugas (para llevar tumbado en mochila)</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <input
                    type="checkbox"
                    checked={mustFitCupHolder}
                    onChange={(e) => setMustFitCupHolder(e.target.checked)}
                    className="h-4 w-4 accent-[#c8101a]"
                  />
                  <span>Debe entrar en posavasos estándar de coche (base ≤ 7,9 cm)</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <input
                    type="checkbox"
                    checked={mustFitEspresso}
                    onChange={(e) => setMustFitEspresso(e.target.checked)}
                    className="h-4 w-4 accent-[#c8101a]"
                  />
                  <span>Cabe debajo de cafetera espresso / Nespresso (≤ 16 cm)</span>
                </label>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/75">
                5. Gama orientativa
              </p>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {(
                  [
                    { id: "all", label: "Todas" },
                    { id: "economico", label: "Económica" },
                    { id: "medio", label: "Media" },
                    { id: "premium", label: "Premium" },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudget(b.id)}
                    className={`rounded-xl border py-2 text-xs font-bold transition-colors ${
                      budget === b.id
                        ? "border-[#c8101a] bg-[#c8101a] text-white"
                        : "border-white/15 bg-white/5 text-[#ece0d8]/80 hover:border-white/35"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="space-y-5 lg:col-span-7">
            {topWinner && (
              <div className="rounded-[2rem] border border-[#c8101a]/45 bg-gradient-to-br from-[#231917] to-[#141110] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
                    Recomendación #1 · {topWinner.score}% afinidad
                  </span>
                  <span className="font-mono text-xs text-[#ece0d8]/70">
                    Peso estimado lleno: <strong className="text-white">{fullWeightKg} kg</strong>{" "}
                    (vacío {topWinner.model.emptyWeightG} g)
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {topWinner.model.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#ece0d8]/85">
                  {topWinner.model.highlight}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-white">
                    {topWinner.model.capacityLabel}
                  </span>
                  <span className="rounded-lg bg-sky-500/20 px-2.5 py-1 text-sky-200">
                    Frío {topWinner.model.coldHours} h
                  </span>
                  {topWinner.model.hotHours > 0 && (
                    <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-amber-200">
                      Calor {topWinner.model.hotHours} h
                    </span>
                  )}
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[#ece0d8]">
                    Base {topWinner.model.baseDiameterCm} cm · Alto {topWinner.model.heightCm} cm
                  </span>
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-[#ece0d8]">
                    {TIER_LABELS[topWinner.model.priceTier]}
                  </span>
                  {region === "ES" && topWinnerLive?.price_display && (
                    <span className="rounded-lg bg-emerald-500/25 px-2.5 py-1 font-black text-emerald-200">
                      {topWinnerLive.price_display}
                      {topWinnerLive.in_stock && !topWinnerLive.is_out_of_stock
                        ? " · ✓ En stock"
                        : ""}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs text-[#ece0d8]/75">
                  <strong>Cierre:</strong> {topWinner.model.lidType} ·{" "}
                  <strong>Material:</strong> {topWinner.model.materialLabel}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <AmazonButton
                    queryES={topWinner.model.queryES}
                    queryUS={topWinner.model.queryUS}
                    asinES={topWinnerLive?.asin}
                    directUrlES={region === "ES" ? topWinnerLive?.detail_page_url : null}
                    regionOverride={region}
                  />
                  {publishedSet.has(topWinner.model.articleSlug) && (
                    <Link
                      href={`/${topWinner.model.articleSlug}/`}
                      className="text-sm font-black text-white underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-[#ff9da2]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
              {rankedResults.slice(1).map((item, idx) => {
                const altLive =
                  region === "ES" ? pickBestLiveItem(liveSearches[item.model.queryES]) : null;
                return (
                <div
                  key={item.model.id}
                  className="flex flex-col justify-between rounded-[1.5rem] border border-white/12 bg-white/[0.04] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-bold text-[#ff9da2]">Alternativa #{idx + 2}</span>
                      <span className="text-[#ece0d8]/70">{item.score}%</span>
                    </div>
                    <h4 className="mt-2 text-base font-black leading-snug text-white">
                      {item.model.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#ece0d8]/75">
                      {item.model.highlight}
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-[#ece0d8]/65">
                      {item.model.capacityLabel} · {TIER_LABELS[item.model.priceTier]}
                    </p>
                    {region === "ES" && altLive?.price_display && (
                      <p className="mt-1.5 font-mono text-xs font-black text-emerald-300">
                        {altLive.price_display}
                        {altLive.in_stock && !altLive.is_out_of_stock ? " · ✓ En stock" : ""}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <AmazonButton
                      queryES={item.model.queryES}
                      queryUS={item.model.queryUS}
                      asinES={altLive?.asin}
                      directUrlES={region === "ES" ? altLive?.detail_page_url : null}
                      regionOverride={region}
                      compact
                      label="Ver en Amazon"
                      className="w-full"
                    />
                    {publishedSet.has(item.model.articleSlug) && (
                      <Link
                        href={`/${item.model.articleSlug}/`}
                        className="text-center text-xs font-bold text-[#ece0d8]/85 underline hover:text-white"
                      >
                        Ver análisis técnico
                      </Link>
                    )}
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

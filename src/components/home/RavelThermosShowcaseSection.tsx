"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelThermosShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="termos" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Thermal Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="termos-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos mundos.
          <br />
          Un mismo vacío.
        </h2>

        {/* Row 1: Frío Extremo 24–48h */}
        <article id="frio" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de botella térmica deportiva y vaso tumbler de acero inoxidable 18/8 con hielo y boquilla antifugas"
            >
              <rect x="44" y="64" width="512" height="472" rx="34" fill="#f7efe8" stroke="#100d0c" strokeWidth="5" />
              <line x1="88" y1="454" x2="512" y2="454" stroke="#100d0c" strokeWidth="3" strokeDasharray="12 10" strokeOpacity="0.22" />

              {/* Sports Bottle (Left) */}
              <g transform="translate(215 315)">
                <rect x="-56" y="-128" width="112" height="266" rx="28" fill="#0a2a9c" stroke="#100d0c" strokeWidth="5" />
                <rect x="-44" y="-164" width="88" height="40" rx="12" fill="#100d0c" />
                <path d="M -26 -164 A 26 26 0 0 1 26 -164" fill="none" stroke="#c8101a" strokeWidth="9" strokeLinecap="round" />
                <rect x="-58" y="88" width="116" height="50" rx="16" fill="#100d0c" />
                <rect x="-26" y="-66" width="52" height="52" rx="10" fill="#ffffff" fillOpacity="0.88" transform="rotate(-12)" />
                <rect x="-14" y="6" width="40" height="40" rx="8" fill="#ffffff" fillOpacity="0.72" transform="rotate(14)" />
              </g>

              {/* Tumbler with Straw & Handle (Right) */}
              <g transform="translate(385 322)">
                <rect x="-8" y="-212" width="16" height="84" rx="7" fill="#c8101a" />
                <path d="M 52 -90 L 98 -82 L 90 48 L 44 58" fill="none" stroke="#100d0c" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
                <polygon points="-60,-118 60,-118 42,130 -42,130" fill="#ece0d8" stroke="#100d0c" strokeWidth="5" strokeLinejoin="round" />
                <rect x="-66" y="-140" width="132" height="26" rx="9" fill="#100d0c" />
                <rect x="-48" y="-24" width="96" height="58" rx="10" fill="#0a2a9c" />
                <text x="0" y="13" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">
                  48H
                </text>
              </g>
            </svg>
          </div>

          <div className="row-copy">
            <h3>Frío extremo.</h3>
            <p>
              Botellas deportivas 100% herméticas como <strong>Owala FreeSip</strong>,{" "}
              <strong>Hydro Flask</strong> y <strong>YETI Rambler</strong> junto a vasos tumbler
              con base para posavasos de coche como <strong>Stanley Quencher</strong>. Agua helada
              hasta 48 horas sin condensación en tu mochila.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/categoria/botellas-termicas-deportivas/" className="more">
                Explorar botellas de frío
              </Link>
              <a href="#recomendador" className="btn">
                Filtrar por horas de frío
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Calor Blindado, Café & Comida */}
        <article id="calor" className="row">
          <div className="row-copy row-alt-copy" style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}>
            <h3>Calor blindado.</h3>
            <p>
              Tazas de café <strong>Contigo Autoseal</strong>, <strong>Zojirushi</strong> y{" "}
              <strong>Fellow Carter</strong> con interior cerámico que no altera el sabor, además
              de termos clásicos de 1 L para montaña y mate y <em>food jars</em>{" "}
              <strong>Thermos Stainless King</strong> para almorzar caliente sin microondas.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/categoria/termos-cafe-viaje/" className="more">
                Ver termos de café y comida
              </Link>
              <a href="#recomendador" className="btn">
                Recomendar mi termo
              </a>
            </div>
          </div>

          <div ref={visual2Ref} className="row-visual row-alt-visual" style={{ order: 2 }}>
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de termo clásico de gran capacidad para café o mate y termo de boca ancha para comida caliente"
            >
              <rect x="44" y="64" width="512" height="472" rx="34" fill="#f7efe8" stroke="#100d0c" strokeWidth="5" />
              <line x1="88" y1="454" x2="512" y2="454" stroke="#100d0c" strokeWidth="3" strokeDasharray="12 10" strokeOpacity="0.22" />

              {/* Classic 1.2L Vacuum Flask (Left) */}
              <g transform="translate(212 314)">
                <path d="M 52 -78 L 90 -66 L 90 66 L 52 78" fill="none" stroke="#100d0c" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="-54" y="-134" width="108" height="272" rx="20" fill="#7a4a00" stroke="#100d0c" strokeWidth="5" />
                <rect x="-48" y="-176" width="96" height="48" rx="14" fill="#100d0c" />
                <rect x="-54" y="-134" width="108" height="16" fill="#c8101a" />
                <rect x="-34" y="-42" width="68" height="86" rx="10" fill="#ece0d8" />
                <text x="0" y="9" textAnchor="middle" fill="#100d0c" fontSize="21" fontWeight="900" fontFamily="Arial, sans-serif">
                  24H
                </text>
              </g>

              {/* Wide-Mouth Food Jar + Steam (Right) */}
              <g transform="translate(392 346)">
                <path d="M -26 -142 Q -38 -172 -22 -198" fill="none" stroke="#c8101a" strokeWidth="6" strokeLinecap="round" />
                <path d="M 2 -148 Q 16 -178 0 -208" fill="none" stroke="#7a4a00" strokeWidth="6" strokeLinecap="round" />
                <path d="M 28 -142 Q 40 -170 24 -194" fill="none" stroke="#c8101a" strokeWidth="6" strokeLinecap="round" />
                <rect x="-66" y="-82" width="132" height="188" rx="26" fill="#100d0c" />
                <rect x="-70" y="-118" width="140" height="42" rx="14" fill="#c8101a" stroke="#100d0c" strokeWidth="4" />
                <rect x="-48" y="-26" width="96" height="72" rx="14" fill="#ece0d8" />
                <text x="0" y="18" textAnchor="middle" fill="#7a4a00" fontSize="18" fontWeight="900" fontFamily="Arial, sans-serif">
                  18/8
                </text>
              </g>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}

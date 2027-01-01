"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  asin?: string | null;
  title: string;
  badge?: string | null;
  reason?: string | null;
  image_url?: string | null;
  detail_page_url: string;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  live: boolean;
  country: AmazonRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de MiTermo.top. Cuéntame si buscas termo para café antifugas, vaso con sorbete para posavasos de coche, termo de comida o botella deportiva y te recomiendo modelos reales de Stanley, Owala, YETI, Hydro Flask, Contigo o Thermos en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Stanley Quencher H2.0 o Owala FreeSip para llevar en mochila sin fugas?",
  "¿Qué termo mantiene el café caliente 12 h y cabe bajo una cafetera espresso?",
  "¿Cómo quitar el mal olor y moho negro de la tapa de silicona de mi termo?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mitermo-visitor");
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("mitermo_visitor_id");
      if (!vid) {
        vid = `mtr-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mitermo_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestro Recomendador Interactivo en MiTermo.top/recomendador-termos/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, filtra tu botella o termo ideal en MiTermo.top/recomendador-termos/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[560px] w-[min(410px,calc(100vw-28px))] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-white">
            <div>
              <p className="text-sm font-black tracking-tight">Asesor Técnico MiTermo.top</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#ece0d8]/70">
                Online · Termos y Amazon {region === "ES" ? "España" : "USA/Latam"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-[#c8101a] text-white"
                        : "border border-[#100d0c]/12 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>

                {/* Rich visual Amazon product cards inside AI chat */}
                {m.role === "assistant" &&
                  m.recommended_products &&
                  m.recommended_products.length > 0 && (
                    <div className="space-y-2 pr-3">
                      {m.recommended_products.map((prod, pIdx) => {
                        const imgKey = `${idx}-${pIdx}-${prod.asin || prod.title}`;
                        const showLivePrice =
                          prod.country === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display);

                        return (
                          <div
                            key={imgKey}
                            className="rounded-2xl border border-[#100d0c]/15 bg-white p-3 shadow-xs"
                          >
                            <div className="flex items-start gap-3">
                              {prod.image_url && !brokenImgs[imgKey] && (
                                <a
                                  href={prod.detail_page_url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5"
                                >
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={() =>
                                      setBrokenImgs((prev) => ({ ...prev, [imgKey]: true }))
                                    }
                                    className="max-h-13 w-auto object-contain"
                                  />
                                </a>
                              )}

                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {prod.badge && (
                                    <span className="rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                                      {prod.badge}
                                    </span>
                                  )}
                                  {showLivePrice &&
                                  prod.savings_percentage &&
                                  prod.savings_percentage > 0 ? (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-black text-white">
                                      -{prod.savings_percentage}%
                                    </span>
                                  ) : null}
                                </div>

                                <p className="line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                  {prod.title}
                                </p>

                                {prod.reason && (
                                  <p className="line-clamp-2 text-[11px] leading-snug text-[#100d0c]/70">
                                    {prod.reason}
                                  </p>
                                )}

                                {showLivePrice && (
                                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                    <span className="font-mono text-sm font-black text-[#100d0c]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {prod.is_out_of_stock ? (
                                      <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                                        Sin stock
                                      </span>
                                    ) : prod.in_stock ? (
                                      <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                                        ✓ En stock
                                      </span>
                                    ) : null}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="mt-2.5 flex justify-end">
                              <a
                                href={prod.detail_page_url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#c8101a] px-3.5 py-1.5 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                              >
                                <span>
                                  {showLivePrice
                                    ? `Ver en Amazon.es (${prod.price_display})`
                                    : prod.country === "ES"
                                      ? "Ver precio en Amazon España"
                                      : "Ver precio en Amazon USA / Latam"}
                                </span>
                                <span aria-hidden="true">↗</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white px-3.5 py-2 text-xs font-bold text-[#100d0c]/60">
                  Analizando ficha térmica...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && !loading && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-2.5 py-1 text-left text-[11px] font-bold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/15 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre termos, tapas o limpieza..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#f6eee9] px-4 py-2 text-xs font-semibold text-[#100d0c] placeholder:text-[#100d0c]/45"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-45"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#100d0c] px-5 py-3.5 text-sm font-black text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#c8101a]"
          aria-label="Abrir chat asesor de termos"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>Asesor MiTermo</span>
        </button>
      )}
    </div>
  );
}

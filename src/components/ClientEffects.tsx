"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

function extractArticleSlug(pathname: string): string {
  const clean = (pathname || "/").replace(/^\/+|\/+$/g, "");
  if (!clean) return "home";
  const parts = clean.split("/");
  return parts[0] || "home";
}

function isAmazonHost(hostname: string): boolean {
  const h = (hostname || "").toLowerCase();
  return (
    h === "amzn.to" ||
    h.endsWith(".amzn.to") ||
    h === "amazon.es" ||
    h.endsWith(".amazon.es") ||
    h === "amazon.com" ||
    h.endsWith(".amazon.com")
  );
}

/**
 * Global client effects for MiTermo.top:
 * 1. GPU-accelerated [data-reveal] IntersectionObserver (60fps)
 * 2. Mandatory 0ms non-blocking global click tracker for 100% of outbound Amazon clicks
 *    (amazon.es, amazon.com, amzn.to) across AmazonButton, cards, tables, recommender & AI chat.
 *    Never modifies the direct Amazon URL or delays opening the tab.
 */
export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleGlobalClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;

      let parsed: URL;
      try {
        parsed = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (!isAmazonHost(parsed.hostname)) return;

      const payload = {
        action: "track_click",
        category: "amazon",
        target_url: parsed.href,
        page_url: window.location.href,
        article_slug: extractArticleSlug(window.location.pathname),
        article_title: (document.title || "").slice(0, 220),
      };

      const body = JSON.stringify(payload);
      try {
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          const blob = new Blob([body], { type: "application/json" });
          const queued = navigator.sendBeacon(CHAT_ENDPOINT, blob);
          if (queued) return;
        }
      } catch {
        // fall back to keepalive fetch
      }

      try {
        fetch(CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        }).catch(() => {});
      } catch {
        // never block navigation
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  return null;
}

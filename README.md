# MiTermo.top

Guía especializada en español sobre termos, botellas térmicas, vasos tumbler, tazas de café antifugas, food jars y recipientes reutilizables para estudiantes, trabajadores, deportistas y viajeros. Incluye una portada interactiva inspirada en **Ravel Scroll Film** adaptada al universo térmico (escenario fijado por scroll a 60fps con curva monótona cúbica de Hermite, riel rotatorio con cápsula térmica y trazo continuo carmesí SVG auto-dibujable), un **Recomendador Interactivo de Termos y Botellas Térmicas** y **320 guías SEO verificadas** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Recomendador Interactivo (`/recomendador-termos/` y Home `#recomendador`):** 28 modelos reales superventas de Amazon (Stanley, Owala, YETI, Hydro Flask, Contigo, Thermos, Zojirushi, Fellow, Emsa, Kambukka, Chilly's, 24Bottles, LARQ, Simple Modern, BrüMate, Iron Flask, CamelBak, Klean Kanteen, Miniland, Keith Titanium) filtrables por uso, capacidad (`ml`/`oz`), horas de frío/calor, material interior (acero 18/8, cerámica, titanio, 0% plástico), encaje en posavasos de coche (`≤ 7,6 cm`), altura bajo cafetera espresso, hermeticidad en mochila y presupuesto.
- **320 Artículos Únicos (0% Canibalización · 8 Clusters):**
  - **170 artículos transaccionales** (`16 top-ranking`, `84 single-product`, `32 product-type`, `16 brand`, `22 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **150 artículos informativos** enfocados en tendencias de Google Trends en español (sello con plomo en termos, moho en juntas de silicona, eliminación de olores, acero `18/8` vs `18/10` vs `316`, recubrimiento cerámico, pérdida de vacío, seguridad alimentaria, viajes en avión y mantenimiento) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **64 artículos activos el Día 1 (20% = 8 por cluster)** + **256 artículos en bóveda (80%)** liberándose automáticamente en goteo diario (~2,13/día, 20% mensual) durante 120 días en orden Round-Robin.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo 0 ms de Clics Amazon:** conectado a Supabase (`mitermo-chat`, `mitermo_chat_clicks`), registrando el 100% de clics salientes hacia Amazon en segundo plano (`sendBeacon` / `keepalive`) y gestionable en tiempo real desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página de propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 320 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (320 artículos, 20 WebP `< 100 KB`, Amazon, tracking 0 ms, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).

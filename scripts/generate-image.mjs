#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiTermo.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mitermo-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mitermo-images";
const TOKEN = process.env.MITERMO_IMG_TOKEN || "mitermo-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm low-angle editorial tabletop perspective highlighting brushed stainless steel contour and matte powder-coat texture",
  "50mm eye-level three-quarter framing beside a sunlit modern desk and notebook",
  "85mm shallow depth-of-field close-up emphasizing leakproof lid gasket, flip straw detail, and condensation-free wall",
  "45-degree elevated culinary editorial perspective showing wide-mouth food jar with warm steaming soup and metal spoon",
  "wide horizontal golden-hour outdoor trail framing with vacuum flask resting on natural granite boulder",
  "clean Scandinavian kitchen counter profile showing matte thermal coffee mug beside ceramic espresso cup",
  "tight editorial still life on bright oak bench showing replacement lids, reusable straws, silicone boot, and cleaning brushes",
  "overhead 60-degree flat-lay on linen surface with colorful kids insulated bottle, lunch box, and fresh fruit",
  "dynamic three-quarter gym bench perspective highlighting durable matte insulated sports bottle with carry loop",
  "crisp morning car interior console angle showing tapered handled tumbler snugly fitted in standard cup holder",
];

const LIGHTINGS = [
  "crisp early morning Mediterranean sunlight casting soft long shadows across pale travertine",
  "warm late-afternoon golden sunbeams glazing matte powder-coated steel and frosted ice cubes",
  "bright overcast northern European daylight providing neutral accurate metallic reflections without harsh glare",
  "soft architectural skylight inside a bright sunlit specialty coffee bar",
  "clean high-key kitchen window light highlighting rising delicate coffee steam and brushed steel rim",
  "dappled alpine morning light filtering through pine trees onto textured mountain stone",
  "diffused warm home-office daylight across light birch wood and minimalist ceramic accents",
  "crisp studio-grade natural north window illumination accentuating subtle matte textures",
];

const SETTINGS = [
  "minimalist light oak study desk with sunlit plaster wall and soft green indoor plant bokeh",
  "sunlit alpine hiking lookout rock overlooking soft blurred mountain pine ridge",
  "clean contemporary kitchen island with honed cream marble and soft linen cloth",
  "modern car center console parked along a bright coastal road with warm daylight",
  "bright minimalist fitness studio wooden bench beside rolled yoga mat and towel",
  "artisan specialty coffee counter with warm walnut wood and brushed steel espresso portafilter blurred behind",
  "sunny park wooden picnic table with autumn leaves softly out of focus in background",
  "tidy bright European family kitchen breakfast table with ceramic bowl and wooden cutting board",
  "scenic cycling route stone wall beside road bike handlebar softly blurred in background",
  "bright Scandinavian home workshop marble surface neatly arranged with bottle maintenance tools",
];

const PALETTES = [
  "deep cobalt blue steel, warm cream travertine, brushed silver rim, soft daylight white",
  "sage olive matte powder coat, dark espresso walnut, warm amber steam, pale beige stone",
  "terracotta clay tumbler finish, crisp ice white, matte charcoal handle, soft sand backdrop",
  "stealth matte obsidian steel, subtle crimson silicone accent, light birch wood, cool neutral gray",
  "hammered heritage dark forest green, brushed stainless cup, natural granite gray, golden hour light",
  "pastel coral and muted teal accents, clean white marble, soft warm linen, natural green foliage",
  "brushed raw titanium silver, deep slate blue shadow, crisp mountain sky, pale sandstone",
  "warm oat cream matte coating, rich roasted coffee brown, satin black lid, soft morning amber",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    throw new Error(`Could not compress image under 100 KB (got ${buf.length} bytes)`);
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

function buildUniqueSpec(item, idx, usedPrompts) {
  const usedAngles = new Set(usedPrompts.map((u) => u.cameraAngle));
  const usedSettings = new Set(usedPrompts.map((u) => u.setting));
  const usedLightings = new Set(usedPrompts.map((u) => u.lighting));
  const usedPalettes = new Set(usedPrompts.map((u) => u.palette));

  const pick = (arr, usedSet, offset) => {
    for (let i = 0; i < arr.length; i++) {
      const candidate = arr[(offset + i) % arr.length];
      if (!usedSet.has(candidate)) return candidate;
    }
    return arr[offset % arr.length];
  };

  const cameraAngle = pick(CAMERA_ANGLES, usedAngles, idx * 3);
  const setting = pick(SETTINGS, usedSettings, idx * 5 + 1);
  const lighting = pick(LIGHTINGS, usedLightings, idx * 2 + 2);
  const palette = pick(PALETTES, usedPalettes, idx * 3 + 4);
  const subject = item.uniqueVisualBrief || item.title;

  const prompt = `${subject}. Setting: ${setting}. Camera: ${cameraAngle}. Lighting: ${lighting}. Palette: ${palette}. Photorealistic editorial photo, completely unique composition, zero text, zero brand logos, zero watermarks.`;

  return { slug: item.slug, subject, setting, cameraAngle, lighting, palette, prompt };
}

async function generateForItem(item, idx, usedPrompts) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`Refused: ${item.slug} is not a transactional item with requiresImage=true`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`SKIP (exists ${(sz / 1024).toFixed(1)} KB): ${item.slug}`);
      return;
    }
  }

  const currentCount = countExistingImages();
  if (currentCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CEILING REACHED: ${currentCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing additional API call.`
    );
  }

  const spec = buildUniqueSpec(item, idx, usedPrompts);
  console.log(`[${currentCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mitermo-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt: spec.prompt }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok || !data.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const meta = await compressUnderLimit(rawBuf, outPath);

  const nextUsed = usedPrompts.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: spec.slug,
    subject: spec.subject,
    setting: spec.setting,
    cameraAngle: spec.cameraAngle,
    lighting: spec.lighting,
    palette: spec.palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: meta.bytes,
    width: meta.width,
    height: meta.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);
  usedPrompts.length = 0;
  usedPrompts.push(...nextUsed);

  console.log(
    `OK ${item.slug}.webp -> ${(meta.bytes / 1024).toFixed(1)} KB (${meta.width}x${meta.height}, q=${meta.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`SEO plan has ${required.length} requiresImage items (> ${MAX_TOTAL_IMAGES} max)`);
  }

  const usedPrompts = loadUsedPrompts();

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateForItem(required[i], i, usedPrompts);
    }
    console.log(`Done. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx === -1) throw new Error(`Slug ${slug} not found among requiresImage=true items`);
    await generateForItem(required[idx], idx, usedPrompts);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

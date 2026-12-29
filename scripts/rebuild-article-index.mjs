#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json DTO cache from src/content/articles/*.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_FILE = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

function hasValidImage(imgPath) {
  if (!imgPath || typeof imgPath !== "string") return false;
  const abs = path.join(PUBLIC_DIR, imgPath.replace(/^\/+/, ""));
  if (!fs.existsSync(abs)) return false;
  const sz = fs.statSync(abs).size;
  return sz > 0 && sz < MAX_IMAGE_BYTES;
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const index = [];
for (const file of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  const validImg =
    art.type === "transactional" && art.requiresImage && hasValidImage(art.image)
      ? art.image
      : null;

  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.type === "transactional" ? art.transactionalSubtype : null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount || 0,
    requiresImage: Boolean(art.requiresImage && validImg),
    image: validImg,
    imageWidth: validImg ? art.imageWidth || 840 : null,
    imageHeight: validImg ? art.imageHeight || 560 : null,
    imageAlt: validImg ? art.imageAlt || art.title : null,
    readTime: art.readTime || `${Math.max(4, Math.ceil((art.wordCount || 1100) / 210))} min de lectura`,
    seoStatus: art.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);

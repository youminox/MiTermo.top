#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization, Vault Drip & Interlinking Audit for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const VALID_SUBTYPES = new Set(["top-ranking", "single-product", "product-type", "brand", "vs-comparison"]);

let txCount = 0;
let infoCount = 0;
let imgCount = 0;
let indexedCount = 0;
let vaultCount = 0;
const indexedByCluster = new Map();
const totalByCluster = new Map();
const subtypeCounts = new Map();
const vaultPerDay = new Map();

for (const item of plan) {
  totalByCluster.set(item.cluster, (totalByCluster.get(item.cluster) || 0) + 1);

  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug: ${item.slug}`);
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = (item.primaryKeyword || "").toLowerCase().trim();
  if (!kw) errors.push(`Missing primaryKeyword: ${item.slug}`);
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword "${kw}": ${item.slug}`);
  keywords.add(kw);

  const t = (item.title || "").trim();
  if (titles.has(t.toLowerCase())) errors.push(`Duplicate title: ${t}`);
  titles.add(t.toLowerCase());

  const m = (item.metaDescription || "").trim();
  if (metas.has(m.toLowerCase())) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(m.toLowerCase());

  if (item.type === "transactional") {
    txCount++;
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
    }
    subtypeCounts.set(item.transactionalSubtype, (subtypeCounts.get(item.transactionalSubtype) || 0) + 1);
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on ${item.slug}`);
    }
    if (item.requiresImage) {
      imgCount++;
      if (item.seoStatus !== "indexed") {
        errors.push(`requiresImage=true item ${item.slug} MUST be seoStatus="indexed"`);
      }
      if (!item.uniqueVisualBrief) {
        errors.push(`requiresImage=true item ${item.slug} missing uniqueVisualBrief`);
      }
    }
  } else if (item.type === "informational") {
    infoCount++;
    if (item.requiresImage) errors.push(`Informational item ${item.slug} MUST NOT require image`);
    if (item.transactionalSubtype !== null) {
      errors.push(`Informational item ${item.slug} must have transactionalSubtype=null`);
    }
  } else {
    errors.push(`Unknown type on ${item.slug}: ${item.type}`);
  }

  if (item.seoStatus === "indexed") {
    indexedCount++;
    indexedByCluster.set(item.cluster, (indexedByCluster.get(item.cluster) || 0) + 1);
  } else if (item.seoStatus === "vault") {
    vaultCount++;
    vaultPerDay.set(item.releaseAt, (vaultPerDay.get(item.releaseAt) || 0) + 1);
  } else {
    errors.push(`Invalid seoStatus on ${item.slug}: ${item.seoStatus}`);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`${item.slug} references missing relatedClusterSlug ${rel}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(`${item.slug} (${item.releaseAt}) links to future vault ${rel} (${target.releaseAt})`);
    }
  }
}

if (plan.length !== 320) errors.push(`Expected 320 total entries, found ${plan.length}`);
if (txCount !== 170) errors.push(`Expected 170 transactional entries, found ${txCount}`);
if (infoCount !== 150) errors.push(`Expected 150 informational entries, found ${infoCount}`);
if (imgCount !== 20) errors.push(`Expected exactly 20 requiresImage=true entries, found ${imgCount}`);
if (indexedCount !== 64) errors.push(`Expected 64 Day-1 indexed (20%), found ${indexedCount}`);
if (vaultCount !== 256) errors.push(`Expected 256 vault (80%), found ${vaultCount}`);

for (const [cluster, total] of totalByCluster.entries()) {
  const active = indexedByCluster.get(cluster) || 0;
  if (active < 3) errors.push(`Cluster ${cluster} has only ${active} active Day-1 items (min 3)`);
  if (total !== 40) errors.push(`Cluster ${cluster} expected 40 total items, found ${total}`);
}

for (const [day, cnt] of vaultPerDay.entries()) {
  if (cnt > 4) errors.push(`Vault release spike on ${day}: ${cnt} items (max 4/day)`);
}

console.log("=== SEO PLAN VALIDATION (MiTermo.top) ===");
console.log(
  `Total: ${plan.length} | TX: ${txCount} | INFO: ${infoCount} | Images: ${imgCount} | Indexed Day-1: ${indexedCount} | Vault: ${vaultCount}`
);
console.log("Subtypes:", Object.fromEntries(subtypeCounts));
console.log("Day-1 Indexed per Cluster:", Object.fromEntries(indexedByCluster));

if (errors.length > 0) {
  console.error(`\nSEO PLAN VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN VALIDATION PASSED (0 errors).");

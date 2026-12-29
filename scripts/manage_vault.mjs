#!/usr/bin/env node
/**
 * Vault CLI for MiTermo.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Date().toISOString().slice(0, 10);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";

if (cmd === "status") {
  let active = 0;
  let vault = 0;
  const byMonth = new Map();

  for (const item of plan) {
    const published = item.seoStatus === "indexed" || item.releaseAt <= todayIso;
    if (published) active++;
    else vault++;
    const ym = (item.releaseAt || "unknown").slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }

  console.log(`=== MiTermo.top Vault Status (${todayIso}) ===`);
  console.log(`Total: ${plan.length} | Active/Indexed: ${active} | In Vault: ${vault}`);
  console.log("Release Schedule by Month:");
  for (const [ym, count] of [...byMonth.entries()].sort()) {
    console.log(`  ${ym}: ${count} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const countIdx = process.argv.indexOf("--count");
  const count = countIdx !== -1 ? Number.parseInt(process.argv[countIdx + 1] || "5", 10) : 5;
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compact = "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compact, "utf8");
  console.log(`Released ${candidates.length} vault articles to ${todayIso}. Run rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(1);

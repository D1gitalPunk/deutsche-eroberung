import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
import * as esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const out = path.join(__dirname, ".count-bundle.cjs");
const require = createRequire(import.meta.url);
const target = process.argv[2] || "neandertaler";

await esbuild.build({
  entryPoints: [path.join(root, `src/data/articles/${target}.js`)],
  bundle: true,
  platform: "node",
  format: "cjs",
  outfile: out,
  logLevel: "silent",
});

const mod = require(out);
const art = mod.ARTICLE_NEANDERTALER || mod.ARTICLE_EISZEITKUNST || mod.ARTICLE_BANDKERAMIK || mod.ARTICLE_NEBRA || mod.ARTICLE_KELTEN || Object.values(mod).find((v) => v?.blocks);

function words(t) {
  return String(t || "")
    .replace(/\[[^\]]+\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const parts = [];
parts.push(art.headline, art.summary);
(art.takeaways || []).forEach((t) => parts.push(t));
(art.glossary || []).forEach((g) => parts.push(`${g.term} ${g.text}`));
(art.blocks || []).forEach((b) => {
  if (b.text) parts.push(b.text);
  if (b.caption) parts.push(b.caption);
  if (b.credit) parts.push(b.credit);
  if (b.headers) parts.push(b.headers.join(" "));
  (b.rows || []).forEach((r) => parts.push(r.join(" ")));
  (b.items || []).forEach((i) => parts.push([i.label, i.value, i.year, i.text].filter(Boolean).join(" ")));
});
(art.faq || []).forEach((f) => parts.push(`${f.q} ${f.a}`));

const prose = (art.blocks || [])
  .filter((b) => ["p", "callout", "h2", "h3"].includes(b.type))
  .map((b) => b.text || "")
  .join(" ");

console.log("article", art.id);
console.log("total_readable_words", words(parts.join(" ")));
console.log("prose_h2_h3_p_callout", words(prose));
console.log("blocks", art.blocks?.length || 0);
fs.unlinkSync(out);

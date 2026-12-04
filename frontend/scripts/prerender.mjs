/**
 * Post-build prerender: writes static HTML for public season + article routes,
 * plus sitemap.xml and robots.txt.
 *
 * Usage: node scripts/prerender.mjs
 * Expects: npm run build already produced frontend/build/index.html
 */
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const buildDir = path.join(root, "build");
const bundlePath = path.join(__dirname, ".prerender-bundle.cjs");
const require = createRequire(import.meta.url);

async function bundle() {
  await esbuild.build({
    entryPoints: [path.join(__dirname, "prerender-entry.js")],
    bundle: true,
    platform: "node",
    format: "cjs",
    outfile: bundlePath,
    logLevel: "warning",
    plugins: [
      {
        name: "alias-and-stubs",
        setup(build) {
          build.onResolve({ filter: /^@\// }, (args) => {
            const rel = args.path.slice(2);
            const base = path.join(root, "src", rel);
            const candidates = [
              base,
              `${base}.js`,
              `${base}.jsx`,
              path.join(base, "index.js"),
            ];
            const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
            if (!found) return { errors: [{ text: `Cannot resolve ${args.path}` }] };
            return { path: found };
          });
          build.onResolve({ filter: /\.(css|svg|png|jpe?g|webp|gif)$/ }, (args) => ({
            path: args.path,
            namespace: "stub-asset",
          }));
          build.onLoad({ filter: /.*/, namespace: "stub-asset" }, () => ({
            contents: "module.exports = '';",
            loader: "js",
          }));
        },
      },
    ],
    define: {
      "process.env.REACT_APP_SITE_URL": JSON.stringify(process.env.REACT_APP_SITE_URL || "https://deutsche-eroberung.de"),
      "process.env.NODE_ENV": JSON.stringify("production"),
    },
  });
  return require(bundlePath);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function injectHead(html, tags) {
  let out = html;
  // Replace <title>…</title>
  const titleTag = tags.find((t) => t.tag === "title");
  if (titleTag) {
    out = out.replace(/<title>[^<]*<\/title>/i, `<title>${titleTag.children}</title>`);
  }
  // Drop the shell/generic description so only the page-specific one remains
  out = out.replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, "");
  const headBits = tags
    .filter((t) => t.tag !== "title")
    .map((t) => {
      if (t.tag === "script") {
        const attrs = Object.entries(t.attrs || {}).map(([k, v]) => `${k}="${v}"`).join(" ");
        return `<script ${attrs}>${t.children}</script>`;
      }
      const attrs = Object.entries(t.attrs || {}).map(([k, v]) => `${k}="${String(v).replace(/"/g, "&quot;")}"`).join(" ");
      return `<${t.tag} ${attrs} />`;
    })
    .join("\n    ");
  out = out.replace(/<\/head>/i, `    ${headBits}\n  </head>`);
  return out;
}

function injectRoot(html, body) {
  return html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${body}\n    <noscript>Bitte JavaScript aktivieren, um Deutsche Eroberung interaktiv zu nutzen. Der Artikeltext ist oben lesbar.</noscript></div>`,
  );
}

function writePage(indexHtml, routePath, seo, bodyHtml, seoToHeadTags) {
  const tags = seo ? seoToHeadTags(seo) : [];
  let page = injectHead(indexHtml, tags);
  page = injectRoot(page, bodyHtml);
  const outFile = path.join(buildDir, ...routePath.split("/").filter(Boolean), "index.html");
  ensureDir(outFile);
  fs.writeFileSync(outFile, page, "utf8");
  return routePath;
}

async function main() {
  if (!fs.existsSync(path.join(buildDir, "index.html"))) {
    console.error("prerender: build/index.html missing — run craco build first");
    process.exit(1);
  }

  const {
    ERAS,
    buildArticleSeo,
    buildSeasonSeo,
    seoToHeadTags,
    renderArticleShell,
    renderSeasonShell,
  } = await bundle();

  const indexHtml = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");
  const urls = [];

  for (const era of ERAS) {
    const seasonPath = `/spiel/epoche/${era.id}`;
    const seasonSeo = buildSeasonSeo(era);
    writePage(indexHtml, seasonPath, seasonSeo, renderSeasonShell(era), seoToHeadTags);
    if ((era.articles || []).length > 0) urls.push(seasonPath);

    for (const art of era.articles || []) {
      const artPath = `/spiel/epoche/${era.id}/artikel/${art.id}`;
      const artSeo = buildArticleSeo(era, art);
      writePage(indexHtml, artPath, artSeo, renderArticleShell(era, art), seoToHeadTags);
      urls.push(artPath);
    }
  }

  const site = (process.env.REACT_APP_SITE_URL || "https://deutsche-eroberung.de").replace(/\/$/, "");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}/</loc></url>
  <url><loc>${site}/shop</loc></url>
${urls.map((u) => `  <url><loc>${site}${u}</loc></url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(buildDir, "sitemap.xml"), sitemap, "utf8");
  fs.writeFileSync(
    path.join(buildDir, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`,
    "utf8",
  );

  // cleanup bundle
  try { fs.unlinkSync(bundlePath); } catch { /* ignore */ }

  console.log(`prerender: wrote ${urls.length} content URLs + sitemap.xml`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

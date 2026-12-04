/**
 * Entry bundled by esbuild for post-build prerendering.
 * Exports season/article data and pure HTML + SEO helpers (no browser APIs).
 */
import { ERAS } from "../src/data/eras.js";
import { buildArticleSeo, buildSeasonSeo, seoToHeadTags, articlePlainText } from "../src/lib/seo.js";

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineToHtml(text) {
  const src = String(text ?? "");
  return esc(src)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function blocksToHtml(blocks) {
  if (!blocks?.length) return "";
  return blocks.map((b) => {
    if (b.type === "h2") return `<h2>${esc(b.text)}</h2>`;
    if (b.type === "h3") return `<h3>${esc(b.text)}</h3>`;
    if (b.type === "p") return `<p>${inlineToHtml(b.text)}</p>`;
    if (b.type === "callout") return `<aside><p>${inlineToHtml(b.text)}</p></aside>`;
    if (b.type === "figure") {
      return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt || "")}" width="${b.width || ""}" height="${b.height || ""}" /><figcaption>${esc(b.caption || "")}</figcaption></figure>`;
    }
    if (b.type === "table") {
      const head = b.headers?.length
        ? `<thead><tr>${b.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>`
        : "";
      const body = `<tbody>${(b.rows || []).map((row) => `<tr>${row.map((c) => `<td>${inlineToHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
      return `<table>${head}${body}</table>`;
    }
    if (b.type === "stats") {
      return `<div>${(b.items || []).map((i) => `<div><strong>${esc(i.value)}</strong> ${esc(i.label)}</div>`).join("")}</div>`;
    }
    if (b.type === "timeline") {
      return `<ol>${(b.items || []).map((i) => `<li><strong>${esc(i.year)}</strong> ${inlineToHtml(i.text)}</li>`).join("")}</ol>`;
    }
    return "";
  }).join("\n");
}

function articleBodyHtml(art) {
  if (art.blocks?.length) return blocksToHtml(art.blocks);
  return (art.body || []).map((p) => `<p>${esc(p)}</p>`).join("\n");
}

function renderArticleShell(era, art) {
  const title = art.headline || art.title;
  const answer = art.answer?.heading && art.answer?.text
    ? `<section><h2>${esc(art.answer.heading)}</h2><p>${inlineToHtml(art.answer.text)}</p></section>`
    : "";
  const takeaways = (art.takeaways || []).map((t) => `<li>${inlineToHtml(t)}</li>`).join("");
  const faq = (art.faq || []).map((f) => `<details><summary>${esc(f.q)}</summary><p>${inlineToHtml(f.a)}</p></details>`).join("");
  const weiter = (art.weiterlesen || [])
    .map((l) => `<li><a href="/spiel/epoche/${esc(era.id)}/artikel/${esc(l.id)}">${esc(l.label)}</a></li>`)
    .join("");
  const sources = (art.sources || []).map((s) => `<li>${esc(s)}</li>`).join("");
  return `
<main>
  <article>
    <p>Saison ${esc(era.num)} · ${esc(era.title)}</p>
    <h1>${esc(title)}</h1>
    <p>${esc(art.summary || "")}</p>
    ${answer}
    ${takeaways ? `<section><h2>Das Wichtigste</h2><ol>${takeaways}</ol></section>` : ""}
    ${articleBodyHtml(art)}
    ${faq ? `<section><h2>Häufige Fragen</h2>${faq}</section>` : ""}
    ${weiter ? `<section><h2>Weiterlesen</h2><ul>${weiter}</ul></section>` : ""}
    ${sources ? `<section><h2>Quellen</h2><ul>${sources}</ul></section>` : ""}
  </article>
</main>`;
}

function renderSeasonShell(era) {
  const articles = (era.articles || [])
    .map((a) => `<li><a href="/spiel/epoche/${esc(era.id)}/artikel/${esc(a.id)}">${esc(a.title)}</a> — ${esc(a.summary || "")}</li>`)
    .join("");
  return `
<main>
  <article>
    <p>Saison ${esc(era.num)}</p>
    <h1>${esc(era.title)}</h1>
    <p>${esc(era.period || "")}</p>
    <p>${esc(era.overview || era.focus || "")}</p>
    ${articles ? `<section><h2>Lexikon</h2><ul>${articles}</ul></section>` : ""}
  </article>
</main>`;
}

export {
  ERAS,
  buildArticleSeo,
  buildSeasonSeo,
  seoToHeadTags,
  articlePlainText,
  renderArticleShell,
  renderSeasonShell,
};

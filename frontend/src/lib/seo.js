const SITE_NAME = "Deutsche Eroberung";
const DEFAULT_SITE_URL = (typeof process !== "undefined" && process.env?.REACT_APP_SITE_URL) || "https://deutsche-eroberung.de";

export function siteUrl(path = "") {
  const base = String(DEFAULT_SITE_URL).replace(/\/$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(url) {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return siteUrl(url);
}

function readingMinutesFromText(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** FAQ answers may contain Inline markdown; JSON-LD needs plain text. */
export function plainTextFromInlineMarkdown(text) {
  return String(text || "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}

export function articlePlainText(art) {
  if (!art) return "";
  if (art.blocks?.length) {
    return art.blocks
      .map((b) => {
        if (b.type === "p" || b.type === "callout" || b.type === "h2" || b.type === "h3") return b.text || "";
        if (b.type === "table") return [b.caption, ...(b.rows || []).flat()].filter(Boolean).join(" ");
        if (b.type === "stats") return (b.items || []).map((i) => `${i.label} ${i.value}`).join(" ");
        if (b.type === "timeline") return (b.items || []).map((i) => `${i.year} ${i.text}`).join(" ");
        if (b.type === "figure") return b.caption || b.alt || "";
        return "";
      })
      .join(" ");
  }
  return (art.body || []).join(" ");
}

export function buildSeasonSeo(era) {
  if (!era) return null;
  const path = `/spiel/epoche/${era.id}`;
  const title = `Saison ${era.num}: ${era.title} | ${SITE_NAME}`;
  const description = era.overview || era.focus || "";
  const hasArticles = (era.articles || []).length > 0;
  return {
    title,
    description: description.slice(0, 160),
    canonical: siteUrl(path),
    image: absoluteUrl(era.image),
    type: "website",
    noindex: !hasArticles,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Saison ${era.num}: ${era.title}`,
        description,
        url: siteUrl(path),
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: siteUrl() },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: siteUrl("/") },
          { "@type": "ListItem", position: 2, name: era.title, item: siteUrl(path) },
        ],
      },
    ],
  };
}

export function buildArticleSeo(era, art) {
  if (!era || !art) return null;
  const path = `/spiel/epoche/${era.id}/artikel/${art.id}`;
  const headline = art.headline || art.title;
  const description = art.seo?.description || art.summary || "";
  const image = absoluteUrl(art.seo?.image || era.image);
  const published = art.seo?.published;
  const updated = art.seo?.updated || published;
  const plain = articlePlainText(art);
  const minutes = readingMinutesFromText(plain);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline,
      description,
      image: image ? [image] : undefined,
      datePublished: published,
      dateModified: updated,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl() },
      mainEntityOfPage: siteUrl(path),
      inLanguage: "de-DE",
      timeRequired: `PT${minutes}M`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: siteUrl("/") },
        { "@type": "ListItem", position: 2, name: era.title, item: siteUrl(`/spiel/epoche/${era.id}`) },
        { "@type": "ListItem", position: 3, name: art.title, item: siteUrl(path) },
      ],
    },
  ];

  if (art.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: art.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: plainTextFromInlineMarkdown(item.a) },
      })),
    });
  }

  return {
    title: art.seo?.title || `${art.title} | ${SITE_NAME}`,
    description,
    canonical: siteUrl(path),
    image,
    type: "article",
    published,
    updated,
    jsonLd,
    readingMinutes: minutes,
  };
}

export function seoToHeadTags(seo) {
  if (!seo) return [];
  const tags = [
    { tag: "title", children: seo.title },
    { tag: "meta", attrs: { name: "description", content: seo.description || "" } },
    { tag: "link", attrs: { rel: "canonical", href: seo.canonical } },
    { tag: "meta", attrs: { property: "og:title", content: seo.title } },
    { tag: "meta", attrs: { property: "og:description", content: seo.description || "" } },
    { tag: "meta", attrs: { property: "og:url", content: seo.canonical } },
    { tag: "meta", attrs: { property: "og:type", content: seo.type || "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: SITE_NAME } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: seo.title } },
    { tag: "meta", attrs: { name: "twitter:description", content: seo.description || "" } },
  ];
  if (seo.image) {
    tags.push({ tag: "meta", attrs: { property: "og:image", content: seo.image } });
    tags.push({ tag: "meta", attrs: { name: "twitter:image", content: seo.image } });
  }
  if (seo.noindex) tags.push({ tag: "meta", attrs: { name: "robots", content: "noindex,follow" } });
  if (seo.published) tags.push({ tag: "meta", attrs: { property: "article:published_time", content: seo.published } });
  if (seo.updated) tags.push({ tag: "meta", attrs: { property: "article:modified_time", content: seo.updated } });
  (seo.jsonLd || []).forEach((obj, i) => {
    tags.push({ tag: "script", attrs: { type: "application/ld+json", "data-seo": `ld-${i}` }, children: JSON.stringify(obj) });
  });
  return tags;
}

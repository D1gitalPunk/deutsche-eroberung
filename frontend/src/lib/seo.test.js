import { ERAS } from "@/data/eras";
import { buildArticleSeo, buildSeasonSeo, seoToHeadTags, articlePlainText, plainTextFromInlineMarkdown } from "@/lib/seo";

const SITE_00 = ERAS.find((e) => e.id === "epoche-00");
const S00_IDS = [
  "neandertaler",
  "eiszeitkunst",
  "bandkeramik",
  "nebra",
  "kelten",
  "germanen",
  "kimbern-caesar",
  "varusschlacht",
  "limes",
  "roemerstaedte",
  "koeln-321",
  "voelkerwanderung",
  "burgunder",
];

const NAV_FAQ = /was kommt nach diesem artikel|was lesen nach diesem artikel/i;

function wordCount(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

describe("buildSeasonSeo", () => {
  it("marks seasons without articles as noindex", () => {
    const seo = buildSeasonSeo({
      id: "epoche-xx",
      num: "xx",
      title: "Leere Test-Saison",
      overview: "Nur für den noindex-Test.",
      articles: [],
    });
    expect(seo.noindex).toBe(true);
  });

  it("indexes the filled Bundesrepublik heute season", () => {
    const era = ERAS.find((e) => e.id === "epoche-11");
    const seo = buildSeasonSeo(era);
    expect(seo.noindex).toBe(false);
    expect(seo.title).toMatch(/Bundesrepublik|heute/);
    expect(era.articles.length).toBe(9);
  });

  it("indexes the filled Weimar season", () => {
    const era = ERAS.find((e) => e.id === "epoche-08");
    const seo = buildSeasonSeo(era);
    expect(seo.noindex).toBe(false);
    expect(seo.title).toContain("Weimar");
  });

  it("indexes the filled NS-Zeit season", () => {
    const era = ERAS.find((e) => e.id === "epoche-09");
    const seo = buildSeasonSeo(era);
    expect(seo.noindex).toBe(false);
    expect(seo.title).toMatch(/NS|Weltkrieg/);
    expect(era.sensitive).toBe(true);
  });

  it("indexes the filled Kaiserreich season", () => {
    const era = ERAS.find((e) => e.id === "epoche-07");
    const seo = buildSeasonSeo(era);
    expect(seo.noindex).toBe(false);
    expect(seo.title).toContain("Kaiserreich");
  });

  it("indexes seasons with articles", () => {
    const era = ERAS.find((e) => e.id === "epoche-00");
    const seo = buildSeasonSeo(era);
    expect(seo.noindex).toBe(false);
    expect(seo.canonical).toContain("/spiel/epoche/epoche-00");
  });
});

describe("buildArticleSeo", () => {
  it("builds Neandertaler article SEO with FAQ JSON-LD", () => {
    const era = ERAS.find((e) => e.id === "epoche-00");
    const art = era.articles.find((a) => a.id === "neandertaler");
    const seo = buildArticleSeo(era, art);
    expect(seo.title).toMatch(/Neandertaler/);
    expect(seo.canonical).toContain("/artikel/neandertaler");
    expect(seo.jsonLd.some((j) => j["@type"] === "FAQPage")).toBe(true);
    expect(seo.readingMinutes).toBeGreaterThanOrEqual(5);
  });

  it("does not mid-cut article descriptions at 160 chars", () => {
    const art = SITE_00.articles.find((a) => a.id === "nebra");
    const seo = buildArticleSeo(SITE_00, art);
    expect(seo.description).toBe(art.seo.description);
    expect(seo.description.length).toBeLessThanOrEqual(155);
  });
});

describe("Saison 00 SEO briefs", () => {
  it.each(S00_IDS)("%s: title ≤60, description ≤155, answer 40–60 words, FAQ hygiene", (id) => {
    const art = SITE_00.articles.find((a) => a.id === id);
    expect(art).toBeTruthy();
    const seo = buildArticleSeo(SITE_00, art);

    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.title).toMatch(/\| Deutsche Eroberung$/);
    expect(seo.description.length).toBeLessThanOrEqual(155);
    expect(seo.description.length).toBeGreaterThan(40);
    expect(seo.description).toBe(art.seo.description);

    expect(art.answer?.heading).toBeTruthy();
    expect(art.answer?.text).toBeTruthy();
    const answerWords = wordCount(art.answer.text);
    expect(answerWords).toBeGreaterThanOrEqual(40);
    expect(answerWords).toBeLessThanOrEqual(60);

    expect(art.faq?.length).toBeGreaterThan(0);
    expect(art.faq?.length).toBeLessThanOrEqual(9);
    for (const item of art.faq) {
      expect(NAV_FAQ.test(item.q)).toBe(false);
      const words = wordCount(item.a);
      expect(words).toBeGreaterThanOrEqual(40);
      expect(words).toBeLessThanOrEqual(60);
    }

    const faqLd = seo.jsonLd.find((j) => j["@type"] === "FAQPage");
    expect(faqLd.mainEntity).toHaveLength(art.faq.length);
    faqLd.mainEntity.forEach((entity, i) => {
      expect(entity.name).toBe(art.faq[i].q);
      expect(entity.acceptedAnswer.text).toBe(plainTextFromInlineMarkdown(art.faq[i].a));
      expect(entity.acceptedAnswer.text).not.toMatch(/\[[^\]]+\]\([^)]+\)/);
    });
    expect(art.faq.some((item) => item.q === art.answer.heading)).toBe(false);
  });
});

describe("plainTextFromInlineMarkdown", () => {
  it("strips links and bold markers", () => {
    expect(plainTextFromInlineMarkdown("Siehe [Germanen](/spiel/epoche/epoche-00/artikel/germanen) und **Tacitus**.")).toBe(
      "Siehe Germanen und Tacitus.",
    );
  });
});

describe("seoToHeadTags", () => {
  it("emits title and canonical", () => {
    const era = ERAS.find((e) => e.id === "epoche-00");
    const tags = seoToHeadTags(buildSeasonSeo(era));
    expect(tags.find((t) => t.tag === "title").children).toBeTruthy();
    expect(tags.some((t) => t.tag === "link" && t.attrs.rel === "canonical")).toBe(true);
  });
});

describe("articlePlainText", () => {
  it("flattens blocks", () => {
    const text = articlePlainText({
      blocks: [
        { type: "h2", text: "Titel" },
        { type: "p", text: "Absatz **fett**" },
      ],
    });
    expect(text).toContain("Titel");
    expect(text).toContain("Absatz");
  });
});

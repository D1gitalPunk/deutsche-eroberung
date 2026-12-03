import { ERAS } from "@/data/eras";
import { buildArticleSeo, buildSeasonSeo, seoToHeadTags, articlePlainText } from "@/lib/seo";

describe("buildSeasonSeo", () => {
  it("marks empty seasons as noindex", () => {
    const empty = ERAS.find((e) => e.id === "epoche-05");
    const seo = buildSeasonSeo(empty);
    expect(seo.noindex).toBe(true);
    expect(seo.title).toContain("Absolutismus");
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

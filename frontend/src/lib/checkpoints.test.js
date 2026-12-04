import { ARTICLE_NEANDERTALER } from "@/data/articles/neandertaler";
import { SEASON_00 } from "@/data/season00";
import { SEASON_01 } from "@/data/season01";
import { passed } from "@/lib/game";
import {
  campaignProgress,
  checkpointPassed,
  inspectCheckpoints,
  sliceCheckpoints,
} from "@/lib/checkpoints";

describe("checkpoint slices", () => {
  it("splits Neandertaler into 4 checkpoints and keeps every heading", () => {
    const steps = sliceCheckpoints(ARTICLE_NEANDERTALER);
    const sourceHeadings = ARTICLE_NEANDERTALER.blocks.filter((block) => block.type === "h2").map((block) => block.id);
    const slicedHeadings = steps.flatMap((step) => step.blocks.filter((block) => block.type === "h2").map((block) => block.id));
    expect(steps.map((step) => step.id)).toEqual(["fund", "leben", "vergleich", "erbe"]);
    expect(slicedHeadings).toEqual(sourceHeadings);
    expect(steps[0].blocks.some((block) => block.type === "p")).toBe(true);
  });

  it("gives every long Saison 00 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_00.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "neandertaler", "eiszeitkunst", "bandkeramik", "nebra", "kelten", "germanen",
      "kimbern-caesar", "varusschlacht", "limes", "roemerstaedte", "koeln-321",
      "voelkerwanderung", "burgunder",
    ]);
    for (const article of articles) {
      const source = article.blocks.filter((block) => block.type === "h2").map((block) => block.id);
      const steps = sliceCheckpoints(article);
      const sliced = steps.flatMap((item) => item.blocks.filter((block) => block.type === "h2").map((block) => block.id));
      expect(sliced).toEqual(source);
      expect(steps.every((item) => item.questions.length >= 1)).toBe(true);
      expect(article.questions).toHaveLength(steps.reduce((sum, item) => sum + item.questions.length, 0));
    }
  });

  it("gives every long Saison 01 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_01.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "chlodwig", "lex-salica", "hausmeier", "bonifatius", "pippin",
      "karl-feldzuege", "sachsenkriege",
      "karl-der-grosse", "aachen", "renaissance",
      "ludwig-fromme", "verdun",
      "ostfranken", "normannen-ungarn",
    ]);
    for (const article of articles) {
      const source = article.blocks.filter((block) => block.type === "h2").map((block) => block.id);
      const steps = sliceCheckpoints(article);
      const sliced = steps.flatMap((item) => item.blocks.filter((block) => block.type === "h2").map((block) => block.id));
      expect(sliced).toEqual(source);
      expect(steps).toHaveLength(4);
      expect(steps.every((item) => item.questions.length >= 1)).toBe(true);
      expect(article.questions).toHaveLength(8);
      expect(article.questions).toHaveLength(steps.reduce((sum, item) => sum + item.questions.length, 0));
    }
  });

  it("fails when a heading id is no longer claimed", () => {
    const broken = {
      ...ARTICLE_NEANDERTALER,
      checkpoints: ARTICLE_NEANDERTALER.checkpoints.map((step, index) => (
        index === 0 ? { ...step, sections: step.sections.filter((id) => id !== "steckbrief") } : step
      )),
    };
    expect(inspectCheckpoints(broken).missing).toContain("steckbrief");
    expect(() => sliceCheckpoints(broken)).toThrow(/steckbrief/);
  });
});

describe("checkpoint pass versus boss pass", () => {
  it("passes 2 of 3 and fails 1 of 3, while bosses still need 70%", () => {
    expect(checkpointPassed({ score: 2, total: 3 })).toBe(true);
    expect(checkpointPassed({ score: 1, total: 3 })).toBe(false);
    expect(checkpointPassed({ score: 2, total: 2 })).toBe(true);
    expect(passed({ stars: 0, score: 2, total: 3 })).toBe(false);
    expect(passed({ stars: 0, score: 7, total: 10 })).toBe(true);
  });
});

describe("campaign percent", () => {
  const eras = [{
    id: "epoche-00",
    num: "00",
    episodes: [{ id: "e1", num: 1, title: "Folge" }],
    quests: [{ id: "boss", episode: "e1", status: "aktiv", questions: [{}], title: "Boss" }],
    articles: [{
      id: "neandertaler",
      episode: "e1",
      checkpoints: [{ id: "fund", sections: ["a"], questions: [{}, {}, {}] }],
    }],
  }];

  it("counts a passed checkpoint and a passed boss", () => {
    const none = campaignProgress(eras, {});
    expect(none).toEqual({ done: 0, units: 2, pct: 0 });
    const both = campaignProgress(eras, {
      boss: { stars: 1, score: 8, total: 8 },
      "qc-neandertaler-fund": { score: 2, total: 3, stars: 1 },
    });
    expect(both).toEqual({ done: 2, units: 2, pct: 100 });
    const onlyBoss = campaignProgress(eras, { boss: { stars: 1, score: 8, total: 8 } });
    expect(onlyBoss.pct).toBe(50);
  });
});

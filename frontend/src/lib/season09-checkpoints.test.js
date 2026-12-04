import { SEASON_09 } from "@/data/season09";
import { sliceCheckpoints } from "@/lib/checkpoints";

describe("Saison 09 checkpoint slices", () => {
  it("gives every long Saison 09 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_09.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "machtuebertragung-1933",
      "ermaechtigungsgesetz",
      "diktatur-terror",
      "konzentrationslager-frueh",
      "judenverfolgung-bis-1939",
      "nuernberger-gesetze",
      "zweiter-weltkrieg",
      "holocaust",
      "kriegsende-verantwortung",
    ]);
    for (const article of articles) {
      const source = article.blocks.filter((block) => block.type === "h2").map((block) => block.id);
      const steps = sliceCheckpoints(article);
      const sliced = steps.flatMap((item) => item.blocks.filter((block) => block.type === "h2").map((block) => block.id));
      expect(sliced).toEqual(source);
      expect(steps).toHaveLength(4);
      expect(steps.every((item) => item.questions.length >= 1)).toBe(true);
      expect(article.questions).toHaveLength(steps.reduce((sum, item) => sum + item.questions.length, 0));
      expect(article.questions).toHaveLength(8);
    }
  });

  it("keeps the season marked sensitive and quests at 8 questions", () => {
    expect(SEASON_09.sensitive).toBe(true);
    expect(SEASON_09.episodes).toHaveLength(6);
    const bossQuests = SEASON_09.quests.filter((quest) => /^q09-\d$/.test(quest.id));
    expect(bossQuests.map((quest) => quest.id)).toEqual(["q09-1", "q09-2", "q09-3", "q09-4", "q09-5", "q09-6"]);
    for (const quest of bossQuests) {
      expect(quest.status).toBe("aktiv");
      expect(quest.questions).toHaveLength(8);
    }
  });
});

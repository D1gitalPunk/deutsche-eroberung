import { SEASON_11 } from "@/data/season11";
import { sliceCheckpoints } from "@/lib/checkpoints";

describe("Saison 11 checkpoint slices", () => {
  it("gives every long Saison 11 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_11.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "einigungsvertrag",
      "hauptstadtbeschluss",
      "berliner-republik",
      "reformen-90er",
      "maastricht-euro",
      "eu-erweiterung",
      "migration-gesellschaft",
      "energiewende-klima",
      "aussenpolitik-nach-1990",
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

  it("exposes six active episode quests with eight questions each", () => {
    const episodeQuests = SEASON_11.quests.filter((quest) => /^q11-[1-6]$/.test(quest.id));
    expect(episodeQuests.map((quest) => quest.id)).toEqual(["q11-1", "q11-2", "q11-3", "q11-4", "q11-5", "q11-6"]);
    expect(episodeQuests.every((quest) => quest.status === "aktiv")).toBe(true);
    expect(episodeQuests.every((quest) => quest.questions.length === 8)).toBe(true);
    expect(SEASON_11.episodes.map((ep) => ep.id)).toEqual(["e11-1", "e11-2", "e11-3", "e11-4", "e11-5", "e11-6"]);
  });
});

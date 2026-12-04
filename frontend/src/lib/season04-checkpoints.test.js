import { SEASON_04 } from "@/data/season04";
import { sliceCheckpoints } from "@/lib/checkpoints";

describe("Saison 04 checkpoint slices", () => {
  it("gives every long Saison 04 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_04.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "luther",
      "luther-juden",
      "augsburg",
      "dreissigjaehriger-krieg",
    ]);
    for (const article of articles) {
      const source = article.blocks.filter((block) => block.type === "h2").map((block) => block.id);
      const steps = sliceCheckpoints(article);
      const sliced = steps.flatMap((item) => item.blocks.filter((block) => block.type === "h2").map((block) => block.id));
      expect(sliced).toEqual(source);
      expect(steps).toHaveLength(4);
      expect(steps.every((item) => item.questions.length >= 1)).toBe(true);
      expect(article.questions).toHaveLength(steps.reduce((sum, item) => sum + item.questions.length, 0));
    }
  });
});

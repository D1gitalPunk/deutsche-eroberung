import { SEASON_10 } from "@/data/season10";
import { sliceCheckpoints } from "@/lib/checkpoints";

describe("Saison 10 checkpoint slices", () => {
  it("gives every long Saison 10 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_10.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "besatzung",
      "luftbruecke",
      "mauer",
      "friedliche-revolution",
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

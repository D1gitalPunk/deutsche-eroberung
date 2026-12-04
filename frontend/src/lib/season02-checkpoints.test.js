import { SEASON_02 } from "@/data/season02";
import { sliceCheckpoints } from "@/lib/checkpoints";

describe("Saison 02 checkpoint slices", () => {
  it("gives every long Saison 02 article a checkpoint that claims each heading once", () => {
    const articles = SEASON_02.articles.filter((article) => article.blocks?.some((block) => block.type === "h2"));
    expect(articles.map((article) => article.id)).toEqual([
      "heinrich-i",
      "otto-grosse",
      "reichskirche",
      "theophanu",
      "otto-iii-heinrich-ii",
      "salier-speyer",
      "heinrich-iii",
      "canossa",
      "wormser-konkordat",
      "barbarossa",
      "heinrich-loewe",
      "friedrich-ii",
      "ende-staufer",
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
});

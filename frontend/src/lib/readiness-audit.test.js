import { ERAS } from "@/data/eras";
import { GUIDE_EPISODES, guideSrc } from "@/lib/guide";
import { levelsFor } from "@/lib/game";
import { sliceCheckpoints } from "@/lib/checkpoints";
import { levelArt } from "@/assets/levels";

const READY_NUMS = new Set(["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11"]);

describe("episode readiness audit", () => {
  const readyEras = ERAS.filter((era) => READY_NUMS.has(era.num));

  it("gives every long article in ready seasons checkpoints that claim each h2 once", () => {
    const ids = [];
    for (const era of readyEras) {
      for (const article of era.articles || []) {
        if (!article.blocks?.some((block) => block.type === "h2")) {
          throw new Error(`${era.num}/${article.id} is not a long article`);
        }
        if (!article.checkpoints?.length) throw new Error(`${era.num}/${article.id} missing checkpoints`);
        const source = article.blocks.filter((block) => block.type === "h2").map((block) => block.id);
        const steps = sliceCheckpoints(article);
        const sliced = steps.flatMap((item) => item.blocks.filter((b) => b.type === "h2").map((b) => b.id));
        expect(sliced).toEqual(source);
        expect(steps.every((item) => item.questions.length >= 1)).toBe(true);
        ids.push(article.id);
      }
    }
    expect(ids.length).toBeGreaterThanOrEqual(40);
  });

  it("gives every playable level a boss quiz, level art, and Folge guide", () => {
    for (const era of readyEras) {
      for (const level of levelsFor(era)) {
        expect(level.quest?.questions?.length).toBeGreaterThanOrEqual(8);
        expect(levelArt(level.id)).toBeTruthy();
        expect(GUIDE_EPISODES).toContain(level.id);
        expect(guideSrc({ pose: "happy", season: era.num, episode: level.id })).toBe(`/guide/${level.id}/happy.webp`);
      }
    }
  });
});

import { RANKS, rankIndex, starsFor, passed, missionsFor, seededPick, levelsFor, QUIZ_TYPES } from "@/lib/game";

describe("ranks", () => {
  it("starts as Knecht and reaches Kaiser at 6500 XP", () => {
    expect(RANKS).toHaveLength(10);
    expect(rankIndex(0)).toBe(0);
    expect(rankIndex(149)).toBe(0);
    expect(rankIndex(150)).toBe(1);
    expect(rankIndex(6499)).toBe(8);
    expect(rankIndex(6500)).toBe(9);
  });
});

describe("stars and passing (70 / 85 / 100)", () => {
  it("awards stars by correct ratio", () => {
    expect(starsFor(8, 8, false)).toBe(3);
    expect(starsFor(7, 8, false)).toBe(2);
    expect(starsFor(6, 8, false)).toBe(1);
    expect(starsFor(5, 8, false)).toBe(0);
    expect(starsFor(8, 8, true)).toBe(0);
  });
  it("passed needs a star or 70%", () => {
    expect(passed({ stars: 1, score: 1, total: 8 })).toBe(true);
    expect(passed({ stars: 0, score: 7, total: 10 })).toBe(true);
    expect(passed({ stars: 0, score: 5, total: 10 })).toBe(false);
    expect(passed(null)).toBe(false);
  });
});

describe("daily missions", () => {
  it("picks exactly 3 missions with distinct types, deterministically", () => {
    const a = missionsFor("2026-12-02");
    const b = missionsFor("2026-12-02");
    expect(a).toHaveLength(3);
    expect(new Set(a.map((m) => m.type)).size).toBe(3);
    expect(a.map((m) => m.id)).toEqual(b.map((m) => m.id));
  });
  it("seededPick is deterministic", () => {
    expect(seededPick([1, 2, 3, 4, 5], 3, "seed")).toEqual(seededPick([1, 2, 3, 4, 5], 3, "seed"));
  });
});

describe("levels and quiz types", () => {
  it("only returns levels with active quests that have questions", () => {
    const era = {
      episodes: [{ id: "e1", num: 1, title: "A" }, { id: "e2", num: 2, title: "B" }],
      quests: [
        { id: "q1", episode: "e1", status: "aktiv", questions: [{}] },
        { id: "q2", episode: "e2", status: "demnaechst", questions: [] },
      ],
      articles: [],
    };
    expect(levelsFor(era).map((l) => l.id)).toEqual(["e1"]);
  });
  it("periodic quizzes have the preview sizes", () => {
    expect(QUIZ_TYPES.taeglich.count).toBe(5);
    expect(QUIZ_TYPES.woechentlich.count).toBe(8);
    expect(QUIZ_TYPES.monatlich.count).toBe(12);
  });
});

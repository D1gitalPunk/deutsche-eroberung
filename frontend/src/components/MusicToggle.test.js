import { isGameShellRoute } from "@/components/MusicToggle";

describe("isGameShellRoute", () => {
  it("hides floating music on game Layout routes", () => {
    expect(isGameShellRoute("/spiel", true)).toBe(true);
    expect(isGameShellRoute("/spiel/missionen", false)).toBe(true);
    expect(isGameShellRoute("/spiel/rangliste", true)).toBe(true);
    expect(isGameShellRoute("/spiel/profil", true)).toBe(true);
    expect(isGameShellRoute("/spiel/epoche/vorgeschichte", true)).toBe(true);
  });

  it("keeps floating music on landing, public reader, quiz and quest", () => {
    expect(isGameShellRoute("/", false)).toBe(false);
    expect(isGameShellRoute("/spiel/epoche/vorgeschichte", false)).toBe(false);
    expect(isGameShellRoute("/spiel/epoche/vorgeschichte/artikel/a1", false)).toBe(false);
    expect(isGameShellRoute("/spiel/quiz/daily", true)).toBe(false);
    expect(isGameShellRoute("/spiel/epoche/vorgeschichte/quest/q1", true)).toBe(false);
  });
});

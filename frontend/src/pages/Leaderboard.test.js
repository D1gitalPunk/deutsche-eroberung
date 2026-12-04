import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Leaderboard from "@/pages/Leaderboard";
import { useScene } from "@/components/SceneBackdrop";

jest.mock("@/components/SceneBackdrop", () => ({ useScene: jest.fn() }));

jest.mock("@/lib/player-sync", () => ({
  fetchLeaderboardRows: jest.fn(() => Promise.reject(new Error("Rangliste konnte nicht geladen werden."))),
}));

function renderBoard() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <Leaderboard />
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Rangliste phone stats", () => {
  const html = renderBoard();

  it("renders mobile stats under the player name", () => {
    expect(html).toContain('data-testid="leaderboard-row-me"');
    expect(html).toContain('data-testid="leaderboard-row-stats-mobile"');
    const mobile = html.match(/data-testid="leaderboard-row-stats-mobile"[\s\S]*?<\/p>/)[0];
    expect(mobile).toContain("lucide-star");
    expect(mobile).toContain("lucide-trophy");
    expect(mobile).toContain("lucide-flame");
    expect(mobile).toContain("lucide-zap");
  });

  it("asks the game shell for the Roman forum scene", () => {
    renderBoard();
    expect(useScene).toHaveBeenCalledWith(expect.objectContaining({ phone: "rangliste-phone.webp" }), "leaderboard-backdrop");
  });

  it("keeps eyebrow, title, subtitle and the Alle filter in the head plaque", () => {
    const head = html.slice(html.indexOf('data-testid="leaderboard-head"'), html.indexOf('data-testid="leaderboard-table"'));
    expect(head).toContain("Saison Sommer 2026");
    expect(head).toContain(">Rangliste</h1>");
    expect(head).toContain("XP aus Levels, Missionen, Herausforderungen und Duellen – live aus den Spielerprofilen.");
    expect(head).toContain('data-testid="leaderboard-filter-alle"');
  });

  it("shows loading only while in flight on first paint", () => {
    expect(html).toContain("Rangliste wird geladen…");
  });
});

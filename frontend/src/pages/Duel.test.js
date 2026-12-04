import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Duel from "@/pages/Duel";
import { useScene } from "@/components/SceneBackdrop";

jest.mock("@/components/SceneBackdrop", () => ({ useScene: jest.fn() }));

function renderDuel() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <Duel />
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Duell pick screen", () => {
  const html = renderDuel();

  it("puts the trophy record in the phone title row before the guide", () => {
    expect(html).toContain('data-testid="duel-title-row"');
    expect(html).toContain('data-testid="duel-record"');
    const titleIdx = html.indexOf('data-testid="duel-title-row"');
    const recordIdx = html.indexOf('data-testid="duel-record"');
    const guideIdx = html.indexOf("Wähle deinen Gegner");
    expect(titleIdx).toBeGreaterThan(-1);
    expect(recordIdx).toBeGreaterThan(titleIdx);
    expect(guideIdx).toBeGreaterThan(recordIdx);
    expect(html).not.toContain("w-full lg:w-auto");
  });

  it("asks the game shell for the tournament scene", () => {
    renderDuel();
    expect(useScene).toHaveBeenCalledWith(expect.objectContaining({ phone: "duell-phone.webp" }), "duel-backdrop");
  });

  it("keeps the intro and the guide line in the head plaque", () => {
    const head = html.slice(html.indexOf('data-testid="duel-head"'), html.indexOf('data-testid="duel-opponents"'));
    expect(head).toContain("<b>Gegner sind simuliert</b>");
    expect(head).toContain("Wähle deinen Gegner – ich drücke dir die Daumen!");
    expect(head).toContain('src="/guide/season-00/happy.webp"');
  });

  it("shows all four opponents with single-line names", () => {
    expect(html).toContain('data-testid="opponent-lena"');
    expect(html).toContain('data-testid="opponent-max"');
    expect(html).toContain('data-testid="opponent-theo"');
    expect(html).toContain('data-testid="opponent-kaiserbot"');
    expect(html).toContain("whitespace-nowrap truncate");
  });
});

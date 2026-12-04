import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Missions from "@/pages/Missions";
import { useScene } from "@/components/SceneBackdrop";

jest.mock("@/components/SceneBackdrop", () => ({ useScene: jest.fn() }));

jest.mock("@/components/ChestDialog", () => ({ ChestShelf: () => <div data-testid="chest-shelf">chests</div> }));

function renderMissions() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter>
          <Missions />
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

function sectionTag(html, testId) {
  const at = html.indexOf(`data-testid="${testId}"`);
  return html.slice(html.lastIndexOf("<section", at), at);
}

describe("Missionen board", () => {
  const html = renderMissions();

  it("asks the game shell for the camp scene", () => {
    renderMissions();
    expect(useScene).toHaveBeenCalledWith(expect.objectContaining({ phone: "missionen-phone.webp" }), "missions-backdrop");
  });

  it("keeps eyebrow, title and the guide text in the head plaque", () => {
    expect(html).toContain("Jeden Tag neu");
    expect(html).toContain(">Missionen</h1>");
    expect(html).toContain("Noch 3 Missionen heute – schaffst du alle drei, gibt&#x27;s eine Truhe!");
  });

  it("puts Serie above Tagesmissionen above Truhen in phone order", () => {
    expect(html.indexOf("Serie</h2>")).toBeLessThan(html.indexOf("Tagesmissionen</h2>"));
    expect(html.indexOf("Tagesmissionen</h2>")).toBeLessThan(html.indexOf("Truhen</h2>"));
  });

  it("renders each section once", () => {
    expect(html.split('data-testid="mission-list"').length - 1).toBe(1);
    expect(html.split('data-testid="streak-week"').length - 1).toBe(1);
  });

  it("keeps Serie with weekday dots and Serien-Schutz", () => {
    expect(html).toContain("Serien-Schutz");
    expect(html).toContain('data-testid="streak-counter-value"');
  });

  it("places missions left and Serie plus Truhen right from md", () => {
    expect(sectionTag(html, "missions-daily")).toContain("md:col-start-1 md:row-span-2 md:row-start-1");
    expect(sectionTag(html, "missions-serie")).toContain("md:col-start-2 md:row-start-1");
    expect(sectionTag(html, "missions-chests")).toContain("md:col-start-2 md:row-start-2");
  });

  it("keeps mission rows as status, not links", () => {
    const list = html.slice(html.indexOf('data-testid="mission-list"'), html.indexOf('data-testid="mission-chest-status"'));
    expect(list).not.toContain("<a ");
  });

  it("keeps challenges as horizontal plaques with Saisonfinale", () => {
    expect(html).toContain("Tagesquiz");
    expect(html).toContain("Wochenpokal");
    expect(html).toContain("Monatsprobe");
    expect(html).toContain("flex items-center gap-3");
    expect(html).toContain("Saisonfinale: in den letzten zwei Wochen jeder Saison – demnächst.");
  });
});

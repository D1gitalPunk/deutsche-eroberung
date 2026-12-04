import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Learn, { ComingSoonPlaque } from "@/pages/Learn";
import { useScene } from "@/components/SceneBackdrop";

jest.mock("@/components/SceneBackdrop", () => ({ preloadScene: jest.fn(), useScene: jest.fn() }));

jest.mock("sonner", () => ({ toast: Object.assign(jest.fn(), { success: jest.fn() }) }));
jest.mock("@/components/LevelDialog", () => ({ LevelDialog: () => null }));
jest.mock("@/components/ReichskartePanel", () => ({
  ReichskartePanel: () => null,
}));
jest.mock("@/components/LevelPath", () => ({
  LevelPath: ({ era }) => <div data-testid={`level-path-${era.id}`}>path</div>,
}));

function renderLearn() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter>
          <Learn />
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Feldzug path-only home", () => {
  const html = renderLearn();

  it("shows the path screen with top strip", () => {
    expect(html).toContain('data-testid="feldzug-path-screen"');
    expect(html).toContain('data-testid="feldzug-top-strip"');
    expect(html).toContain('data-testid="reichskarte-open"');
    expect(html).toContain("Reichskarte");
    expect(html).toContain('data-testid="status-pill"');
    expect(html).toContain("Serie");
    expect(html).toContain("Missionen");
  });

  it("keeps rank pill desktop-only", () => {
    expect(html).toContain('data-testid="rank-pill"');
    expect(html).toContain("hidden min-w-[220px] flex-1 items-center gap-3 lg:flex");
  });

  it("removes greeting, guide, map and daily rail from the home screen", () => {
    expect(html).not.toContain('data-testid="learn-hero"');
    expect(html).not.toContain('data-testid="home-guide"');
    expect(html).not.toContain('data-testid="campaign-map"');
    expect(html).not.toContain('data-testid="home-missions-link"');
    expect(html).not.toContain("Tagesmissionen");
    expect(html).not.toContain("Demnächst");
  });

  it("renders the selected season path", () => {
    expect(html).toContain('data-testid="level-path-epoche-00"');
  });

  it("asks the game shell for the season's own era art", () => {
    renderLearn();
    expect(useScene).toHaveBeenCalledWith(expect.objectContaining({ phone: "season-00-phone.webp" }), "season-art-00");
  });

  it("offers a next-season arrow but no previous one on the first season", () => {
    expect(html).toContain('data-testid="season-next"');
    expect(html).not.toContain('data-testid="season-prev"');
  });
});

describe("Season without levels", () => {
  const era = { id: "epoche-05", num: "05", period: "1618–1648", title: "Dreißigjähriger Krieg" };
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <ComingSoonPlaque era={era} />
    </MemoryRouter>,
  );

  it("shows the season title, Demnächst and the Überblick link", () => {
    expect(html).toContain('data-testid="season-coming-soon-epoche-05"');
    expect(html).toContain("Saison 05 · 1618–1648");
    expect(html).toContain("Dreißigjähriger Krieg");
    expect(html).toContain("Demnächst");
    expect(html).toContain('href="/spiel/epoche/epoche-05"');
  });
});

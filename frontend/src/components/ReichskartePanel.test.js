import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import { ReichskartePanel } from "@/components/ReichskartePanel";

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ open, children }) => (open ? <div data-testid="dialog-root">{children}</div> : null),
  DialogContent: ({ children, ...props }) => <div {...props}>{children}</div>,
  DialogTitle: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
}));

function renderPanel() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter>
          <ReichskartePanel
            open
            onClose={() => {}}
            selectedEraId="epoche-00"
            onSelectEra={() => {}}
            pickId="epoche-00"
            onPick={() => {}}
          />
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("ReichskartePanel", () => {
  const html = renderPanel();

  it("shows title, count and season actions", () => {
    expect(html).toContain('data-testid="reichskarte-panel"');
    expect(html).toContain("Deine Eroberungen");
    expect(html).toContain("/ 12 Territorien");
    expect(html).toContain('data-testid="zum-feldzug"');
    expect(html).toContain("Zum Feldzug");
  });

  it("links Überblick to the season overview", () => {
    expect(html).toContain('data-testid="season-overview-epoche-00"');
    expect(html).toContain('href="/spiel/epoche/epoche-00"');
    expect(html).toContain("Überblick");
  });

  it("links Heimat chooser to Profil with panel query", () => {
    expect(html).toContain('data-testid="map-home-line"');
    expect(html).toContain("Noch keine Heimat gesetzt.");
    expect(html).toContain("Im Profil wählen");
    expect(html).toContain('href="/spiel/profil?panel=heimat"');
  });

  it("keeps the legend desktop-only", () => {
    expect(html).toContain('data-testid="reichskarte-legend"');
    expect(html).toContain("Schraffierte Gebiete sind noch nicht spielbar");
    expect(html).toContain("hidden text-[11px] font-semibold italic text-[#7D6A52] lg:block");
  });

  it("sizes the campaign map with a fixed aspect ratio", () => {
    expect(html).toContain('data-testid="campaign-map"');
    expect(html).toContain("aspect-ratio:600 / 796");
  });
});

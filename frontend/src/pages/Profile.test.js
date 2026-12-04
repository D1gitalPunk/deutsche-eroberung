import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Profile from "@/pages/Profile";
import { useScene } from "@/components/SceneBackdrop";

jest.mock("@/components/SceneBackdrop", () => ({ useScene: jest.fn() }));

function renderProfile(entry = "/spiel/profil") {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter initialEntries={[entry]}>
          <Profile />
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Profile closed layout", () => {
  const html = renderProfile();

  it("asks the game shell for the palace scene", () => {
    renderProfile();
    expect(useScene).toHaveBeenCalledWith(expect.objectContaining({ phone: "profil-phone.webp" }), "profile-backdrop");
  });

  it("puts every section in a parchment panel with its heading", () => {
    ["profile-cards-panel", "profile-duel-panel", "profile-badges-panel"].forEach((id) => {
      expect(html).toMatch(new RegExp(`<section[^>]*class="card-game[^"]*"[^>]*data-testid="${id}"`));
    });
    expect(html).toContain("Kartensammlung</h2>");
    expect(html).toContain("Duell-Bilanz</h2>");
    expect(html).toContain("Abzeichen</h2>");
  });

  it("shows name Ändern in the identity card", () => {
    expect(html).toContain('data-testid="profile-name"');
    expect(html).toContain('data-testid="profile-name-edit"');
    expect(html).toContain("Ändern");
    expect(html).not.toContain("Einstellungen");
  });

  it("keeps Heimat map and banner picker closed by default", () => {
    expect(html).toContain("Noch nicht gewählt");
    expect(html).not.toContain('data-testid="profile-heimat-panel"');
    expect(html).not.toContain('data-testid="profile-banner-panel"');
    expect(html).not.toContain('data-testid="banner-picker"');
    expect(html).not.toContain("unten auf der Karte tippen");
  });

  it("opens Heimat from ?panel=heimat", () => {
    const open = renderProfile("/spiel/profil?panel=heimat");
    expect(open).toContain('data-testid="profile-heimat-panel"');
  });

  it("shows card preview and account actions", () => {
    expect(html).toContain('data-testid="card-collection-preview"');
    expect(html).toContain("Alle anzeigen");
    expect(html).toMatch(/data-testid="profile-reset-button(-mobile)?"/);
    expect(html).toMatch(/data-testid="profile-logout(-mobile)?"/);
    expect(html).toContain("Fortschritt zurücksetzen");
    expect(html).toContain("Abmelden");
    expect(html).not.toContain("Einstellungen");
  });

  it("keeps full existing stat labels", () => {
    expect(html).toContain("Erfahrung (XP)");
    expect(html).toContain("Serie · Rekord");
    expect(html).toContain("Sterne");
    expect(html).toContain("Saisons erobert");
    expect(html).toContain("Duell-Trophäen");
    expect(html).toContain("Geschichtskarten");
  });
});

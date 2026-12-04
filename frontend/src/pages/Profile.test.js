import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Profile from "@/pages/Profile";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

function renderProfile() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <Profile />
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Profile closed layout", () => {
  const html = renderProfile();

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

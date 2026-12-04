import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import Layout from "@/components/Layout";

jest.mock("@/components/FeedbackDialog", () => ({
  FeedbackDialog: () => <button data-testid="feedback-open-button" type="button">Feedback</button>,
}));
jest.mock("@/components/shop/CartDrawer", () => ({
  CartButton: () => null,
  CartDrawer: () => null,
}));

function renderLayout() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter initialEntries={["/spiel"]}>
          <Routes>
            <Route path="/spiel" element={<Layout />}>
              <Route index element={<div>feldzug</div>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("Spiel phone chrome", () => {
  const html = renderLayout();

  it("shows five phone tabs including Rangliste before Profil", () => {
    expect(html).toContain('data-testid="phone-tab-bar"');
    expect(html).toContain('data-testid="tab-lernen"');
    expect(html).toContain('data-testid="tab-missionen"');
    expect(html).toContain('data-testid="tab-duell"');
    expect(html).toContain('data-testid="tab-rangliste"');
    expect(html).toContain('data-testid="tab-profil"');
    const bar = html.match(/data-testid="phone-tab-bar"[\s\S]*?<\/nav>/)[0];
    expect(bar.indexOf("tab-rangliste")).toBeLessThan(bar.indexOf("tab-profil"));
    expect(bar.indexOf("tab-duell")).toBeLessThan(bar.indexOf("tab-rangliste"));
  });

  it("puts music and feedback in the header", () => {
    expect(html).toContain('data-testid="mute-toggle"');
    expect(html).toContain('data-testid="feedback-open-button"');
    expect(html).toContain("Feedback");
  });
});

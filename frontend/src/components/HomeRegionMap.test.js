import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import { HomeRegionMap } from "@/components/HomeRegionMap";
import { HOME_REGIONS } from "@/data/home-regions";

describe("HomeRegionMap pin structure", () => {
  const html = renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <HomeRegionMap />
      </StoreProvider>
    </AuthProvider>
  );

  it("uses HTML buttons (not interactive SVG <g>) for every region", () => {
    HOME_REGIONS.forEach((r) => {
      expect(html).toContain(`home-region-pin-${r.id}`);
      expect(html).toContain(`home-region-option-${r.id}`);
      expect(html).toContain(`region-emblem-${r.id}`);
    });
    // Pins must be real <button> elements so React never mutates SVG on click.
    expect(html).toMatch(/<button[^>]*data-testid="home-region-pin-bayern"/);
  });
});

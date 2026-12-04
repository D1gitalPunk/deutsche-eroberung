import { renderToStaticMarkup } from "react-dom/server";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { MISSIONEN_ART } from "@/assets/scenes";

describe("SceneBackdrop", () => {
  const html = renderToStaticMarkup(<SceneBackdrop art={MISSIONEN_ART} testId="missions-backdrop" />);

  it("paints the placeholder at once and the responsive full image on top", () => {
    expect(html).toContain('data-testid="missions-backdrop"');
    expect(html).toContain("--lqip-desktop:url(missionen-desktop-lqip.jpg)");
    expect(html).toContain('srcSet="missionen-desktop.webp"');
    expect(html).toContain('src="missionen-phone.webp"');
  });
});

import { renderToStaticMarkup } from "react-dom/server";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import { GuideSeason, guideSeasonFor, guideSrc } from "@/lib/guide";
import { Guide } from "@/components/Guide";

describe("guideSrc", () => {
  it("points at the season's stickman pose", () => {
    expect(guideSrc({ pose: "celebrating", season: "00" })).toBe("/guide/season-00/celebrating.webp");
  });

  it("falls back to happy for unknown poses", () => {
    expect(guideSrc({ pose: "dancing", season: "00" })).toBe("/guide/season-00/happy.webp");
  });

  it("borrows the nearest earlier drawn season until a season has its own sheet", () => {
    expect(guideSeasonFor("07")).toBe("00");
    expect(guideSeasonFor(undefined)).toBe("00");
  });
});

describe("Guide", () => {
  function render(ui) {
    return renderToStaticMarkup(<AuthProvider><StoreProvider>{ui}</StoreProvider></AuthProvider>);
  }

  it("uses the season from the surrounding level", () => {
    const html = render(<GuideSeason num="00"><Guide pose="sad" testId="g" /></GuideSeason>);
    expect(html).toContain('src="/guide/season-00/sad.webp"');
    expect(html).not.toContain("Chronistin");
  });
});

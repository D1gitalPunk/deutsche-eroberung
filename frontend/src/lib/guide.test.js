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

  it("uses the Folge stickman when that episode has its own sheet", () => {
    expect(guideSrc({ pose: "thinking", season: "00", episode: "e00-3" })).toBe("/guide/e00-3/thinking.webp");
    expect(guideSrc({ pose: "happy", season: "00", episode: "e00-1" })).toBe("/guide/e00-1/happy.webp");
    expect(guideSrc({ pose: "celebrating", season: "01", episode: "e01-2" })).toBe("/guide/e01-2/celebrating.webp");
    expect(guideSrc({ pose: "thinking", season: "02", episode: "e02-5" })).toBe("/guide/e02-5/thinking.webp");
    expect(guideSrc({ pose: "happy", season: "03", episode: "e03-3" })).toBe("/guide/e03-3/happy.webp");
    expect(guideSrc({ pose: "sad", season: "04", episode: "q04-1" })).toBe("/guide/q04-1/sad.webp");
    expect(guideSrc({ pose: "celebrating", season: "10", episode: "q10-1" })).toBe("/guide/q10-1/celebrating.webp");
    expect(guideSrc({ pose: "thinking", season: "05", episode: "e05-4" })).toBe("/guide/e05-4/thinking.webp");
    expect(guideSrc({ pose: "happy", season: "06", episode: "e06-5" })).toBe("/guide/e06-5/happy.webp");
  });
});

describe("Guide", () => {
  function render(ui) {
    return renderToStaticMarkup(<AuthProvider><StoreProvider>{ui}</StoreProvider></AuthProvider>);
  }

  it("uses the season from the surrounding level", () => {
    const html = render(<GuideSeason num="00" episode="e00-4"><Guide pose="sad" testId="g" /></GuideSeason>);
    expect(html).toContain('src="/guide/e00-4/sad.webp"');
    expect(html).not.toContain("Chronistin");
  });
});

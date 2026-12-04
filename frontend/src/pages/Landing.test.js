import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import Landing from "@/pages/Landing";
import { ERAS } from "@/data/eras";

function renderLanding() {
  return renderToStaticMarkup(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>,
  );
}

describe("Landing", () => {
  it("renders the chrome header, stretched hero slide, calls to action and stats", () => {
    const html = renderLanding();
    expect(html).toMatch(/<header class="chrome chrome-trim-b/);
    expect(html).toContain('data-testid="landing-hero-slide"');
    expect(html).toContain("min-h-[calc(100svh-4.125rem)]");
    expect(html).toContain('data-testid="landing-nav-play"');
    expect(html).toContain('data-testid="landing-play"');
    expect(html).toContain('data-testid="landing-stats"');
    expect(html).toContain('data-testid="landing-play-final"');
  });

  it("offers the first Season 00 question as a playable demo", () => {
    const html = renderLanding();
    const demo = ERAS.find((e) => e.num === "00").quests.find((x) => x.questions.length).questions[0];
    expect(html).toContain('data-testid="landing-demo-quiz"');
    demo.options.forEach((_, i) => expect(html).toContain(`data-testid="landing-demo-option-${i}"`));
    expect(html).not.toContain('data-testid="landing-demo-result"');
  });

  it("shows one season card per era with season art and playable level badges", () => {
    const html = renderLanding();
    ERAS.forEach((era) => expect(html).toContain(`data-testid="landing-era-${era.id}"`));
    expect(html).toContain("season-00-phone.webp");
    expect(html).toContain("Level");
    expect(html).not.toContain("Demnächst");
  });
});

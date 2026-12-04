import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { StoreProvider } from "@/lib/store";
import ArticlePage from "@/pages/ArticlePage";
import { useScene } from "@/components/SceneBackdrop";

const mockAuth = { isAuthenticated: false };

jest.mock("@/lib/auth", () => ({
  useAuth: () => mockAuth,
}));

jest.mock("@/components/SceneBackdrop", () => ({ useScene: jest.fn(), preloadScene: jest.fn() }));
jest.mock("@/components/GameQuiz", () => ({ GameQuiz: () => <div data-testid="quiz-player" /> }));
jest.mock("sonner", () => ({ toast: Object.assign(jest.fn(), { success: jest.fn() }) }));

function renderArticle(articleId = "neandertaler", eraId = "epoche-00") {
  return renderToStaticMarkup(
    <StoreProvider>
      <MemoryRouter initialEntries={[`/spiel/epoche/${eraId}/artikel/${articleId}`]}>
        <Routes>
          <Route path="/spiel/epoche/:eraId/artikel/:articleId" element={<ArticlePage />} />
        </Routes>
      </MemoryRouter>
    </StoreProvider>,
  );
}

describe("Article page", () => {
  it("keeps the full article for guests", () => {
    mockAuth.isAuthenticated = false;
    const html = renderArticle();
    expect(html).toContain("Neandertaler: Wer sie waren");
    expect(html).toContain('data-testid="article-quest-cta"');
    expect(html).not.toContain('data-testid="article-lesson"');
  });

  it("gives logged-in readers the checkpoint lesson on the article scene", () => {
    mockAuth.isAuthenticated = true;
    const html = renderArticle();
    expect(html).toContain('data-testid="article-lesson"');
    expect(html).toContain('data-testid="checkpoint-tab-fund"');
    expect(html).toContain('data-testid="checkpoint-start"');
    expect(html).toContain("Quiz starten");
    expect(html).not.toContain('data-testid="quiz-player"');
    expect(html).not.toContain("Neandertaler: Wer sie waren");
    expect(useScene).toHaveBeenCalledWith(
      expect.objectContaining({ phone: "neandertaler-phone.webp" }),
      "article-art-neandertaler",
    );
  });

  it("uses the level painting for a logged-in article without its own scene", () => {
    mockAuth.isAuthenticated = true;
    useScene.mockClear();
    renderArticle("eiszeitkunst");
    expect(useScene).toHaveBeenCalledWith(
      expect.objectContaining({ phone: "e00-1-phone.webp" }),
      "level-art-e00-1",
    );
  });

  it("uses the only level painting in an epoch whose articles have no episode", () => {
    mockAuth.isAuthenticated = true;
    useScene.mockClear();
    renderArticle("luther", "epoche-04");
    expect(useScene).toHaveBeenCalledWith(
      expect.objectContaining({ phone: "q04-1-phone.webp" }),
      "level-art-q04-1",
    );
  });
});

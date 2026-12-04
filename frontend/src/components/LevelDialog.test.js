import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider, useStore } from "@/lib/store";
import { LevelDialog } from "@/components/LevelDialog";
import { levelsFor } from "@/lib/game";

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ open, children }) => (open ? <div>{children}</div> : null),
  DialogContent: ({ children, ...props }) => <div {...props}>{children}</div>,
  DialogTitle: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
}));

function DialogHost() {
  const { eras } = useStore();
  const era = eras.find((e) => e.id === "epoche-00");
  const level = levelsFor(era)[0];
  return <LevelDialog era={era} level={level} unlocked onClose={() => {}} />;
}

function renderDialog() {
  return renderToStaticMarkup(
    <AuthProvider>
      <StoreProvider>
        <MemoryRouter>
          <DialogHost />
        </MemoryRouter>
      </StoreProvider>
    </AuthProvider>,
  );
}

describe("LevelDialog stars", () => {
  const html = renderDialog();

  it("uses gold outline empty stars, not washed white fill", () => {
    expect(html).toContain('data-testid="level-dialog-stars"');
    expect(html).toContain("#E8C46A");
    expect(html).not.toContain("rgba(255,255,255");
    expect(html).not.toContain("rgba(255, 255, 255");
  });

  it("keeps book icons on Erst lesen rows", () => {
    expect(html).toContain("Erst lesen?");
    expect(html).toContain("Start");
    expect(html).toContain("Fragen");
  });
});

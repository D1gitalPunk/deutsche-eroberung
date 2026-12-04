import { safeNext } from "@/lib/auth";

describe("safeNext", () => {
  it("keeps an in-app path and drops auth loops and open redirects", () => {
    expect(safeNext("/spiel/epoche/epoche-00")).toBe("/spiel/epoche/epoche-00");
    expect(safeNext("/registrieren")).toBe("/spiel");
    expect(safeNext("/anmelden?next=/spiel")).toBe("/spiel");
    expect(safeNext("//evil.example")).toBe("/spiel");
    expect(safeNext("https://evil.example")).toBe("/spiel");
    expect(safeNext(null)).toBe("/spiel");
  });
});

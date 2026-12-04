import { isAdminEmail, parseAdminEmails } from "@/lib/auth";

describe("admin email allowlist", () => {
  it("parses comma-separated emails", () => {
    expect(parseAdminEmails(" istvan.docze@gmail.com , Other@Example.com ")).toEqual([
      "istvan.docze@gmail.com",
      "other@example.com",
    ]);
  });

  it("matches allowlisted emails case-insensitively", () => {
    const list = ["istvan.docze@gmail.com"];
    expect(isAdminEmail("istvan.docze@gmail.com", list)).toBe(true);
    expect(isAdminEmail("Istvan.Docze@Gmail.com", list)).toBe(true);
  });

  it("rejects unknown or empty emails", () => {
    const list = ["istvan.docze@gmail.com"];
    expect(isAdminEmail("player@example.com", list)).toBe(false);
    expect(isAdminEmail("", list)).toBe(false);
    expect(isAdminEmail("istvan.docze@gmail.com", [])).toBe(false);
  });
});

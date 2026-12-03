import { stripInline, parseInline } from "@/lib/inline-text";

describe("stripInline", () => {
  it("removes bold markers", () => {
    expect(stripInline("Hallo **Welt**")).toBe("Hallo Welt");
  });

  it("keeps link labels", () => {
    expect(stripInline("Siehe [Saison](/spiel/epoche/epoche-00)")).toBe("Siehe Saison");
  });
});

describe("parseInline", () => {
  it("returns plain text when no markup", () => {
    expect(parseInline("Nur Text")).toEqual(["Nur Text"]);
  });

  it("creates strong nodes for bold", () => {
    const nodes = parseInline("A **B** C");
    expect(nodes).toHaveLength(3);
    expect(nodes[0]).toBe("A ");
    expect(nodes[1].type).toBe("strong");
    expect(nodes[1].props.children).toBe("B");
    expect(nodes[2]).toBe(" C");
  });
});

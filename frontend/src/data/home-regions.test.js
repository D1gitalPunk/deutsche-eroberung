import { HOME_REGIONS, homeRegionByName } from "@/data/home-regions";

describe("home regions", () => {
  it("covers all 16 Bundesländer with unique names", () => {
    expect(HOME_REGIONS).toHaveLength(16);
    expect(new Set(HOME_REGIONS.map((r) => r.id)).size).toBe(16);
    expect(new Set(HOME_REGIONS.map((r) => r.name)).size).toBe(16);
  });
  it("places every pin inside the 600x796 map view", () => {
    HOME_REGIONS.forEach((r) => {
      expect(r.x).toBeGreaterThan(0);
      expect(r.x).toBeLessThan(600);
      expect(r.y).toBeGreaterThan(0);
      expect(r.y).toBeLessThan(796);
    });
  });
  it("looks regions up by the name shown in the leaderboard", () => {
    expect(homeRegionByName("Bayern")?.capital).toBe("München");
    expect(homeRegionByName("Sachsen")?.capital).toBe("Dresden");
    expect(homeRegionByName("Du")).toBeNull();
  });
});

import { EMBLEM_IDS, emblemBlazon } from "@/components/RegionEmblem";
import { HOME_REGIONS } from "@/data/home-regions";

describe("RegionEmblem fact-check coverage", () => {
  it("provides an emblem for every home region", () => {
    HOME_REGIONS.forEach((r) => {
      expect(EMBLEM_IDS).toContain(r.id);
      expect(emblemBlazon(r.id).length).toBeGreaterThan(10);
    });
  });

  it("covers exactly the 16 Länder", () => {
    expect(EMBLEM_IDS).toHaveLength(16);
    expect(new Set(EMBLEM_IDS).size).toBe(16);
  });

  it("keeps the signature charges in each blazon", () => {
    expect(emblemBlazon("bayern")).toMatch(/Rauten/i);
    expect(emblemBlazon("berlin")).toMatch(/Bär/i);
    expect(emblemBlazon("brandenburg")).toMatch(/Adler/i);
    expect(emblemBlazon("bremen")).toMatch(/schlüssel|Petrus/i);
    expect(emblemBlazon("hamburg")).toMatch(/Burg/i);
    expect(emblemBlazon("niedersachsen")).toMatch(/Sachsenross|Ross/i);
    expect(emblemBlazon("baden-wuerttemberg")).toMatch(/Löwen|Staufer/i);
    expect(emblemBlazon("schleswig-holstein")).toMatch(/Nesselblatt|Löwen/i);
    expect(emblemBlazon("sachsen")).toMatch(/Rautenkranz/i);
    expect(emblemBlazon("nordrhein-westfalen")).toMatch(/Rose|Rhein|Ross/i);
    expect(emblemBlazon("mecklenburg-vorpommern")).toMatch(/Ochsenkopf|Greif|Geviert/i);
    expect(emblemBlazon("sachsen-anhalt")).toMatch(/Bär|Adler|Mauer/i);
    expect(emblemBlazon("rheinland-pfalz")).toMatch(/Kreuz|Rad|Löwe/i);
    expect(emblemBlazon("saarland")).toMatch(/Geviert|Löwe|Kreuz|Lothringen/i);
    expect(emblemBlazon("hessen")).toMatch(/Löwe|Bunter/i);
    expect(emblemBlazon("thueringen")).toMatch(/Löwe|Sternen/i);
  });
});

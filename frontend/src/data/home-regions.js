// Home regions players can pick on the profile map.
// Coordinates are pin positions in the shared MAP_VIEW (600 x 796) space of
// src/data/territories.js, approximated from each state capital's geo position.
export const HOME_REGIONS = [
  { id: "schleswig-holstein", name: "Schleswig-Holstein", capital: "Kiel", x: 283, y: 92 },
  { id: "hamburg", name: "Hamburg", capital: "Hamburg", x: 275, y: 169 },
  { id: "mecklenburg-vorpommern", name: "Mecklenburg-Vorpommern", capital: "Schwerin", x: 361, y: 161 },
  { id: "bremen", name: "Bremen", capital: "Bremen", x: 203, y: 216 },
  { id: "niedersachsen", name: "Niedersachsen", capital: "Hannover", x: 259, y: 286 },
  { id: "berlin", name: "Berlin", capital: "Berlin", x: 482, y: 271 },
  { id: "brandenburg", name: "Brandenburg", capital: "Potsdam", x: 448, y: 300 },
  { id: "sachsen-anhalt", name: "Sachsen-Anhalt", capital: "Magdeburg", x: 375, y: 311 },
  { id: "nordrhein-westfalen", name: "Nordrhein-Westfalen", capital: "Düsseldorf", x: 79, y: 400 },
  { id: "sachsen", name: "Sachsen", capital: "Dresden", x: 503, y: 418 },
  { id: "thueringen", name: "Thüringen", capital: "Erfurt", x: 338, y: 425 },
  { id: "hessen", name: "Hessen", capital: "Wiesbaden", x: 180, y: 500 },
  { id: "rheinland-pfalz", name: "Rheinland-Pfalz", capital: "Mainz", x: 150, y: 535 },
  { id: "saarland", name: "Saarland", capital: "Saarbrücken", x: 93, y: 598 },
  { id: "baden-wuerttemberg", name: "Baden-Württemberg", capital: "Stuttgart", x: 225, y: 643 },
  { id: "bayern", name: "Bayern", capital: "München", x: 372, y: 707 },
];

export const homeRegionByName = (name) => HOME_REGIONS.find((r) => r.name === name) || null;

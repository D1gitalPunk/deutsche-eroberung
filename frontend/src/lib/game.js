export const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const today = () => localDate(new Date());
export const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);

export const RANKS = [
  { name: "Knecht", xp: 0, icon: "Shovel", color: "#7A5A3A", edge: "#4F3820" },
  { name: "Bauer", xp: 150, icon: "Wheat", color: "#6B7A3A", edge: "#4A5627" },
  { name: "Bürger", xp: 400, icon: "House", color: "#4F6F8A", edge: "#344C61" },
  { name: "Ritter", xp: 750, icon: "Sword", color: "#6E7681", edge: "#4A5059" },
  { name: "Burgvogt", xp: 1200, icon: "Castle", color: "#5E6B4A", edge: "#3E4830" },
  { name: "Graf", xp: 1800, icon: "Shield", color: "#8A5A2A", edge: "#5E3C1A" },
  { name: "Herzog", xp: 2600, icon: "Gem", color: "#8A2F2F", edge: "#5E1E1E" },
  { name: "Kurfürst", xp: 3600, icon: "Scale", color: "#2B3F66", edge: "#1B2A47" },
  { name: "König", xp: 4800, icon: "Crown", color: "#B8862A", edge: "#7E5A16" },
  { name: "Kaiser", xp: 6500, icon: "Crown", color: "#C99A2E", edge: "#8A6512" },
];
export const rankIndex = (xp) => RANKS.reduce((acc, r, i) => (xp >= r.xp ? i : acc), 0);

/** Once per article, after the embedded reel is watched through. */
export const VIDEO_XP = 30;

export const SEASON_STYLE = {
  "00": { c: "#5B7A3A", d: "#3E5627", soft: "#DCE3C8" }, "01": { c: "#2F5D8A", d: "#1F4266", soft: "#D3DCE4" },
  "02": { c: "#8A2F2F", d: "#5E1E1E", soft: "#E8D0C8" }, "03": { c: "#2F6F6A", d: "#1F4B47", soft: "#D0E0DC" },
  "04": { c: "#9E2F2A", d: "#6E1F1B", soft: "#E8CFC4" }, "05": { c: "#2B3F66", d: "#1B2A47", soft: "#D3D8E2" },
  "06": { c: "#B8862A", d: "#7E5A16", soft: "#EDE0C0" }, "07": { c: "#7A5232", d: "#553820", soft: "#E6D9C8" },
  "08": { c: "#4F6F7A", d: "#344C55", soft: "#D6E0E3" }, "09": { c: "#5E5E5E", d: "#3E3E3E", soft: "#E2E0DC" },
  "10": { c: "#3E6B52", d: "#2A4A38", soft: "#D3E2D8" }, "11": { c: "#3F6E95", d: "#2A4E6E", soft: "#D6E1EA" },
};

const playable = (qs) => qs && qs.status === "aktiv" && qs.questions.length > 0;
const isEpisodeQuest = (qs) => playable(qs) && !qs.article;

export const levelsFor = (era) => (era.episodes
  ? era.episodes.map((e) => ({ ...e, quest: era.quests.find((x) => x.episode === e.id && !x.article), articles: era.articles.filter((a) => a.episode === e.id) })).filter((l) => playable(l.quest))
  : era.quests.filter(isEpisodeQuest).map((x, i) => ({ id: x.id, num: i + 1, title: x.title.replace(/^Quest: /, ""), period: era.period, summary: era.focus, quest: x, articles: i === 0 ? era.articles : [] })));

export const questForArticle = (era, articleId) =>
  era?.quests?.find((x) => x.article === articleId && playable(x))
  || null;

export const passed = (r) => Boolean(r && ((r.stars || 0) >= 1 || r.score / r.total >= 0.7));
export const starsFor = (correct, total, failed) => {
  if (failed) return 0;
  const p = correct / total;
  return p >= 1 ? 3 : p >= 0.85 ? 2 : p >= 0.7 ? 1 : 0;
};

export const MISSION_POOL = [
  { id: "correct10", type: "correct", goal: 10, xp: 30, label: "Beantworte 10 Fragen richtig" },
  { id: "combo5", type: "combo", goal: 5, max: true, xp: 30, label: "Erreiche eine 5er-Combo" },
  { id: "read1", type: "read", goal: 1, xp: 20, label: "Lies 1 Artikel" },
  { id: "level1", type: "level", goal: 1, xp: 30, label: "Bestehe 1 Level" },
  { id: "stars3", type: "stars", goal: 3, xp: 30, label: "Sammle 3 neue Sterne" },
  { id: "duel1", type: "duel", goal: 1, xp: 25, label: "Spiele 1 Duell" },
  { id: "correct20", type: "correct", goal: 20, xp: 45, label: "Beantworte 20 Fragen richtig" },
  { id: "read2", type: "read", goal: 2, xp: 30, label: "Lies 2 Artikel" },
];

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export const seededPick = (arr, n, seed) => {
  let h = hash(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};
export const missionsFor = (date) => {
  const out = [];
  seededPick(MISSION_POOL, MISSION_POOL.length, date).forEach((m) => { if (out.length < 3 && !out.some((o) => o.type === m.type)) out.push(m); });
  return out;
};

export const periodKey = (type) => {
  const d = new Date();
  if (type === "monatlich") return `${d.getFullYear()}-${d.getMonth() + 1}`;
  if (type === "woechentlich") return `${d.getFullYear()}-w${Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 6048e5)}`;
  return today();
};

export const CARDS = [
  { id: "venus", title: "Venus vom Hohle Fels", era: "00", fact: "Ca. 40.000 Jahre alt – geschnitzt aus Mammutelfenbein.", icon: "Gem" },
  { id: "nebra", title: "Himmelsscheibe von Nebra", era: "00", fact: "Rund 3600 Jahre alte Darstellung des Himmels.", icon: "Sun" },
  { id: "arminius", title: "Arminius", era: "00", fact: "Besiegte 9 n. Chr. drei römische Legionen.", icon: "Swords" },
  { id: "limes", title: "Der Limes", era: "00", fact: "550 km lange römische Grenze – UNESCO-Welterbe.", icon: "Castle" },
  { id: "portanigra", title: "Porta Nigra", era: "00", fact: "Römisches Stadttor in Trier, um 170 n. Chr.", icon: "DoorOpen" },
  { id: "chlodwig", title: "Chlodwig I.", era: "01", fact: "Einte die Franken und ließ sich in Reims taufen.", icon: "Shield" },
  { id: "bonifatius", title: "Bonifatius", era: "01", fact: "„Apostel der Deutschen“ – begraben in Fulda.", icon: "Church" },
  { id: "karl", title: "Karl der Große", era: "01", fact: "Am 25.12.800 in Rom zum Kaiser gekrönt.", icon: "Crown" },
  { id: "aachen", title: "Aachener Dom", era: "01", fact: "1978 erstes deutsches UNESCO-Welterbe.", icon: "Landmark" },
  { id: "verdun", title: "Vertrag von Verdun", era: "01", fact: "843 wurde das Frankenreich dreigeteilt.", icon: "Scroll" },
  { id: "otto", title: "Otto der Große", era: "02", fact: "962 in Rom zum Kaiser gekrönt.", icon: "Crown" },
  { id: "canossa", title: "Canossa", era: "02", fact: "Januar 1077: Heinrich IV. als Büßer vor der Burg.", icon: "Castle" },
  { id: "barbarossa", title: "Barbarossa", era: "02", fact: "Schläft der Sage nach im Kyffhäuser.", icon: "Shield" },
  { id: "goldenebulle", title: "Goldene Bulle", era: "03", fact: "1356: Sieben Kurfürsten wählen den König.", icon: "Scroll" },
  { id: "kogge", title: "Hansekogge", era: "03", fact: "Das Arbeitstier der Hanse auf Nord- und Ostsee.", icon: "Ship" },
  { id: "gutenberg", title: "Gutenberg-Bibel", era: "03", fact: "Um 1454 in Mainz, rund 180 Exemplare.", icon: "BookOpen" },
  { id: "luther", title: "Martin Luther", era: "04", fact: "1517 veröffentlichte er seine 95 Thesen.", icon: "BookOpen" },
  { id: "mauerfall", title: "Mauerfall", era: "10", fact: "Am 9. November 1989 öffnete sich die Grenze.", icon: "Hammer" },
];

export const rollReward = (owned) => {
  const r = Math.random();
  const missing = CARDS.filter((c) => !owned.includes(c.id));
  if (r < 0.35 && missing.length) return { type: "card", card: missing[Math.floor(Math.random() * missing.length)] };
  if (r < 0.55) return { type: "freeze" };
  if (r < 0.75) return { type: "heart" };
  return { type: "xp", amount: 50 + Math.floor(Math.random() * 5) * 25 };
};

export const OPPONENTS = [
  { id: "lena", name: "Lena aus Leipzig", rank: "Bürger", skill: 0.55, speed: [6, 15], color: "#2F5D8A" },
  { id: "max", name: "Max der Mönch", rank: "Ritter", skill: 0.7, speed: [5, 12], color: "#4F7A3A" },
  { id: "theo", name: "Theophanu", rank: "Herzog", skill: 0.82, speed: [4, 10], color: "#B8692A" },
  { id: "kaiserbot", name: "Der Kaiser-Bot", rank: "Kaiser", skill: 0.93, speed: [3, 8], color: "#9E2F2A" },
];

export const SAMPLE_PLAYERS = [
  { name: "Kaiserin_Theophanu", region: "Sachsen", xp: 5480, stars: 54, trophies: 42, streak: 41 },
  { name: "HanseKapitän", region: "Hamburg", xp: 4310, stars: 47, trophies: 30, streak: 22 },
  { name: "Lessing_Fan", region: "Niedersachsen", xp: 3975, stars: 41, trophies: 12, streak: 18 },
  { name: "Barbarossa1152", region: "Bayern", xp: 3140, stars: 36, trophies: 25, streak: 30 },
  { name: "Leipzig89", region: "Sachsen", xp: 2210, stars: 29, trophies: 9, streak: 12 },
  { name: "Wartburg_Wanderer", region: "Thüringen", xp: 1490, stars: 22, trophies: 6, streak: 9 },
  { name: "Rheinländerin", region: "NRW", xp: 955, stars: 15, trophies: 4, streak: 7 },
  { name: "Limes_Läufer", region: "Hessen", xp: 520, stars: 9, trophies: 2, streak: 5 },
  { name: "Kurfürst_K", region: "Rheinland-Pfalz", xp: 180, stars: 4, trophies: 0, streak: 3 },
];

export const BADGES = [
  { id: "first", title: "Erster Schritt", desc: "Erstes Spiel beendet", test: (s) => s.played >= 1 },
  { id: "conqueror", title: "Eroberer", desc: "Erste Saison abgeschlossen", test: (s) => s.conquered >= 1 },
  { id: "perfect", title: "Makellos", desc: "Ein Level mit 3 Sternen", test: (s) => s.perfect },
  { id: "streak3", title: "Feuer & Flamme", desc: "3 Tage Serie", test: (s) => s.bestStreak >= 3 },
  { id: "scholar", title: "Gelehrte:r", desc: "5 Artikel gelesen", test: (s) => s.articlesRead >= 5 },
  { id: "stars10", title: "Sternensammler", desc: "10 Sterne gesammelt", test: (s) => s.stars >= 10 },
  { id: "duelist", title: "Duellant", desc: "Ein Duell gewonnen", test: (s) => s.duelsWon >= 1 },
  { id: "collector", title: "Sammler", desc: "5 Geschichtskarten", test: (s) => s.cards >= 5 },
  { id: "ritter", title: "Zum Ritter geschlagen", desc: "Rang Ritter erreicht", test: (s) => s.rank >= 3 },
];

export const QUIZ_TYPES = {
  taeglich: { label: "Tagesquiz", count: 5, seconds: 60, color: "#4F7A3A", edge: "#34522A", reward: "bis zu 150 XP" },
  woechentlich: { label: "Wochenpokal", count: 8, seconds: 60, color: "#2F5D8A", edge: "#1F4266", reward: "bis zu 300 XP" },
  monatlich: { label: "Monatsprobe", count: 12, seconds: 60, color: "#B8692A", edge: "#844A1A", reward: "bis zu 500 XP" },
};

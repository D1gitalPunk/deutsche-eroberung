import { IMG } from "@/data/helpers";
import { SEASON_00 } from "@/data/season00";
import { SEASON_01 } from "@/data/season01";
import { SEASON_02 } from "@/data/season02";
import { SEASON_03 } from "@/data/season03";
import { SEASON_04 } from "@/data/season04";
import { SEASON_05 } from "@/data/season05";
import { SEASON_06 } from "@/data/season06";
import { SEASON_07 } from "@/data/season07";
import { SEASON_08 } from "@/data/season08";
import { SEASON_09 } from "@/data/season09";
import { SEASON_10 } from "@/data/season10";
import { SEASON_11 } from "@/data/season11";

export { IMG };

export const ERAS = [
  SEASON_00,
  SEASON_01,
  SEASON_02,
  SEASON_03,
  SEASON_04,
  SEASON_05,
  SEASON_06,
  SEASON_07,
  SEASON_08,
  SEASON_09,
  SEASON_10,
  SEASON_11,
];

export const SIDE_TRACKS = [
  { id: "preussen", title: "Preußen im Längsschnitt", desc: "Vom Herzogtum zur Großmacht – und seine Auflösung 1947." },
  { id: "habsburg", title: "Österreich & Habsburg", desc: "Die Perspektive aus Wien auf Reich und Bund." },
  { id: "religion", title: "Religion", desc: "Katholiken, Protestanten und jüdisches Leben in Deutschland." },
  { id: "wirtschaft", title: "Wirtschaft & Industrialisierung", desc: "Von der Hanse bis zum Wirtschaftswunder." },
  { id: "kultur", title: "Kultur", desc: "Literatur, Musik und Philosophie von Walther bis Brecht." },
  { id: "regional", title: "Regionalgeschichte", desc: "Bayern, Sachsen, Rheinland und mehr." },
];

export const LEADERBOARD = [
  { name: "Kaiserin_Theophanu", region: "Sachsen", points: 4820, conquered: 3, streak: 41 },
  { name: "HanseKapitän", region: "Hamburg", points: 4310, conquered: 3, streak: 22 },
  { name: "Lessing_Fan", region: "Niedersachsen", points: 3975, conquered: 2, streak: 18 },
  { name: "Barbarossa1152", region: "Bayern", points: 3540, conquered: 2, streak: 30 },
  { name: "Leipzig89", region: "Sachsen", points: 3210, conquered: 2, streak: 12 },
  { name: "Wartburg_Wanderer", region: "Thüringen", points: 2890, conquered: 2, streak: 9 },
  { name: "Rheinländerin", region: "NRW", points: 2455, conquered: 1, streak: 7 },
  { name: "Limes_Läufer", region: "Hessen", points: 1980, conquered: 1, streak: 5 },
  { name: "Kurfürst_K", region: "Rheinland-Pfalz", points: 1520, conquered: 1, streak: 3 },
];

export const BADGES = [
  { id: "first", title: "Erster Schritt", desc: "Erstes Quiz abgeschlossen", test: (s) => s.quizzesPlayed >= 1 },
  { id: "conqueror", title: "Eroberer", desc: "Erste Epoche erobert", test: (s) => s.conquered >= 1 },
  { id: "triple", title: "Dreifacher Feldherr", desc: "Drei Epochen erobert", test: (s) => s.conquered >= 3 },
  { id: "perfect", title: "Makellos", desc: "Ein Quiz fehlerfrei", test: (s) => s.perfect },
  { id: "streak3", title: "Feuer & Flamme", desc: "3 Tage Serie", test: (s) => s.streak >= 3 },
  { id: "scholar", title: "Gelehrter", desc: "5 Artikel gelesen", test: (s) => s.articlesRead >= 5 },
  { id: "daily", title: "Tagesbeste", desc: "Tagesquiz gespielt", test: (s) => s.dailyPlayed },
  { id: "points1000", title: "Tausendsassa", desc: "1.000 Punkte gesammelt", test: (s) => s.points >= 1000 },
];

export const QUIZ_TYPES = {
  taeglich: { label: "Tagesquiz", count: 5, seconds: 60, points: 20 },
  woechentlich: { label: "Wochenpokal", count: 8, seconds: 60, points: 30 },
  monatlich: { label: "Monatsprobe", count: 12, seconds: 60, points: 40 },
};

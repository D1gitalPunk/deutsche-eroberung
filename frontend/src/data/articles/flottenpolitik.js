import { q } from "@/data/helpers";

/** SEO long-form article: Flottenpolitik (Saison 07 / Folge 3 Vertiefung) */
export const ARTICLE_FLOTTENPOLITIK = {
  id: "flottenpolitik",
  episode: "e07-3",
  parent: "wilhelminisches-zeitalter",
  title: "Flottenpolitik",
  headline: "Tirpitz, Flottengesetze und deutsch-britische Rivalität",
  summary:
    "Unter Admiral Tirpitz baute das Kaiserreich ab den späten 1890er Jahren eine große Schlachtflotte aus. Die Flottenpolitik verschärfte die Rivalität mit Großbritannien.",
  seo: {
    title: "Flottenpolitik im Kaiserreich | Deutsche Eroberung",
    description:
      "Tirpitz, Flottengesetze und deutsch-britische Flottenrivalität im Wilhelminischen Zeitalter – Kernfakten.",
    image: "/articles/flottenpolitik/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was war die deutsche Flottenpolitik?",
    text:
      "Ab den späten 1890er Jahren trieb Alfred von Tirpitz den Bau einer Schlachtflotte voran. Ziel war Machtprestige und Druckmittel; Folge war eine Rüstungsspirale und wachsende Spannung mit Großbritannien.",
  },
  takeaways: [
    "Leitfigur: Alfred von Tirpitz.",
    "Flottengesetze ab Ende der 1890er Jahre.",
    "Ausbau einer modernen Schlachtflotte.",
    "Rivalität mit der britischen Royal Navy.",
    "Teil der wilhelminischen Weltpolitik.",
  ],
  glossary: [
    { term: "Tirpitz", text: "Alfred von Tirpitz; Organisator des Flottenausbaus." },
    { term: "Flottengesetze", text: "Gesetze zum Bau und Unterhalt der Kriegsmarine." },
    { term: "Schlachtflotte", text: "Flotte schwerer Kriegsschiffe für den Seekrieg." },
    { term: "Risikotheorie", text: "Tirpitz’ Idee: starke Flotte als Risiko für britische Vorherrschaft." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Die **Flotte** wurde zum Symbol wilhelminischer Macht. Hinter dem Bau stand vor allem **Alfred von Tirpitz**.",
    },
    {
      type: "p",
      text: "Vertiefung zum [Wilhelminischen Zeitalter](/spiel/epoche/epoche-07/artikel/wilhelminisches-zeitalter).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Flottenpolitik" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Akteur", "Alfred von Tirpitz"],
        ["Beginn intensiv", "späte 1890er Jahre"],
        ["Instrument", "Flottengesetze"],
        ["Zielrivalin", "Großbritannien / Royal Navy"],
        ["Kontext", "Weltpolitik"],
        ["Wirkung", "Rüstungsspirale, Misstrauen"],
      ],
    },
    {
      type: "p",
      text: "Öffentlichkeitsarbeit und nationalistische Flottenvereine unterstützten den Ausbau politisch.",
    },
    { type: "h2", id: "tirpitz", text: "Tirpitz und die Flottengesetze" },
    {
      type: "p",
      text: "**Alfred von Tirpitz** organisierte den systematischen Bau einer **Schlachtflotte**. **Flottengesetze** legten Bauprogramme fest.",
    },
    {
      type: "p",
      text: "Die sogenannte Risikotheorie ging davon aus, dass eine starke deutsche Flotte Großbritannien von einem Krieg abschrecken könne – in der Praxis steigerte sie die Spannungen.",
    },
    { type: "h2", id: "rivalitaet", text: "Rivalität mit Großbritannien" },
    {
      type: "p",
      text: "Großbritannien sah seine maritime Vorherrschaft bedroht und antwortete mit eigenem Flottenbau. Es entstand eine **deutsch-britische Flottenrivalität**.",
    },
    {
      type: "p",
      text: "Die Flottenfrage trug zur Entfremdung bei und erschwerte eine Annäherung vor **1914**.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zum [Wilhelminischen Zeitalter](/spiel/epoche/epoche-07/artikel/wilhelminisches-zeitalter). Folge 4 behandelt den Kolonialismus.",
    },
  ],
  faq: [
    { q: "Wer organisierte den Flottenausbau?", a: "Alfred von Tirpitz." },
    { q: "Wozu dienten Flottengesetze?", a: "Sie legten den Bau der Kriegsmarine fest." },
    { q: "Mit wem entstand eine Flottenrivalität?", a: "Mit Großbritannien." },
    { q: "Zu welchem Parent-Thema gehört die Flottenpolitik?", a: "Wilhelminisches Zeitalter." },
  ],
  sources: [
    "Epkenhans, M.: Die wilhelminische Flottenrüstung, 1991",
    "Nipperdey, T.: Deutsche Geschichte 1866–1918, Bd. 2, 1992",
    "Deutsche Eroberung Lexikon: Saison 07 / Flottenpolitik",
  ],
  questions: [
    q("Wer war zentrale Figur der Flottenrüstung?", ["Bismarck allein nach 1890", "Alfred von Tirpitz", "Nur Blücher", "Nur Metternich"], 1, "Organisator des Flottenausbaus."),
    q("Wann intensivierte sich der Flottenbau besonders?", ["1815", "späte 1890er Jahre", "1848", "1945"], 1, "Flottengesetze und Tirpitz."),
    q("Was legten Flottengesetze fest?", ["Nur Schulpläne", "Bauprogramme der Kriegsmarine", "Nur Kirchensteuern", "Nur Agrarzölle allein ohne Marine"], 1, "Gesetzliche Flottenprogramme."),
    q("Mit welchem Land entstand die schärfste Flottenrivalität?", ["Nur der Schweiz", "Großbritannien", "Nur Portugal ohne Flotte", "Nur dem Kirchenstaat"], 1, "Royal Navy vs. deutsche Schlachtflotte."),
    q("Wozu gehörte die Flottenpolitik inhaltlich?", ["Nur zum Vormärz", "Zur wilhelminischen Weltpolitik", "Nur zur Paulskirche", "Nur zum Rheinbund"], 1, "Globale Machtansprüche."),
    q("Was war eine Folge der Flottenrüstung?", ["Sofortige Freundschaft mit London", "Rüstungsspirale und Misstrauen", "Ende aller Kolonien 1890", "Sofortige Demokratie"], 1, "Belastung der Beziehungen."),
    q("Welche Flotte wollte Tirpitz ausbauen?", ["Nur Fischerboote", "Eine Schlachtflotte", "Nur Luftschiffe ohne Schiffe", "Nur Handel ohne Kriegsschiffe"], 1, "Schwere Kriegsschiffe."),
    q("Zu welchem Parent-Thema gehört die Flottenpolitik?", ["Sozialgesetzgebung", "Wilhelminisches Zeitalter", "Herero und Nama", "Novemberrevolution"], 1, "Vertiefung Folge 3."),
  ],
  body: [
    "Tirpitz trieb ab den späten 1890er Jahren den Schlachtflottenbau voran.",
    "Die Flottenpolitik verschärfte die Rivalität mit Großbritannien.",
  ],
};

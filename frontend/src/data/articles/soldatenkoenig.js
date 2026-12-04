import { q } from "@/data/helpers";

/** SEO long-form article: Soldatenkönig (Saison 05 / Folge 3 Vertiefung) */
export const ARTICLE_SOLDATENKOENIG = {
  id: "soldatenkoenig",
  episode: "e05-3",
  parent: "koenig-in-preussen",
  title: "Soldatenkönig",
  headline: "Friedrich Wilhelm I. 1713–1740: Armee, Sparsamkeit, Beamtenstaat",
  summary:
    "Friedrich Wilhelm I. (1713–1740), der „Soldatenkönig“, vergrößerte die preußische Armee, sparte am Hof und baute einen strengen Beamtenstaat auf. Das Kantonsystem und die „Langen Kerls“ prägen sein Bild.",
  seo: {
    title: "Soldatenkönig Friedrich Wilhelm I. 1713–1740 | Deutsche Eroberung",
    description:
      "Friedrich Wilhelm I.: stehendes Heer, Kantonsystem, Beamtenstaat und Lange Kerls – Preußens innere Stärkung vor 1740.",
    image: "/articles/soldatenkoenig/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wer war der Soldatenkönig?",
    text:
      "Friedrich Wilhelm I. regierte Preußen von 1713 bis 1740. Er gilt als Soldatenkönig, weil er die Armee massiv ausbaute, den Hof einschränkte und Verwaltung sowie Disziplin streng organisierte – Grundlage für die Kriege seines Sohnes Friedrich II.",
  },
  takeaways: [
    "Friedrich Wilhelm I. regierte 1713–1740; Beiname Soldatenkönig.",
    "Er vergrößerte die Armee stark und sparte am Hof.",
    "Kantonsystem: Rekrutierung nach Landeskantonen.",
    "Strenger Beamtenstaat und „General-Ober-Finanz-Kriegs- und Domänendirektorium“.",
    "Bekannt auch für die „Langen Kerls“ (Potsdamer Riesengarde).",
  ],
  glossary: [
    { term: "Soldatenkönig", text: "Beiname Friedrich Wilhelms I. (1713–1740) wegen seiner Heerespolitik." },
    { term: "Kantonsystem", text: "Rekrutierungssystem: Kantone stellten Soldaten für Regimenter." },
    { term: "Lange Kerls", text: "Besonders große Soldaten der Potsdamer Riesengarde." },
    { term: "Beamtenstaat", text: "Strenge, zentral gelenkte Verwaltung im Dienst des Königs." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach dem Prunk Friedrichs I. kam der Schnitt: **Friedrich Wilhelm I.** (1713–1740) sparte, drillte und verwaltete. Zeitgenossen und Nachwelt nannten ihn den **Soldatenkönig**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [König in Preußen](/spiel/epoche/epoche-05/artikel/koenig-in-preussen) in Folge 3 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Friedrich Wilhelm I." },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Friedrich Wilhelm I."],
        ["Beiname", "Soldatenkönig"],
        ["Regierungszeit", "1713–1740"],
        ["Schwerpunkte", "Armee, Sparsamkeit, Beamtenstaat"],
        ["Rekrutierung", "Kantonsystem"],
        ["Nachfolger", "Friedrich II. ab 1740"],
      ],
    },
    {
      type: "p",
      text: "Er führte kaum Angriffskriege – sein Erbe war die **innere Stärke**, die Friedrich II. militärisch einsetzte.",
    },
    { type: "h2", id: "armee", text: "Armee und Kantonsystem" },
    {
      type: "p",
      text: "Die preußische Armee wuchs unter ihm auf eine der größten Europas bezogen auf die Bevölkerungszahl. Das **Kantonsystem** wies Landstrichen Regimenter zu und regelte die Aushebung.",
    },
    {
      type: "p",
      text: "Berühmt – und teuer – war die Potsdamer Riesengarde der **„Langen Kerls“**: besonders große Soldaten, die der König sammelte.",
    },
    { type: "h2", id: "verwaltung", text: "Beamtenstaat und Sparsamkeit" },
    {
      type: "p",
      text: "Friedrich Wilhelm I. kürzte Hofausgaben und forderte Gehorsam von Beamten und Offizieren. Die Zentralverwaltung wurde gestrafft – oft unter dem Schlagwort **Beamtenstaat** zusammengefasst.",
    },
    {
      type: "p",
      text: "Das **General-Ober-Finanz-Kriegs- und Domänendirektorium** (ab 1723) bündelte Finanz- und Domänenverwaltung. Pflicht, Disziplin und königlicher Wille prägten das Bild Preußens.",
    },
    { type: "h2", id: "erbe", text: "Erbe für Friedrich II." },
    {
      type: "p",
      text: "1740 hinterließ er seinem Sohn eine gefüllte Kriegskasse, ein trainiertes Heer und eine funktionierende Verwaltung – ohne große Eroberungen selbst gemacht zu haben.",
    },
    {
      type: "p",
      text: "Genau dieses Erbe nutzte **Friedrich II.** sofort im Ersten Schlesischen Krieg.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Weiter zu [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien): 1740 beginnt die Auseinandersetzung mit Österreich um die reiche Provinz.",
    },
  ],
  faq: [
    { q: "Wann regierte der Soldatenkönig?", a: "1713–1740." },
    { q: "Was ist das Kantonsystem?", a: "Ein Rekrutierungssystem nach Landeskantonen für Regimenter." },
    { q: "Wer waren die Langen Kerls?", a: "Besonders große Soldaten der Potsdamer Riesengarde." },
    { q: "Was hinterließ er Friedrich II.?", a: "Heer, Kasse und Beamtenapparat." },
  ],
  sources: [
    "Clark, C.: Preußen. Aufstieg und Niedergang, 2007",
    "Büsch, O.: Militärsystem und Sozialleben im alten Preußen, 1962",
    "Deutsche Eroberung Lexikon: Saison 05 / Soldatenkönig",
  ],
  questions: [
    q("Wann regierte Friedrich Wilhelm I.?", ["1640–1688", "1701–1713", "1713–1740", "1740–1786"], 2, "Beiname Soldatenkönig."),
    q("Welchen Beinamen trägt Friedrich Wilhelm I.?", ["Großer Kurfürst", "Soldatenkönig", "Alter Fritz", "Barbarossa"], 1, "Wegen Heerespolitik und Disziplin."),
    q("Was ist das Kantonsystem?", ["Nur ein Steuersystem", "Rekrutierung nach Landeskantonen", "Eine Universität", "Ein Friedensvertrag"], 1, "Regimenter wurden Kantonen zugeordnet."),
    q("Wen sammelte der König als „Lange Kerls“?", ["Nur Gelehrte", "Besonders große Soldaten", "Nur Kaufleute", "Nur Bauern"], 1, "Potsdamer Riesengarde."),
    q("Was kürzte er besonders?", ["Die Armee", "Die Hofausgaben", "Nur die Kirchen", "Nur die Schulen"], 1, "Sparsamkeit am Hof."),
    q("Was prägte seine Herrschaft innen?", ["Nur Anarchie", "Einen strengen Beamtenstaat", "Nur Demokratie", "Nur die Hanse"], 1, "Zentrale Verwaltung und Disziplin."),
    q("Führte er große Angriffskriege?", ["Ja, um ganz Europa", "Nein, er stärkte vor allem Heer und Staat", "Nur gegen China", "Nur zur See"], 1, "Das Erbe nutzte Friedrich II."),
    q("Wer folgte ihm 1740?", ["Friedrich I.", "Friedrich II.", "Leopold I.", "Joseph II."], 1, "Beginn der Schlesischen Kriege."),
  ],
  body: [
    "Friedrich Wilhelm I. (1713–1740), der Soldatenkönig, baute Armee und Beamtenstaat aus und sparte am Hof.",
    "Kantonsystem und Lange Kerls prägen sein Bild; 1740 erbte Friedrich II. Heer und Kasse.",
  ],
};

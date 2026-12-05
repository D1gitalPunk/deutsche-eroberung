import { q } from "@/data/helpers";

/** SEO long-form article: Nürnberger Gesetze (Saison 09 / Folge 3 Vertiefung) */
export const ARTICLE_NUERNBERGER_GESETZE = {
  id: "nuernberger-gesetze",
  episode: "e09-3",
  parent: "judenverfolgung-bis-1939",
  title: "Nürnberger Gesetze",
  headline: "Rassegesetze von 1935 und die gesetzliche Entrechtung",
  summary:
    "Die Nürnberger Gesetze von September 1935 entzogen Jüdinnen und Juden die volle Staatsbürgerschaft und verboten Ehen mit Nichtjuden. Sie waren ein zentraler Schritt der rassistischen Entrechtung.",
  seo: {
    title: "Nürnberger Gesetze 1935 | Deutsche Eroberung",
    description:
      "Was die Nürnberger Gesetze 1935 bedeuteten – faktische Kernfakten zur rassistischen Entrechtung im NS-Staat.",
    image: "/articles/nuernberger-gesetze/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die Nürnberger Gesetze?",
    text:
      "Im September 1935 beschloss der Reichstag auf dem Reichsparteitag in Nürnberg Rassegesetze. Das Reichsbürgergesetz entzog Jüdinnen und Juden die volle Staatsbürgerschaft. Das Blutschutzgesetz verbot Ehen und außereheliche Beziehungen zwischen Juden und Nichtjuden. Damit wurde Antisemitismus zu Staatsrecht.",
  },
  takeaways: [
    "September 1935: Nürnberger Gesetze.",
    "Reichsbürgergesetz: Entzug voller Staatsbürgerschaft.",
    "Blutschutzgesetz: Ehe- und Beziehungsverbot.",
    "Antisemitismus als gesetzliche Staatsdoktrin.",
    "Stufe der Entrechtung vor 1938/39 und dem Holocaust.",
  ],
  glossary: [
    { term: "Nürnberger Gesetze", text: "Rassegesetze vom September 1935." },
    { term: "Reichsbürgergesetz", text: "Entzog Jüdinnen und Juden die volle Staatsbürgerschaft." },
    { term: "Blutschutzgesetz", text: "Verbot von Ehen und Beziehungen zwischen Juden und Nichtjuden." },
    { term: "Reichsparteitag", text: "NSDAP-Propagandaveranstaltung; 1935 in Nürnberg Schauplatz der Gesetze." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/nuernberger-gesetze/hero.jpg",
      alt: "Nürnberger Gesetze 1935: gesetzliche Entrechtung, kritisch und memorial",
      width: 1200,
      height: 675,
      caption: "Unrecht in Gesetzesform – 1935.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Die **Nürnberger Gesetze** zeigen, wie Unrecht in **Gesetzesform** gegossen wurde. Die Darstellung bleibt **sachlich und kritisch**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Judenverfolgung bis 1939](/spiel/epoche/epoche-09/artikel/judenverfolgung-bis-1939).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Friedländer, S.: Das Dritte Reich und die Juden, Bd. 1 (1998)** und **Benz, W.: Die Juden im Dritten Reich (1988)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **September 1935** – **Nürnberg** – **Reichsbürgergesetz** – **Blutschutzgesetz** – **Antisemitismus als Staatsrecht**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Nürnberger Gesetze 1935** ≠ **Nürnberger Prozesse 1945/46**. **Reichsbürgergesetz** ≠ Weimarer Verfassung.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Nürnberger Gesetze" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1935 (September)"],
        ["Ort", "Nürnberg (Reichsparteitag)"],
        ["Reichsbürgergesetz", "Entzug voller Staatsbürgerschaft"],
        ["Blutschutzgesetz", "Ehe- und Beziehungsverbot"],
        ["Charakter", "Rassistische Entrechtung"],
        ["Wirkung", "Antisemitismus als Staatsrecht"],
      ],
    },
    {
      type: "figure",
      src: "/articles/nuernberger-gesetze/steckbrief.jpg",
      alt: "Steckbrief Nürnberger Gesetze: Jahr, Ort und Kerninhalte",
      width: 1200,
      height: 675,
      caption: "Kernfakten der Unrechtsgesetze.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Die Gesetze betrafen Hunderttausende Menschen in Deutschland und wurden später auf besetzte Gebiete ausgeweitet.",
    },
    {
      type: "p",
      text: "Quiz: Wann erlassen? → **1935**. Quiz: Wo verkündet? → **In Nürnberg**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1935** · **Nürnberg** · **Reichsbürgergesetz** · **Blutschutzgesetz**.",
    },
    {
      type: "p",
      text: "Parent: [Judenverfolgung bis 1939](/spiel/epoche/epoche-09/artikel/judenverfolgung-bis-1939) – Kontext der Stufen.",
    },
    { type: "h2", id: "inhalt", text: "Inhalt der Gesetze" },
    {
      type: "figure",
      src: "/articles/nuernberger-gesetze/inhalt.jpg",
      alt: "Inhalt der Nürnberger Gesetze: Reichsbürger- und Blutschutzgesetz",
      width: 1200,
      height: 675,
      caption: "Zwei Gesetze – eine Unrechtsordnung.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Das **Reichsbürgergesetz** unterschied zwischen „Reichsbürgern“ und bloßen Staatsangehörigen. Jüdinnen und Juden verloren die volle politische Teilhabe.",
    },
    {
      type: "p",
      text: "Das **Blutschutzgesetz** verbot Ehen und außereheliche Beziehungen zwischen Juden und Nichtjuden. Es griff tief in private Lebensverhältnisse ein und markierte Menschen rassistisch.",
    },
    {
      type: "p",
      text: "Quiz: Was entzog das Reichsbürgergesetz? → **Die volle Staatsbürgerschaft**. Quiz: Was verbot das Blutschutzgesetz? → **Ehen und Beziehungen zwischen Juden und Nichtjuden**.",
    },
    {
      type: "p",
      text: "Quiz: Was wurde zum Staatsrecht? → **Rassistischer Antisemitismus**.",
    },
    {
      type: "callout",
      title: "Recht als Waffe",
      text: "Gesetze können Unrecht sein. Legalität ersetzt keine Menschenwürde.",
    },
    {
      type: "p",
      text: "Die Definition „wer Jude ist“ wurde bürokratisch und rassistisch festgeschrieben – Grundlage weiterer Verfolgung.",
    },
    { type: "h2", id: "wirkung", text: "Wirkung und Einordnung" },
    {
      type: "figure",
      src: "/articles/nuernberger-gesetze/wirkung.jpg",
      alt: "Wirkung der Nürnberger Gesetze: Unrechtsordnung und Entrechtung",
      width: 1200,
      height: 675,
      caption: "Zwischen Entrechtung und Eskalation.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Mit den Nürnberger Gesetzen wurde der **staatliche Antisemitismus** rechtlich festgeschrieben. Ausgrenzung war nicht nur Praxis, sondern **Gesetz**.",
    },
    {
      type: "p",
      text: "Historisch stehen die Gesetze zwischen früher Entrechtung ab 1933 und der Eskalation 1938 sowie dem Völkermord im Krieg. Sie sind ein zentrales Dokument der **Unrechtsordnung**.",
    },
    {
      type: "p",
      text: "Quiz: Zwischen welchen Phasen? → **Früher Entrechtung und späterer Eskalation/Holocaust**. Quiz: Bewertung? → **Zentrales Dokument der NS-Unrechtsordnung**.",
    },
    {
      type: "callout",
      title: "Stufen",
      text: "1933 Ausgrenzung → 1935 Gesetze → 1938 Pogrom → Krieg/Holocaust.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zur Folge 3: Nach 1935 folgte 1938 der **Novemberpogrom**. Im Krieg eskalierte die Verfolgung zum **[Holocaust](/spiel/epoche/epoche-09/artikel/holocaust)**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1935** – **Reichsbürger- / Blutschutzgesetz** – **Unrechtsordnung**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann wurden die Nürnberger Gesetze beschlossen?", a: "Im September 1935." },
    { q: "Was tat das Reichsbürgergesetz?", a: "Es entzog Jüdinnen und Juden die volle Staatsbürgerschaft." },
    { q: "Was tat das Blutschutzgesetz?", a: "Es verbot Ehen und Beziehungen zwischen Juden und Nichtjuden." },
    { q: "Warum sind die Gesetze zentral?", a: "Sie machten rassistische Entrechtung zum Staatsrecht." },
  ],
  sources: [
    "Friedländer, S.: Das Dritte Reich und die Juden, Bd. 1, 1998",
    "Benz, W.: Die Juden im Dritten Reich, 1988",
    "Deutsche Eroberung Lexikon: Saison 09 / Nürnberger Gesetze",
  ],
  questions: [
    q("Wann wurden die Nürnberger Gesetze erlassen?", ["1919", "1935", "1945", "1871"], 1, "September 1935."),
    q("Wo wurden sie verkündet?", ["Nur in Versailles", "In Nürnberg", "Nur in London", "Nur in der Hanse"], 1, "Reichsparteitag."),
    q("Was entzog das Reichsbürgergesetz?", ["Nur Schulferien", "Die volle Staatsbürgerschaft", "Nur Hanseprivilegien", "Nur den Euro"], 1, "Politische Entrechtung."),
    q("Was verbot das Blutschutzgesetz?", ["Nur Kirchenbau", "Ehen und Beziehungen zwischen Juden und Nichtjuden", "Nur Flottenbau", "Nur den Wiener Kongress"], 1, "Rassengesetz."),
    q("Was wurde damit zum Staatsrecht?", ["Nur Agrarreform", "Rassistischer Antisemitismus", "Nur die Goldene Bulle", "Nur 1848"], 1, "Unrechtsordnung."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Judenverfolgung bis 1939", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 3."),
    q("Zwischen welchen Phasen stehen die Gesetze historisch?", ["Nur Mittelalter und Hanse", "Früher Entrechtung und späterer Eskalation/Holocaust", "Nur 1871 und EU", "Nur 1848 und 1990"], 1, "Stufenmodell der Verfolgung."),
    q("Wie sind die Nürnberger Gesetze zu bewerten?", ["Als neutrales Sportgesetz", "Als zentrales Dokument der NS-Unrechtsordnung", "Als Hanseprivileg", "Als Schulferienordnung"], 1, "Kritische Einordnung."),
  ],
  body: [
    "Die Nürnberger Gesetze von 1935 entrechteten Jüdinnen und Juden per Staatsrecht.",
    "Reichsbürger- und Blutschutzgesetz waren zentrale Stufen der rassistischen Verfolgung.",
  ],
};

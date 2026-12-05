import { q } from "@/data/helpers";

/** SEO long-form article: Erster Weltkrieg (Saison 07 / Folge 6) */
export const ARTICLE_ERSTER_WELTKRIEG = {
  id: "erster-weltkrieg",
  episode: "e07-6",
  parent: null,
  title: "Erster Weltkrieg",
  headline: "Westfront, Ostfront, Niederlage 1918 und Weg zur Novemberrevolution",
  summary:
    "Der Erste Weltkrieg 1914–1918 brachte Stellungskrieg im Westen und beweglichere Fronten im Osten. 1918 unterlag das Deutsche Reich; Hunger, Erschöpfung und Militärkollaps mündeten in die Novemberrevolution.",
  seo: {
    title: "Erster Weltkrieg 1914–1918 | Deutsche Eroberung",
    description:
      "Westfront und Ostfront, Kriegsende 1918 und Auftakt der Novemberrevolution – Kernfakten zum Ersten Weltkrieg aus deutscher Sicht.",
    image: "/articles/erster-weltkrieg/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie endete der Erste Weltkrieg für das Deutsche Reich?",
    text:
      "Nach Jahren des Krieges mit Millionen Toten und der Materialschlacht an der Westfront brach die deutsche Kriegsanstrengung 1918 zusammen. Waffenstillstand am 11. November 1918; zuvor hatte die Novemberrevolution den Sturz der Monarchie eingeleitet.",
  },
  takeaways: [
    "Kriegsdauer: 1914–1918.",
    "Westfront: vor allem Stellungskrieg und Materialschlachten.",
    "Ostfront: größere Bewegungen; 1917/18 Frieden mit Sowjetrussland (Brest-Litowsk).",
    "1918: militärische und wirtschaftliche Erschöpfung Deutschlands.",
    "Novemberrevolution und Waffenstillstand 11. November 1918.",
  ],
  glossary: [
    { term: "Westfront", text: "Kampfzone vor allem in Frankreich und Belgien; Stellungskrieg." },
    { term: "Ostfront", text: "Kampfzone gegen Russland; beweglicher als der Westen." },
    { term: "Waffenstillstand", text: "11. November 1918; Ende der Kampfhandlungen mit Deutschland." },
    { term: "Novemberrevolution", text: "Revolution ab Anfang November 1918; Ende der Monarchie." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/erster-weltkrieg/hero.jpg",
      alt: "Erster Weltkrieg 1914–1918: Fronten, Erschöpfung und Kriegsende",
      width: 1200,
      height: 675,
      caption: "1914–1918 – Urkatastrophe und Ende des Kaiserreichs.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Erste Weltkrieg** ist die Urkatastrophe des 20. Jahrhunderts. Für das Kaiserreich endet er **1918** mit Niederlage und Revolution.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Deutsches Kaiserreich](/spiel/epoche/epoche-07). Vorher: [Weg in den Weltkrieg](/spiel/epoche/epoche-07/artikel/weg-weltkrieg).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Leonhard, J.: Die Büchse der Pandora (2014)** und **Mommsen, W. J.: Die Urkatastrophe des 20. Jahrhunderts (2002)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1914–1918** – **Westfront Stellungskrieg** – **USA 1917** – **Brest-Litowsk** – **Novemberrevolution** – **11. November 1918**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **1914–1918** ≠ **1939–1945**. **11. November 1918** ≠ **28. Juni 1914**. **Wilhelm II.** verliert den Thron ≠ Wilhelm I.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Erster Weltkrieg" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Dauer", "1914–1918"],
        ["Westfront", "Stellungskrieg, Materialschlachten"],
        ["Ostfront", "beweglicher; Krieg gegen Russland"],
        ["USA", "Kriegseintritt 1917 auf Seiten der Entente"],
        ["Waffenstillstand", "11. November 1918"],
        ["Innen", "Novemberrevolution, Ende der Monarchie"],
      ],
    },
    {
      type: "figure",
      src: "/articles/erster-weltkrieg/steckbrief.jpg",
      alt: "Steckbrief Erster Weltkrieg: Mobilmachung und Kriegswirtschaft",
      width: 1200,
      height: 675,
      caption: "Front und Heimat – totaler Krieg der Industriestaaten.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Millionen Soldaten und Zivilisten starben. Der Krieg veränderte Gesellschaft, Wirtschaft und Politik dauerhaft – und beendete das Kaiserreich.",
    },
    {
      type: "p",
      text: "Quiz: In welchen Jahren fand der Erste Weltkrieg statt? → **1914–1918**. Quiz: Wann trat der Waffenstillstand in Kraft? → **11. November 1918**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1914–1918** · **Stellungskrieg West** · **USA 1917** · **November 1918 / 11.11.**.",
    },
    {
      type: "p",
      text: "Blockade, Hungerwinter und Kriegswirtschaft prägten die Heimatfront. Ohne diesen Hintergrund bleibt das Ende 1918 unverständlich.",
    },
    { type: "h2", id: "fronten", text: "Westfront und Ostfront" },
    {
      type: "figure",
      src: "/articles/erster-weltkrieg/fronten.jpg",
      alt: "Westfront Stellungskrieg und Ostfront im Ersten Weltkrieg",
      width: 1200,
      height: 675,
      caption: "Westen: Gräben und Material · Osten: größere Bewegungen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "An der **Westfront** erstarrte der Krieg bald im **Stellungskrieg** mit Schützengräben und Materialschlachten (u. a. Verdun, Somme).",
    },
    {
      type: "p",
      text: "An der **Ostfront** gab es größere Truppenbewegungen. Nach der russischen Revolution schloss Sowjetrussland **1918** den Frieden von **Brest-Litowsk** mit den Mittelmächten – entlastete Deutschland aber nicht dauerhaft im Westen.",
    },
    {
      type: "p",
      text: "Der Kriegseintritt der **USA 1917** stärkte die Entente materiell und moralisch. U-Boot-Krieg und globale Dimensionen machten den Konflikt zum Weltkrieg im wörtlichen Sinn.",
    },
    {
      type: "p",
      text: "Quiz: Was prägte die Westfront besonders? → **Stellungskrieg und Materialschlachten**. Quiz: Wann traten die USA ein? → **1917**.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Frieden entlastete die Ostfront 1918 kurz? → **Brest-Litowsk**.",
    },
    {
      type: "callout",
      title: "Zwei Fronten",
      text: "**West**: Stellung / Material · **Ost**: beweglicher, dann **Brest-Litowsk** – aber keine Rettung im Westen.",
    },
    {
      type: "p",
      text: "Technisierung (Artillerie, Giftgas, Panzer später) und Massenheere definierten den modernen Krieg neu. Die Opferzahlen sprengten frühere Konflikte.",
    },
    { type: "h2", id: "ende-1918", text: "Niederlage 1918 und Novemberrevolution" },
    {
      type: "figure",
      src: "/articles/erster-weltkrieg/ende-1918.jpg",
      alt: "Ende 1918: Erschöpfung, Novemberrevolution und Waffenstillstand",
      width: 1200,
      height: 675,
      caption: "November 1918 – Monarchie stürzt, Waffenstillstand folgt.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1918** scheiterten die deutschen Offensiven im Westen; die Entente – gestärkt durch die **USA** (Kriegseintritt **1917**) – drängte vor. Hunger und Erschöpfung trafen die Heimatfront.",
    },
    {
      type: "p",
      text: "Anfang **November 1918** begann die **Novemberrevolution**. Kaiser Wilhelm II. verlor den Thron; am **11. November 1918** trat der **Waffenstillstand** in Kraft. Der Weg zur Weimarer Republik begann.",
    },
    {
      type: "p",
      text: "Matrosenaufstände und Rätebewegung leiteten den Umsturz ein. Die Oberste Heeresleitung hatte die Niederlage zuvor signalisiert; die politische Verantwortung wurde oft verschoben – Stoff für spätere Legenden und Krisen.",
    },
    {
      type: "p",
      text: "Quiz: Was begann innenpolitisch Anfang November 1918? → **Die Novemberrevolution**. Quiz: Wer verlor 1918 den Kaiserthron? → **Wilhelm II.**.",
    },
    {
      type: "p",
      text: "Quiz: Was folgte auf das Kaiserreich politisch? → **Der Weg zur Weimarer Republik**.",
    },
    {
      type: "callout",
      title: "Zwei Daten 1918",
      text: "**Novemberrevolution** (Anfang November) · **Waffenstillstand 11. November** – Reihenfolge merken.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Damit endet Saison 07. Als Nächstes folgt die Epoche der **Weimarer Republik** (1918–1933).",
    },
    {
      type: "p",
      text: "Lesetipp zurück: [Weg in den Weltkrieg](/spiel/epoche/epoche-07/artikel/weg-weltkrieg) für Bündnisse und Julikrise.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1914–1918 / Westfront** – **USA 1917 / Brest-Litowsk** – **Novemberrevolution & 11.11.1918**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wie lange dauerte der Erste Weltkrieg?", a: "1914–1918." },
    { q: "Was prägte die Westfront?", a: "Stellungskrieg und Materialschlachten." },
    { q: "Wann war der Waffenstillstand?", a: "11. November 1918." },
    { q: "Was geschah innenpolitisch im November 1918?", a: "Die Novemberrevolution; Ende der Monarchie." },
  ],
  sources: [
    "Leonhard, J.: Die Büchse der Pandora, 2014",
    "Mommsen, W. J.: Die Urkatastrophe des 20. Jahrhunderts, 2002",
    "Deutsche Eroberung Lexikon: Saison 07 / Erster Weltkrieg",
  ],
  questions: [
    q("In welchen Jahren fand der Erste Weltkrieg statt?", ["1870–1871", "1914–1918", "1939–1945", "1848–1849"], 1, "Vier Jahre Weltkrieg."),
    q("Was prägte die Westfront besonders?", ["Nur Seeschlachten ohne Landkrieg", "Stellungskrieg und Materialschlachten", "Nur Turniere", "Nur Handelsmessen"], 1, "Schützengräben in Frankreich/Belgien."),
    q("Wann traten die USA in den Krieg ein?", ["1914", "1917", "1918 erst nach Waffenstillstand", "1890"], 1, "Auf Seiten der Entente."),
    q("Wann trat der Waffenstillstand mit Deutschland in Kraft?", ["28. Juni 1914", "11. November 1918", "18. Januar 1871", "9. Mai 1945"], 1, "Ende der Kampfhandlungen."),
    q("Was begann innenpolitisch Anfang November 1918?", ["Nur der Kulturkampf", "Die Novemberrevolution", "Nur die Reichsgründung", "Nur der Flottenbau Tirpitz’"], 1, "Sturz der Monarchie."),
    q("Welcher Frieden entlastete die Ostfront 1918 kurz?", ["Versailles 1919 sofort", "Brest-Litowsk", "Nur Westfälischer Friede 1648", "Nur Wiener Kongress"], 1, "Mit Sowjetrussland."),
    q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Franz II.", "Friedrich III. erneut"], 1, "Ende des Kaiserreichs."),
    q("Was folgte auf das Kaiserreich politisch?", ["Sofort die EU", "Der Weg zur Weimarer Republik", "Nur der Rheinbund", "Nur der Deutsche Bund 1815 erneut"], 1, "Nach Novemberrevolution."),
  ],
  body: [
    "1914–1918 kämpfte das Reich an West- und Ostfront; der Westen erstarrte im Stellungskrieg.",
    "1918 folgten Niederlage, Novemberrevolution und Waffenstillstand am 11. November.",
  ],
};

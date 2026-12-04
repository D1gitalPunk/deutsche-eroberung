import { q } from "@/data/helpers";

/** SEO long-form article: Normannen und Ungarn (Saison 01 / Folge 6) */
export const ARTICLE_NORMANNEN_UNGARN = {
  id: "normannen-ungarn",
  episode: "e01-6",
  parent: "ostfranken",
  title: "Normannen und Ungarn",
  headline: "Normannen und Ungarn: Hamburg 845, Pressburg 907, Herzogtümer",
  summary:
    "845 plünderten Wikinger Hamburg; der Erzbischofssitz ging nach Bremen. Normannische Flotten fuhren Rhein und Seine hinauf. Ab 899 unternahmen ungarische Reiter Streifzüge; 907 unterlag ein bayerisches Heer bei Pressburg. Die Abwehr stärkte die regionalen Herzogtümer.",
  seo: {
    title: "Normannen & Ungarn: Hamburg 845, Pressburg 907 | Deutsche Eroberung",
    description:
      "Wikinger plündern Hamburg 845, Flotten auf Rhein und Seine, Ungarn ab 899, Pressburg 907 – äußere Bedrohungen stärken die Herzogtümer.",
    image: "/articles/normannen-ungarn/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wie bedrohten Normannen und Ungarn das Ostfrankenreich?",
    text:
      "845 plünderten Wikinger Hamburg; das Erzbistum wurde nach Bremen verlegt. Normannische Flotten fuhren Rhein und Seine hinauf. Ab 899 unternahmen ungarische Reiterkrieger Streifzüge bis nach Bayern, Sachsen und Burgund. 907 unterlag ein bayerisches Heer bei Pressburg. Die Abwehr dieser Gefahren stärkte die regionalen Herzogtümer wie Sachsen, Bayern, Schwaben, Franken und Lothringen.",
  },
  takeaways: [
    "845 plünderten Wikinger Hamburg; der Erzbischofssitz wurde nach Bremen verlegt.",
    "Normannische Flotten fuhren Rhein und Seine hinauf.",
    "Ab 899 unternahmen ungarische Reiterkrieger Streifzüge ins Frankenreich.",
    "907 unterlag ein bayerisches Heer den Ungarn bei Pressburg (heute Bratislava).",
    "Die Abwehr äußerer Bedrohungen stärkte die regionalen Herzogtümer.",
  ],
  glossary: [
    { term: "Normannen / Wikinger", text: "Seefahrer aus dem Norden; 845 Plünderung Hamburgs, Flotten auf Rhein und Seine." },
    { term: "Ungarn", text: "Reiterkrieger; Streifzüge ab 899, Sieg bei Pressburg 907." },
    { term: "Pressburg 907", text: "Niederlage eines bayerischen Heeres gegen die Ungarn; heute Bratislava." },
    { term: "Herzogtümer", text: "Regionale Machtblöcke (u. a. Sachsen, Bayern, Schwaben, Franken, Lothringen), gestärkt durch Abwehr." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "p",
      text: "Im [Ostfrankenreich](/spiel/epoche/epoche-01/artikel/ostfranken) wechseln Dynastien – parallel drohen **Normannen** und **Ungarn**. Parent-Vertiefung von Folge 6 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01).",
    },
    {
      type: "p",
      text: "Merkspruch: **845** Hamburg/Bremen – **ab 899** Ungarn – **907** Pressburg – Folge: stärkere **Herzogtümer**.",
    },
    {
      type: "p",
      text: "Äußere Gefahr erklärt innere Machtverschiebung: Wer lokal verteidigt, gewinnt Gewicht gegenüber dem Königtum.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Äußere Bedrohungen" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["845", "Wikinger pluendern Hamburg; Erzbistum → Bremen"],
        ["Flotten", "Rhein und Seine hinauf"],
        ["Ungarn ab", "899"],
        ["907", "Pressburg: bayerisches Heer unterliegt"],
        ["Folge", "Regionale Herzogtuemer gestaerkt"],
        ["Parent", "Ostfrankenreich"],
      ],
    },
    {
      type: "p",
      text: "Nicht verwechseln: Awaren (790er, unter Karl) ≠ Ungarn (ab 899). Andere Zeit, anderes Reitervolk.",
    },
    { type: "h2", id: "normannen", text: "845: Hamburg und die Flotten" },
    {
      type: "p",
      text: "**845** plünderten **Wikinger** **Hamburg**. Der **Erzbischofssitz** wurde danach nach **Bremen** verlegt.",
    },
    {
      type: "p",
      text: "**Normannische Flotten** fuhren **Rhein** und **Seine** hinauf – Flüsse als Einfallstraßen, Städte und Klöster als Ziele.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Jahr **845**, Stadt **Hamburg**, Verlegung nach **Bremen**.",
    },
    {
      type: "callout",
      title: "Namen",
      text: "In den Quellen und im Schulwortschatz: Wikinger, Normannen, Nordmänner – hier synonym für die Seefahrerbedrohung des 9. Jahrhunderts.",
    },
    { type: "h2", id: "ungarn", text: "Ab 899: Ungarn und Pressburg 907" },
    {
      type: "p",
      text: "**Ab 899** unternahmen **ungarische Reiterkrieger** Streifzüge bis nach **Bayern**, **Sachsen** und **Burgund**. Die Heere waren sehr beweglich.",
    },
    {
      type: "p",
      text: "**907** unterlag ein **bayerisches Heer** bei **Pressburg** (heute **Bratislava**).",
    },
    {
      type: "p",
      text: "Quiz: Beginn der Streifzüge **ab 899**, Niederlage **907** bei **Pressburg** – nicht Augsburg (Lechfeld kommt später, außerhalb dieses Stub-Rahmens).",
    },
    { type: "h2", id: "herzogtuemer", text: "Abwehr stärkt die Herzogtümer" },
    {
      type: "p",
      text: "Die **Abwehr** dieser Gefahren **stärkte die regionalen Herzogtümer** – etwa Sachsen, Bayern, Schwaben, Franken und Lothringen.",
    },
    {
      type: "p",
      text: "Wer Heere stellt und Grenzen schützt, sammelt Macht. Das Königtum nach 911/919 muss mit starken Herzögen rechnen – eine Voraussetzung der ottonischen Ordnung.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Hamburg 845 / Bremen. Zweitens – Ungarn ab 899, Pressburg 907. Drittens – stärkere Herzogtümer. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    {
      q: "Welche Stadt plünderten Wikinger 845?",
      a: "Hamburg; der Erzbischofssitz wurde nach Bremen verlegt.",
    },
    {
      q: "Ab wann unternahmen Ungarn Streifzüge?",
      a: "Ab 899.",
    },
    {
      q: "Wo unterlag 907 ein bayerisches Heer?",
      a: "Bei Pressburg (heute Bratislava).",
    },
    {
      q: "Wohin fuhren normannische Flotten?",
      a: "Rhein und Seine hinauf.",
    },
    {
      q: "Was stärkte die Abwehr äußerer Bedrohungen?",
      a: "Die regionalen Herzogtümer.",
    },
    {
      q: "Wohin wurde das Erzbistum nach 845 verlegt?",
      a: "Nach Bremen.",
    },
    {
      q: "Zu welchem Parent-Artikel gehört dieser Text?",
      a: "Zum Ostfrankenreich (Folge 6).",
    },
  ],
  sources: [
    "Bowlus, C.: The Battle of Lechfeld and its Aftermath, 2006",
    "Hartmann, W.: Ludwig der Deutsche, 2002",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 6",
  ],
  questions: [
    q("Welche Stadt plünderten Wikinger 845?", ["Köln", "Hamburg", "Lübeck", "Trier"], 1, "Der Erzbischofssitz wurde danach nach Bremen verlegt."),
    q("Ab wann unternahmen Ungarn Streifzüge ins Frankenreich?", ["um 750", "ab 899", "ab 1050", "ab 1241"], 1, "Die ungarischen Reiterheere waren sehr beweglich."),
    q("Wo unterlag 907 ein bayerisches Heer den Ungarn?", ["Pressburg", "Augsburg", "Wien", "Passau"], 0, "Heute Bratislava."),
    q("Was stärkte die Abwehr äußerer Bedrohungen im Ostfrankenreich?", ["Die Städte", "Die regionalen Herzogtümer", "Den Papst", "Die Hanse"], 1, "Sachsen, Bayern, Schwaben, Franken und Lothringen."),
    q("Wohin wurde der Erzbischofssitz nach der Plünderung Hamburgs verlegt?", ["Köln", "Bremen", "Mainz", "Trier"], 1, "Nach 845."),
    q("Welche Flüsse befuhren normannische Flotten?", ["Nur die Donau", "Rhein und Seine", "Nur die Elbe", "Nur den Po"], 1, "Einfall über die Flüsse."),
    q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Bonifatius allein", "Ostfrankenreich", "Lex Salica", "Nebra"], 1, "Vertiefung von Folge 6."),
    q("Wann unterlag das bayerische Heer bei Pressburg?", ["845", "899", "907", "919"], 2, "Ungarnkrieg der Frühzeit."),
  ],
  body: [
    "845 plünderten Wikinger Hamburg, das Erzbistum wurde nach Bremen verlegt. Normannische Flotten fuhren Rhein und Seine hinauf.",
    "Ab 899 unternahmen ungarische Reiterkrieger Streifzüge bis nach Bayern, Sachsen und Burgund; 907 unterlag ein bayerisches Heer bei Pressburg. Die Abwehr dieser Gefahren stärkte die regionalen Herzogtümer.",
  ],
};

import { q } from "@/data/helpers";

/** SEO long-form article: Ostfrankenreich (Saison 01 / Folge 6) */
export const ARTICLE_OSTFRANKEN = {
  id: "ostfranken",
  episode: "e01-6",
  parent: null,
  title: "Das Ostfrankenreich",
  headline: "Ostfrankenreich: Meersen, Ludwig das Kind, Konrad I., Heinrich I.",
  summary:
    "Ludwig der Deutsche herrschte bis 876. Mit Meersen (870) und Ribemont (880) kam Lothringen weitgehend zum Osten. 911 starb mit Ludwig dem Kind der letzte ostfränkische Karolinger; 911 folgte Konrad I., 919 Heinrich I. – Beginn der Ottonen.",
  seo: {
    title: "Ostfrankenreich: 911, Konrad I. & Heinrich I. | Deutsche Eroberung",
    description:
      "Ludwig der Deutsche bis 876, Meersen 870 und Ribemont 880, Ludwig das Kind 911, Konrad I. und Heinrich I. 919 – Weg zu den Ottonen.",
    image: "/articles/ostfranken/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war das Ostfrankenreich nach Verdun?",
    text:
      "Nach Verdun 843 herrschte Ludwig der Deutsche im Osten bis 876. Durch die Verträge von Meersen 870 und Ribemont 880 kam Lothringen weitgehend an den Osten. 911 starb mit Ludwig dem Kind der letzte ostfränkische Karolinger. Die Großen wählten Konrad I.; 919 folgte der Sachsenherzog Heinrich I. und begründete die Dynastie der Ottonen.",
  },
  takeaways: [
    "Ludwig der Deutsche herrschte im Ostfrankenreich bis 876.",
    "Meersen (870) und Ribemont (880) brachten Lothringen weitgehend an den Osten.",
    "911 starb mit Ludwig dem Kind der letzte ostfränkische Karolinger.",
    "911 wählten die Großen den Franken Konrad I.",
    "919 wurde Heinrich I. erster König aus sächsischem Haus – Beginn der Ottonen.",
  ],
  glossary: [
    { term: "Ludwig der Deutsche", text: "Herrscher des Ostfrankenreichs nach Verdun; bis 876." },
    { term: "Meersen und Ribemont", text: "Verträge 870 und 880; Lothringen kommt weitgehend zum Osten." },
    { term: "Ludwig das Kind", text: "Letzter ostfränkischer Karolinger; starb 911 mit 18 Jahren." },
    { term: "Konrad I.", text: "911 von den Großen gewählt; stammte aus Franken – noch kein Ottone." },
    { term: "Heinrich I.", text: "Sachsenherzog; 919 König, Beginn der Ottonen." },
    { term: "Ottonen", text: "Sächsisches Königshaus ab Heinrich I. 919." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/ostfranken/hero.jpg",
      alt: "Ostfränkische Residenz auf einem Hügel über einer Flusslandschaft des 9. Jahrhunderts",
      width: 1200,
      height: 675,
      caption: "Vom karolingischen Osten zu Konrad I. und Heinrich I. – Weg zu den Ottonen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Verdun 843](/spiel/epoche/epoche-01/artikel/verdun) steht der Osten allein im Fokus: Folge 6 der [Saison Frankenreich & Karolinger](/spiel/epoche/epoche-01) – vom karolingischen Ostreich zu **Konrad I.** und **Heinrich I.**",
    },
    {
      type: "p",
      text: "Äußere Bedrohungen derselben Zeit: [Normannen und Ungarn](/spiel/epoche/epoche-01/artikel/normannen-ungarn). Hier: Dynastie, Lothringen, Dynastiewechsel 911/919.",
    },
    {
      type: "p",
      text: "Merkspruch: **876** Ende Ludwigs des Deutschen – **870/880** Lothringen – **911** Ludwig das Kind / Konrad I. – **919** Heinrich I.",
    },
    {
      type: "p",
      text: "Ostfranken ist nach Verdun der östliche Teil des alten Karlsreiches. Was hier zählt: wie Lothringen anschließt, wie die Karolingerlinie endet und wie die Ottonen beginnen.",
    },
    {
      type: "p",
      text: "Ludwig der Deutsche regiert diesen Osten bis **876**. Danach folgen Erben, Grenzverträge und schließlich der Dynastiewechsel – ohne dass die äußeren Bedrohungen warten.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Ostfrankenreich" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ludwig der Deutsche", "bis 876"],
        ["Lothringen", "Meersen 870, Ribemont 880 → weitgehend Osten"],
        ["Letzter Karolinger Osten", "Ludwig das Kind († 911)"],
        ["911", "Wahl Konrads I. (Franken)"],
        ["919", "Heinrich I. (Sachsen) – Ottonen"],
        ["Vertiefung", "Normannen und Ungarn"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Konrad I. ≠ Heinrich I.; 911 ≠ 919; Ludwig das Kind ≠ Ludwig der Fromme ≠ Ludwig der Deutsche.",
    },
    {
      type: "p",
      text: "Für Spielerinnen und Spieler reicht die harte Kante: 876, Meersen/Ribemont, 911, 919. Der Rest erklärt den Übergang vom Karolinger- zum Ottonenreich.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Ludwig der Deutsche bis 876 · Lothringen 870/880 · Ende 911 · Ottonenstart 919.",
    },
    { type: "h2", id: "lothringen", text: "Meersen und Ribemont: Lothringen nach Osten" },
    {
      type: "figure",
      src: "/articles/ostfranken/lothringen.jpg",
      alt: "Vertrag von Meersen: Könige und Bischöfe regeln den Anschluss Lothringens an den Osten",
      width: 1200,
      height: 675,
      caption: "870/880: Meersen und Ribemont – Lothringen weitgehend an den Osten.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mit den Verträgen von **Meersen (870)** und **Ribemont (880)** kam **Lothringen** weitgehend zum **Osten**. Das Mittelreich Lothars schrumpft und zerfällt; der Osten gewinnt.",
    },
    {
      type: "p",
      text: "Nach [Verdun](/spiel/epoche/epoche-01/artikel/verdun) war Lothringen der Mittelstreifen mit Kaiserwürde. Die Folgeverträge verschieben die Gewichte – Quiz-Kern: Verträge = **Meersen und Ribemont**, Jahre **870** und **880** – nicht Verdun und Aachen.",
    },
    {
      type: "p",
      text: "Lothringen bleibt Grenzraum und Streitobjekt – aber die Richtung nach 870/880 ist klar: Anschluss an Ostfranken.",
    },
    {
      type: "callout",
      title: "Name",
      text: "Lothringen = Lotharii regnum. Der Name überlebt die Karolinger und bleibt geographische und politische Marke.",
    },
    { type: "h2", id: "karolinger-ende", text: "911: Ludwig das Kind und Konrad I." },
    {
      type: "figure",
      src: "/articles/ostfranken/karolinger-ende.jpg",
      alt: "Tod Ludwigs des Kindes und Wahl Konrads I. durch die Großen 911",
      width: 1200,
      height: 675,
      caption: "911: Ludwig das Kind stirbt – letzter ostfränkischer Karolinger; Wahl Konrads I.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**911** starb mit **Ludwig dem Kind** der **letzte ostfränkische Karolinger** – mit **18 Jahren**. Die Blutslinie im Osten endet.",
    },
    {
      type: "p",
      text: "Die **Großen** wählten denselben Jahr **Konrad I.** – aus **Franken**. Kein Ottone noch, aber auch kein Karolinger mehr. Die Wahl zeigt: Königsmacht hängt an den Großen, nicht nur am Stammbaum.",
    },
    {
      type: "p",
      text: "Quiz: letzter ostfränkischer Karolinger = **Ludwig das Kind**; Wahl 911 = **Konrad I.** – nicht Heinrich I. (das ist 919).",
    },
    {
      type: "callout",
      title: "Zwei Jahre",
      text: "911 = Karolingerende + Konrad. 919 = Heinrich I. / Ottonen. Nicht vermischen.",
    },
    { type: "h2", id: "ottonen", text: "919: Heinrich I. und die Ottonen" },
    {
      type: "figure",
      src: "/articles/ostfranken/ottonen.jpg",
      alt: "Erhebung Heinrichs I. zum König durch die Großen 919",
      width: 1200,
      height: 675,
      caption: "919: Heinrich I., Sachsenherzog – Beginn der Ottonen.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**919** folgte der **Sachsenherzog Heinrich I.** – Beginn der **Ottonen**. Erster König aus sächsischem Haus auf ostfränkischem Thron.",
    },
    {
      type: "p",
      text: "Damit schließt Saison 01 den Bogen: von Chlodwig über Karl und Verdun zum Reich, das die Ottonen weiterformen. Äußere Bedrohung und Herzogtümer: [Normannen und Ungarn](/spiel/epoche/epoche-01/artikel/normannen-ungarn).",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Heinrich I. ≠ Otto I. (Sohn, später); 919 ≠ 911; Sachsenherzog ≠ Franken Konrad.",
    },
    {
      type: "p",
      text: "Drei Punkte zum Mitnehmen: Erstens – Meersen/Ribemont (**870/880**). Zweitens – **911** Ludwig das Kind / Konrad I. Drittens – **919** Heinrich I. Dann: Wissen beweisen.",
    },
    {
      type: "callout",
      title: "Weiter",
      text: "Parent-Vertiefung Folge 6: [Normannen und Ungarn](/spiel/epoche/epoche-01/artikel/normannen-ungarn).",
    },
  ],
  faq: [
    {
      q: "Bis wann herrschte Ludwig der Deutsche?",
      a: "Bis 876.",
    },
    {
      q: "Durch welche Verträge kam Lothringen weitgehend an den Osten?",
      a: "Meersen (870) und Ribemont (880).",
    },
    {
      q: "Wer war der letzte ostfränkische Karolinger?",
      a: "Ludwig das Kind; er starb 911 mit 18 Jahren.",
    },
    {
      q: "Wen wählten die Großen 911?",
      a: "Konrad I. aus Franken.",
    },
    {
      q: "Wer wurde 919 König?",
      a: "Heinrich I., Sachsenherzog – Beginn der Ottonen.",
    },
    {
      q: "Was begann mit Heinrich I.?",
      a: "Die Dynastie der Ottonen.",
    },
    {
      q: "Wann starb Ludwig das Kind?",
      a: "911.",
    },
    {
      q: "Welcher Artikel vertieft Normannen und Ungarn?",
      a: "Normannen und Ungarn – Parent-Vertiefung Folge 6.",
    },
  ],
  sources: [
    "Hartmann, W.: Ludwig der Deutsche, 2002",
    "Schieffer, R.: Die Karolinger, 2014",
    "Deutsche Eroberung Lexikon: Saison 01 / Folge 6",
  ],
  questions: [
    q("Durch welche Verträge kam Lothringen weitgehend an den Osten?", ["Verdun und Aachen", "Meersen und Ribemont", "Worms und Speyer", "Prüm und Fulda"], 1, "870 und 880."),
    q("Wer war der letzte ostfränkische Karolinger?", ["Arnulf von Kärnten", "Karl III. der Dicke", "Ludwig das Kind", "Konrad I."], 2, "Er starb 911 mit 18 Jahren."),
    q("Wen wählten die Großen 911 zum König?", ["Heinrich I.", "Konrad I.", "Otto I.", "Arnulf"], 1, "Konrad stammte aus Franken."),
    q("Wer wurde 919 erster König aus sächsischem Haus?", ["Otto I.", "Konrad I.", "Heinrich I.", "Liudolf"], 2, "Heinrich I. begründete die Dynastie der Ottonen."),
    q("Bis wann herrschte Ludwig der Deutsche?", ["843", "870", "876", "911"], 2, "Ostfranken nach Verdun."),
    q("In welchen Jahren liegen Meersen und Ribemont?", ["841 und 842", "870 und 880", "911 und 919", "800 und 814"], 1, "Lothringen an den Osten."),
    q("Was begann 919 mit Heinrich I.?", ["Die Merowinger", "Die Ottonen", "Die Hanse", "Das Byzantinische Reich"], 1, "Sächsisches Königshaus."),
    q("Welcher Artikel vertieft Normannen und Ungarn?", ["Lex Salica", "Normannen und Ungarn", "Bonifatius", "Nebra"], 1, "Parent-Vertiefung Folge 6."),
  ],
  body: [
    "Ludwig der Deutsche herrschte bis 876. Mit den Verträgen von Meersen (870) und Ribemont (880) kam Lothringen weitgehend zum Osten.",
    "911 starb mit Ludwig dem Kind der letzte ostfränkische Karolinger. Die Großen wählten den Franken Konrad I.; 919 folgte der Sachsenherzog Heinrich I. – Beginn der Ottonen.",
  ],
};

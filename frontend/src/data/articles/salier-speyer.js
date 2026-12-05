import { q } from "@/data/helpers";

/** SEO long-form article: Die Salier und der Speyerer Dom (Saison 02 / Folge 3) */
export const ARTICLE_SALIER_SPEYER = {
  id: "salier-speyer",
  episode: "e02-3",
  parent: null,
  title: "Die Salier und der Speyerer Dom",
  headline: "Konrad II., Burgund 1033 und der Dom zu Speyer",
  summary:
    "1024 wählten die Großen den Franken Konrad II. zum ersten salischen König. 1033 gewann er Burgund hinzu. Um 1030 begann der Dom zu Speyer – größte erhaltene romanische Kirche der Welt und UNESCO-Welterbe seit 1981.",
  seo: {
    title: "Salier & Speyerer Dom: Konrad II. | Deutsche Eroberung",
    description:
      "Konrad II. wird 1024 erster Salier, gewinnt 1033 Burgund, beginnt um 1030 den Speyerer Dom – Grablege und größte erhaltene romanische Kirche, UNESCO seit 1981.",
    image: "/articles/salier-speyer/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer waren die Salier – und warum Speyer?",
    text:
      "Die Salier waren ein fränkisches Königshaus am Mittelrhein. Erster König war Konrad II. (1024). Um 1030 ließ er den Dom zu Speyer beginnen: Grablege der salischen Kaiser, größte erhaltene romanische Kirche der Welt und seit 1981 UNESCO-Welterbe.",
  },
  takeaways: [
    "1024 wurde der Franken Konrad II. erster salischer König.",
    "1033 gewann er das Königreich Burgund hinzu – das Reich bestand aus drei Königreichen.",
    "Um 1030 begann der Bau des Domes zu Speyer.",
    "Speyer ist Grablege der salischen Kaiser und größte erhaltene romanische Kirche der Welt.",
    "Seit 1981 ist der Dom UNESCO-Welterbe.",
  ],
  glossary: [
    { term: "Salier", text: "Fränkische Königsdynastie (1024–1125); Machtzentrum am Mittelrhein." },
    { term: "Konrad II.", text: "Erster salischer König, gewählt 1024; gewinnt 1033 Burgund." },
    { term: "Speyerer Dom", text: "Romanische Kathedrale, begonnen um 1030; Grablege der Salier; UNESCO seit 1981." },
    { term: "Burgund", text: "Königreich, das Konrad II. 1033 dem Reich hinzufügte." },
    { term: "Mittelrhein", text: "Machtzentrum der Salier; fränkische Kernlandschaft." },
    { term: "UNESCO 1981", text: "Speyer als Welterbe – zweites deutsches Denkmal nach Aachen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/salier-speyer/hero.jpg",
      alt: "Speyerer Dom als romanische Grablege der Salier am Rhein",
      width: 1200,
      height: 675,
      caption: "Speyer: Grablege der Salier – größte erhaltene romanische Kirche.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Mit dem Ende der [Ottonen 1024](/spiel/epoche/epoche-02/artikel/otto-iii-heinrich-ii) wählen die Großen einen Franken: **Konrad II.** – den ersten **Salier**. Sein Monument steht in **Speyer**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Vertiefung: [Heinrich III. und die Kirchenreform](/spiel/epoche/epoche-02/artikel/heinrich-iii).",
    },
    {
      type: "p",
      text: "Merkspruch: **1024** Konrad – **1033** Burgund – Dom **um 1030** – UNESCO **1981**.",
    },
    {
      type: "p",
      text: "Die Salier lösen die Ottonen ab, ohne das Kaisertum aufzugeben. Speyer wird ihr steinernes Programm: Dynastie, Herrschaft, Memoria.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Salier und Speyer" },
    {
      type: "table",
      caption: "Merksätze",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Erster König", "Konrad II. (1024)"],
        ["Stamm", "Franken (Mittelrhein)"],
        ["Burgund", "1033 hinzugewonnen"],
        ["Dombeginn", "um 1030"],
        ["Bedeutung Dom", "größte erhaltene romanische Kirche; Grablege"],
        ["UNESCO", "seit 1981"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Speyer ≠ Bamberg (Heinrich II.); UNESCO Speyer **1981** ≠ Aachen 1978; Stamm = **Franken**, nicht Sachsen.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Konrad 1024 · Franken/Mittelrhein · Burgund 1033 · Speyer um 1030 / UNESCO 1981.",
    },
    { type: "h2", id: "konrad", text: "1024: Konrad II., der erste Salier" },
    {
      type: "figure",
      src: "/articles/salier-speyer/konrad.jpg",
      alt: "Königswahl Konrads II. als erster Salier 1024",
      width: 1200,
      height: 675,
      caption: "1024: Konrad II. – erster salischer König, Stamm Franken.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**1024** wählen die Großen **Konrad II.** zum König – den ersten aus dem Haus der **Salier**. Sie gehören den **Franken** an; ihr Machtzentrum liegt am **Mittelrhein**.",
    },
    {
      type: "p",
      text: "Quiz: erster salischer König = **Konrad II.**, Stamm = **Franken**, Jahr = **1024**.",
    },
    {
      type: "p",
      text: "Nach den sächsischen Ottonen rückt wieder ein fränkisches Haus in die Mitte – geografisch und politisch am Rhein.",
    },
    { type: "h2", id: "burgund", text: "1033: Königreich Burgund" },
    {
      type: "figure",
      src: "/articles/salier-speyer/burgund.jpg",
      alt: "Konrad II. gewinnt 1033 das Königreich Burgund hinzu",
      width: 1200,
      height: 675,
      caption: "1033 Burgund: das Reich besteht nun aus drei Königreichen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1033** gewinnt Konrad II. das **Königreich Burgund** hinzu. Das Reich besteht nun aus **drei Königreichen** (östliches Frankenreich/Deutschland, Italien, Burgund).",
    },
    {
      type: "p",
      text: "Das erweitert Handlungsspielraum und Verpflichtungen – ein Schritt zur imperialen Mehrkönigsstruktur.",
    },
    {
      type: "p",
      text: "Quiz: hinzugewonnenes Königreich = **Burgund**, Jahr = **1033**.",
    },
    { type: "h2", id: "speyer", text: "Um 1030: Der Dom zu Speyer" },
    {
      type: "figure",
      src: "/articles/salier-speyer/speyer.jpg",
      alt: "Bau des Speyerer Doms um 1030 unter Konrad II.",
      width: 1200,
      height: 675,
      caption: "Um 1030: Dombeginn – Grablege und romanisches Monument.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Um **1030** lässt Konrad den **Dom zu Speyer** beginnen. Er wird **Grablege der salischen Kaiser** und gilt als **größte erhaltene romanische Kirche der Welt**.",
    },
    {
      type: "p",
      text: "Steinernes Programm: Dynastie, Herrschaft, Memoria. Weinfurter (2004) ordnet Speyer ins „Jahrhundert der Salier“ ein.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Speyer = Salier-Grablege. Bamberg = Heinrich II. Köln/Worms = andere Dome. Im Quiz zählt Speyer.",
    },
    { type: "h2", id: "unesco", text: "UNESCO-Welterbe seit 1981" },
    {
      type: "p",
      text: "Seit **1981** ist der Speyerer Dom **UNESCO-Welterbe** – als zweites deutsches Denkmal nach Aachen. Domkapitel und Denkmalpflege halten die Überlieferung lebendig.",
    },
    {
      type: "p",
      text: "Quiz: UNESCO seit **1981**; Bedeutung = größte erhaltene **romanische** Kirche – nicht gotisch, nicht „älteste Kirche der Welt“.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Heinrich III. greift in die Papstpolitik ein (Sutri 1046) – und die Reform wendet sich bald gegen den Laieneinfluss, auch den des Kaisers: [Heinrich III.](/spiel/epoche/epoche-02/artikel/heinrich-iii).",
    },
    {
      type: "p",
      text: "Drei Punkte: Konrad **1024** – Burgund **1033** – Speyer um **1030** / UNESCO **1981**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wer war der erste salische König?", a: "Konrad II., gewählt 1024." },
    { q: "Welches Königreich gewann Konrad 1033?", a: "Burgund." },
    { q: "Welcher Dom ist die Grablege der Salier?", a: "Der Speyerer Dom." },
    { q: "Seit wann ist Speyer UNESCO-Welterbe?", a: "Seit 1981." },
    { q: "Welchem Stamm gehörten die Salier an?", a: "Den Franken; Machtzentrum am Mittelrhein." },
    { q: "Wann begann der Dom ungefähr?", a: "Um 1030." },
    { q: "Was gilt für den Speyerer Dom?", a: "Größte erhaltene romanische Kirche der Welt." },
    { q: "Wann wurden die Salier Könige?", a: "1024 mit Konrad II." },
  ],
  sources: [
    "Domkapitel Speyer",
    "Weinfurter, S.: Das Jahrhundert der Salier, 2004",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 3",
  ],
  questions: [
    q("Wer war der erste salische König?", ["Heinrich III.", "Konrad II.", "Heinrich IV.", "Lothar III."], 1, "Gewählt 1024."),
    q("Welches Königreich gewann Konrad II. 1033 hinzu?", ["Italien", "Burgund", "Böhmen", "Polen"], 1, "Das Reich bestand nun aus drei Königreichen."),
    q("Welcher Dom ist die Grablege der salischen Kaiser?", ["Kölner Dom", "Speyerer Dom", "Wormser Dom", "Bamberger Dom"], 1, "Begonnen um 1030."),
    q("Was gilt der Speyerer Dom?", ["Älteste Kirche der Welt", "Größte erhaltene romanische Kirche der Welt", "Höchster Kirchturm", "Erste gotische Kathedrale"], 1, "Seit 1981 UNESCO-Welterbe."),
    q("Seit wann ist der Speyerer Dom UNESCO-Welterbe?", ["1978", "1981", "1996", "2005"], 1, "Als zweites deutsches Denkmal nach Aachen."),
    q("Welchem Stamm gehörten die Salier an?", ["Sachsen", "Franken", "Bayern", "Schwaben"], 1, "Ihr Machtzentrum lag am Mittelrhein."),
    q("Wann begann der Bau des Speyerer Doms ungefähr?", ["962", "um 1030", "1077", "1122"], 1, "Unter Konrad II."),
    q("Wann wurden die Salier Könige?", ["919", "962", "1024", "1138"], 2, "Mit Konrad II. nach dem Ende der Ottonen."),
  ],
  body: [
    "1024 wählten die Großen den Franken Konrad II. zum König – der erste Salier. 1033 gewann er das Königreich Burgund hinzu.",
    "Um 1030 ließ Konrad den Dom zu Speyer beginnen, die größte erhaltene romanische Kirche der Welt und Grablege der salischen Kaiser. Seit 1981 ist er UNESCO-Welterbe.",
  ],
};

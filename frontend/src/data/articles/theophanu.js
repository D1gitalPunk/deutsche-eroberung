import { q } from "@/data/helpers";

/** SEO long-form article: Theophanu (Saison 02 / Folge 2) */
export const ARTICLE_THEOPHANU = {
  id: "theophanu",
  episode: "e02-2",
  parent: null,
  title: "Theophanu – Kaiserin aus Byzanz",
  headline: "Theophanu: Byzanz, Heirat 972 und Regentschaft bis 991",
  summary:
    "972 heiratete Otto II. in Rom die byzantinische Prinzessin Theophanu. Nach dem Tod Ottos II. 983 führte sie bis 991 die Regentschaft für den dreijährigen Otto III. und sicherte ihm den Thron.",
  seo: {
    title: "Theophanu: Kaiserin aus Byzanz & Regentin | Deutsche Eroberung",
    description:
      "Theophanu aus Byzanz heiratet 972 Otto II. in Rom, führt ab 983 die Regentschaft für Otto III. und sichert bis 991 den Thron – ottonische Kaiserin erklärt.",
    image: "/articles/theophanu/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wer war Theophanu?",
    text:
      "Theophanu war eine byzantinische Prinzessin, die 972 in Rom Otto II. heiratete. Nach dessen Tod 983 – Otto III. war erst drei Jahre alt – führte sie bis zu ihrem Tod 991 die Regentschaft und sicherte dem Sohn den Thron. Ihre prachtvolle Heiratsurkunde ist erhalten.",
  },
  takeaways: [
    "Theophanu stammte aus Byzanz und heiratete 972 Otto II.",
    "Die Hochzeit fand in Rom statt; die Heiratsurkunde ist erhalten.",
    "Als Otto II. 983 starb, war Otto III. erst drei Jahre alt.",
    "Theophanu führte bis 991 die Regentschaft.",
    "Sie sicherte dem Kind den Thron in einer gefährlichen Übergangszeit.",
  ],
  glossary: [
    { term: "Byzanz", text: "Oströmisches Reich; Herkunft Theophanus und Partner der ottonischen Heiratspolitik." },
    { term: "Heiratsurkunde", text: "Prachturkunde der Ehe Ottos II. und Theophanus; überliefert u. a. im Niedersächsischen Landesarchiv Wolfenbüttel." },
    { term: "Regentschaft", text: "Herrschaftsführung für einen unmündigen König; Theophanu für Otto III. bis 991." },
    { term: "Otto III.", text: "Sohn Ottos II. und Theophanus; beim Tod des Vaters drei Jahre alt." },
    { term: "Otto II.", text: "Sohn Ottos des Großen; heiratet 972 Theophanu, stirbt 983." },
    { term: "991", text: "Todesjahr Theophanus und Ende ihrer Regentschaft." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/theophanu/hero.jpg",
      alt: "Kaiserin Theophanu aus Byzanz am ottonischen Hof",
      width: 1200,
      height: 675,
      caption: "Byzanz, Rom 972, Regentschaft bis 991 – Brücke für Otto III.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Otto dem Großen](/spiel/epoche/epoche-02/artikel/otto-grosse) folgt eine Generation mit **byzantinischer** Verbindung: **Theophanu** – Kaiserin aus dem Osten, Regentin im Westen.",
    },
    {
      type: "p",
      text: "Dieser Artikel eröffnet Folge 2 der [Saison Heiliges Römisches Reich](/spiel/epoche/epoche-02). Weiter: [Otto III. und Heinrich II.](/spiel/epoche/epoche-02/artikel/otto-iii-heinrich-ii).",
    },
    {
      type: "p",
      text: "Merkspruch: **Byzanz** – Hochzeit **972 Rom** – Krise **983** (Otto III. drei Jahre) – Regentschaft bis **991**.",
    },
    {
      type: "p",
      text: "Ohne Theophanu fehlt die Brücke zur Rom-Politik Ottos III. Sie ist mehr als dynastische Braut – sie hält die Herrschaft.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Theophanu" },
    {
      type: "table",
      caption: "Quiz-Fakten",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Herkunft", "Byzanz"],
        ["Hochzeit", "972 in Rom mit Otto II."],
        ["Dokument", "Prachtvolle Heiratsurkunde (erhalten)"],
        ["Tod Ottos II.", "983"],
        ["Alter Ottos III. 983", "drei Jahre"],
        ["Regentschaft", "bis 991"],
      ],
    },
    {
      type: "p",
      text: "Euw (1991) und die Überlieferung der Heiratsurkunde machen Theophanu zu einer der greifbarsten ottonischen Kaiserinnen.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: Theophanu heiratet **Otto II.**, nicht Otto I.; Regentschaft endet **991**, nicht 1002.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Byzanz · Rom 972 · Kindkönig 983 · Regentschaft bis 991.",
    },
    { type: "h2", id: "hochzeit", text: "972: Hochzeit in Rom" },
    {
      type: "figure",
      src: "/articles/theophanu/hochzeit.jpg",
      alt: "Hochzeit Ottos II. und Theophanus in Rom 972 mit Heiratsurkunde",
      width: 1200,
      height: 675,
      caption: "972 Rom: byzantinische Braut, prachtvolle Heiratsurkunde erhalten.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**972** heiratet **Otto II.** in **Rom** die byzantinische Prinzessin **Theophanu**. Die Verbindung soll Prestige und Diplomatie zwischen Westkaiserreich und Byzanz stärken.",
    },
    {
      type: "p",
      text: "Die **prachtvolle Heiratsurkunde** ist erhalten – ein seltenes Dokument der ottonischen Hofkultur. Quiz: Herkunft = **Byzanz**, Ort der Hochzeit = **Rom**, Jahr = **972**.",
    },
    {
      type: "p",
      text: "Die Urkunde zeigt, wie der Hof Heirat als Herrschaftsmittel inszeniert – nicht nur als Familienfeier.",
    },
    { type: "h2", id: "tod-983", text: "983: Krise um den Kindkönig" },
    {
      type: "figure",
      src: "/articles/theophanu/tod-983.jpg",
      alt: "Theophanu mit dem dreijährigen Otto III. nach dem Tod Ottos II. 983",
      width: 1200,
      height: 675,
      caption: "983: Otto III. erst drei Jahre – gefährliche Übergangszeit.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Als Otto II. **983** stirbt, ist Otto III. erst **drei Jahre** alt. Ein Kind auf dem Thron bedeutet Gefahr: rivalisierende Verwandte, Fürsten, äußere Feinde.",
    },
    {
      type: "p",
      text: "Ohne entschlossene Regentschaft hätte die ottonische Linie brechen können. Hier setzt Theophanus politische Rolle ein.",
    },
    {
      type: "p",
      text: "Quiz: Tod Ottos II. = **983**; Alter des Sohnes = **drei Jahre**.",
    },
    { type: "h2", id: "regentschaft", text: "Regentschaft bis 991" },
    {
      type: "figure",
      src: "/articles/theophanu/regentschaft.jpg",
      alt: "Theophanu als Regentin für Otto III. bis 991",
      width: 1200,
      height: 675,
      caption: "Bis 991: Regentschaft – sie sichert dem Kind den Thron.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Theophanu führt bis zu ihrem Tod **991** die **Regentschaft** und **sichert Otto III. den Thron**. Sie regiert mit Weitblick – als Kaiserinwitwe in einem männlich dominierten Fürstengefüge.",
    },
    {
      type: "callout",
      title: "Regentin, nicht nur Gemahlin",
      text: "Theophanu ist mehr als dynastische Braut: Sie hält die Herrschaft durch, bis der Sohn heranwächst. Bis 991 – Merksjahr der Regentschaft.",
    },
    {
      type: "p",
      text: "Quiz: Regentschaft bis **991**; sie sichert dem Kind den **Thron** – nicht nur eine Flotte oder Bamberg.",
    },
    { type: "h2", id: "erbe", text: "Was bleibt" },
    {
      type: "p",
      text: "Die byzantinische Prägung des Hofes und die gesicherte Thronfolge ermöglichen Otto III. später seine Rom-Politik. Ohne Theophanu fehlt die Brücke.",
    },
    {
      type: "p",
      text: "Drei Punkte: Byzanz – Rom **972** – Regentschaft bis **991**. Dann: Wissen beweisen.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Otto III. träumt von der Erneuerung Roms und reist 1000 nach Gnesen. Heinrich II. gründet Bamberg – und beendet 1024 die Ottonen: [Otto III. und Heinrich II.](/spiel/epoche/epoche-02/artikel/otto-iii-heinrich-ii).",
    },
  ],
  faq: [
    { q: "Woher stammte Theophanu?", a: "Aus Byzanz." },
    { q: "Wo fand die Hochzeit statt?", a: "972 in Rom." },
    { q: "Wie alt war Otto III. 983?", a: "Drei Jahre." },
    { q: "Bis wann regierte Theophanu für ihren Sohn?", a: "Bis zu ihrem Tod 991." },
    { q: "Was ist von der Hochzeit erhalten?", a: "Eine prachtvolle Heiratsurkunde." },
    { q: "Wen heiratete Theophanu?", a: "Otto II." },
    { q: "Was sicherte sie dem Kind?", a: "Den Thron." },
    { q: "Wann starb Otto II.?", a: "983." },
  ],
  sources: [
    "Niedersächsisches Landesarchiv Wolfenbüttel (Heiratsurkunde)",
    "Euw, A. v. (Hg.): Kaiserin Theophanu, 1991",
    "Deutsche Eroberung Lexikon: Saison 02 / Folge 2",
  ],
  questions: [
    q("Woher stammte Theophanu?", ["Aus Byzanz", "Aus England", "Aus Ungarn", "Aus Burgund"], 0, "Sie heiratete 972 Otto II."),
    q("Wo fand die Hochzeit von Otto II. und Theophanu statt?", ["Aachen", "Konstantinopel", "Rom", "Magdeburg"], 2, "Die prachtvolle Heiratsurkunde ist erhalten."),
    q("Wann heirateten Otto II. und Theophanu?", ["962", "972", "983", "991"], 1, "In Rom."),
    q("Wie alt war Otto III. beim Tod seines Vaters 983?", ["Drei Jahre", "Zehn Jahre", "Sechzehn Jahre", "Zwanzig Jahre"], 0, "Seine Mutter übernahm die Regentschaft."),
    q("Bis wann regierte Theophanu für ihren Sohn?", ["985", "991", "1000", "1002"], 1, "Bis zu ihrem Tod 991."),
    q("Was sicherte Theophanu dem Kind?", ["Nur eine Flotte", "Den Thron", "Nur Byzanz", "Nur Bamberg"], 1, "Regentschaft in gefährlicher Zeit."),
    q("Was ist von der Ehe besonders erhalten?", ["Ein Schwert", "Die prachtvolle Heiratsurkunde", "Ein Schiff", "Ein Dom in Speyer"], 1, "Überliefert u. a. in Wolfenbüttel."),
    q("Wen heiratete Theophanu?", ["Otto I.", "Otto II.", "Heinrich II.", "Konrad II."], 1, "Sohn Ottos des Großen."),
  ],
  body: [
    "972 heiratete Otto II. in Rom die byzantinische Prinzessin Theophanu. Ihre prachtvolle Heiratsurkunde ist erhalten.",
    "Als Otto II. 983 starb, war Otto III. erst drei Jahre alt. Theophanu führte bis zu ihrem Tod 991 die Regentschaft und sicherte ihm den Thron.",
  ],
};

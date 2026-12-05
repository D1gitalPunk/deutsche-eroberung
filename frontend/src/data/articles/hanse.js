import { q } from "@/data/helpers";

/** SEO long-form article: Die Hanse (Saison 03 / Folge 3) */
export const ARTICLE_HANSE = {
  id: "hanse",
  episode: "e03-3",
  parent: null,
  title: "Die Hanse",
  headline: "Hanse: Lübeck, Hansetag 1356, Kontore und Kogge",
  summary:
    "Die Hanse war ein Zusammenschluss von Kaufleuten und später fast 200 Städten im Nord- und Ostseeraum. Lübeck galt als „Königin der Hanse“; 1356 trat dort der erste allgemeine Hansetag zusammen. Typisches Schiff war die Kogge.",
  seo: {
    title: "Die Hanse: Lübeck, Kontore & Kogge | Deutsche Eroberung",
    description:
      "Die Hanse: Kaufleute und Städte, Lübeck als Königin der Hanse, erster Hansetag 1356, Kontore in London, Brügge, Bergen und Nowgorod, Schiffstyp Kogge.",
    image: "/articles/hanse/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Hanse?",
    text:
      "Die Hanse war ein Bund von Kaufleuten und später fast 200 Städten im Nord- und Ostseeraum. Lübeck galt als „Königin der Hanse“; 1356 tagte dort der erste allgemeine Hansetag. Wichtige Kontore lagen in London, Brügge, Bergen und Nowgorod; typisches Schiff war die Kogge.",
  },
  takeaways: [
    "Zusammenschluss von Kaufleuten und später fast 200 Städten.",
    "Lübeck galt als „Königin der Hanse“.",
    "1356: erster allgemeiner Hansetag in Lübeck.",
    "Kontore: Stalhof (London), Brügge, Bryggen (Bergen), Peterhof (Nowgorod).",
    "Typisches Schiff: die Kogge.",
  ],
  glossary: [
    { term: "Hansetag", text: "Versammlung der Hanse; der erste allgemeine tagte 1356 in Lübeck." },
    { term: "Kontor", text: "Niederlassung der Hanse im Ausland; z. B. Stalhof, Bryggen, Peterhof." },
    { term: "Kogge", text: "Bauchiges Segelschiff; typisches Handelsschiff der Hanse." },
    { term: "Stalhof", text: "Hansekontor in London; englisch „Steelyard“." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/hanse/hero.jpg",
      alt: "Die Hanse: Handel im Nord- und Ostseeraum, Lübeck und Kogge",
      width: 1200,
      height: 675,
      caption: "Bund – Lübeck – Kontore – Kogge.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Während Kurfürsten Könige wählen ([Goldene Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle)), beherrschen im Norden **Kaufleute** den Handel: die **Hanse**. Sie ist kein Territorialstaat, sondern ein Bund – zuerst von Kaufleuten, später von Städten.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Machtprobe und Piraterie: [Stralsunder Frieden und Störtebeker](/spiel/epoche/epoche-03/artikel/stralsund).",
    },
    {
      type: "p",
      text: "Quellen und Museen: **Europäisches Hansemuseum Lübeck**; Überblick u. a. **Hammel-Kiesow, R.: Die Hanse (2014)**. Das Lexikon liefert die Kernfakten für Folge 3.",
    },
    {
      type: "p",
      text: "Merkspruch: **Lübeck** Königin – **Hansetag 1356** – **Kontore** (London bis Nowgorod) – **Kogge**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Hanse" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Art", "Kaufleute- und Städtebund"],
        ["Raum", "Nord- und Ostsee"],
        ["Umfang", "Später fast 200 Städte"],
        ["„Königin“", "Lübeck"],
        ["Erster Hansetag", "1356 in Lübeck"],
        ["Schiff", "Kogge"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: Hanse ≠ Reichsverfassung; **1356** ist hier der **erste allgemeine Hansetag**, nicht automatisch die Goldene Bulle (gleiches Jahr, anderer Sachverhalt).",
    },
    {
      type: "p",
      text: "Die Hanse hat **keinen einzelnen Kaiser** und **keine Hauptstadt im Sinne eines Königs** – aber Lübeck als führende Stadt mit besonderem Prestige.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Bund, nicht Staat · Lübeck · Hansetag 1356 · Kogge und Kontore.",
    },
    { type: "h2", id: "luebeck", text: "Lübeck und der Hansetag 1356" },
    {
      type: "figure",
      src: "/articles/hanse/luebeck.jpg",
      alt: "Lübeck als Königin der Hanse und Ort des ersten allgemeinen Hansetags 1356",
      width: 1200,
      height: 675,
      caption: "1356: erster allgemeiner Hansetag in Lübeck.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "**Lübeck** gilt als „**Königin der Hanse**“. **1356** tritt dort der **erste allgemeine Hansetag** zusammen – die Versammlung, die gemeinsame Politik und Handel koordiniert.",
    },
    {
      type: "p",
      text: "Hamburg, Bremen, Danzig und viele andere Städte gehören zur Hanse – aber die **Königin**-Metapher gilt **Lübeck**, nicht Hamburg als Hansestadt schlechthin im Quiz-Sinn.",
    },
    {
      type: "p",
      text: "Der Hansetag ist **kein Reichstag** und **kein Kurfürstentag**. Er ist die Städte- und Kaufleuteversammlung der Hanse. Wer „Wahl des Königs in Lübeck“ antwortet, verwechselt Institutionen.",
    },
    {
      type: "p",
      text: "Der **letzte** Hansetag liegt erst **1669** – thematisch im Artikel [Stralsund](/spiel/epoche/epoche-03/artikel/stralsund). Der **erste** allgemeine = **1356** in Lübeck.",
    },
    {
      type: "p",
      text: "Quiz-Kern: Königin = **Lübeck**, erster Hansetag = **1356** in Lübeck – nicht Hamburg, Bremen oder Danzig als „Königin“.",
    },
    {
      type: "callout",
      title: "Jahr 1356",
      text: "1356 = erster allgemeiner Hansetag (Lübeck). Auch Jahr der Goldenen Bulle – zwei Ereignisse, ein Jahr.",
    },
    { type: "h2", id: "kontore", text: "Kontore von London bis Nowgorod" },
    {
      type: "figure",
      src: "/articles/hanse/kontore.jpg",
      alt: "Hansekontore: Stalhof London, Brügge, Bryggen Bergen, Peterhof Nowgorod",
      width: 1200,
      height: 675,
      caption: "Niederlassungen am Rand des Handelsraums.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Wichtige Niederlassungen (**Kontore**): der **Stalhof** in London (englisch „Steelyard“), **Brügge**, **Bryggen** in Bergen und der **Peterhof** in Nowgorod.",
    },
    {
      type: "p",
      text: "Kontore sind **Handelsniederlassungen** mit eigenen Rechten und Lagern – nicht Klöster, nicht Universitäten. Sie verbinden die Städtebund-Hanse mit fernen Märkten.",
    },
    {
      type: "p",
      text: "**Bryggen** liegt in **Bergen** (Norwegen) – nicht in Brügge. Brügge ist ein eigenes Kontor. Bryggen ist heute UNESCO-Welterbe.",
    },
    {
      type: "p",
      text: "Der **Peterhof** liegt in **Nowgorod** im Osten – nicht in Prag, nicht in Aachen. Der **Stalhof** = **London** – typische Paar-Frage im Quiz.",
    },
    {
      type: "p",
      text: "Quiz: Stalhof = London; Bryggen = Bergen; Peterhof = Nowgorod; Brügge = Brügge. Im Test die Paare nicht vertauschen.",
    },
    {
      type: "callout",
      title: "Kontor-Zuordnung",
      text: "Stalhof = London; Bryggen = Bergen; Peterhof = Nowgorod; dazu Brügge. Im Quiz die Paare nicht vertauschen.",
    },
    { type: "h2", id: "kogge", text: "Die Kogge" },
    {
      type: "figure",
      src: "/articles/hanse/kogge.jpg",
      alt: "Hansekogge: bauchiges Segelschiff für Nord- und Ostseehandel",
      width: 1200,
      height: 675,
      caption: "Typisches Handelsschiff der Hanse.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Typisches Schiff der Hanse ist die **Kogge** – ein bauchiges Segelschiff für den Frachtverkehr auf Nord- und Ostsee. Keine Galeere, keine Karavelle, kein Drachenboot als Standardtyp der Hanse.",
    },
    {
      type: "p",
      text: "Archäologische Funde (z. B. Wracks) und Darstellungen zeigen die Kogge als **Handels**- und nicht als reines Kriegsschiff. Krieg gegen Dänemark braucht andere Flotten – Handel lebt von der Kogge.",
    },
    {
      type: "p",
      text: "Wer im Multiple-Choice „Galeere der Hanse“ wählt, denkt oft an das Mittelmeer oder antike Seefahrt – für diese Saison ist **Kogge** die richtige Antwort.",
    },
    {
      type: "p",
      text: "Quiz: Schiffstyp Hanse = **Kogge** – Merkwort für alle acht Fragen der Folge, wenn es um Transport geht.",
    },
    {
      type: "callout",
      title: "Schiffe merken",
      text: "Hanse-Alltag = Kogge. Galeere/Karavelle = andere Welten – nicht Standard der hansischen Fracht.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Hanserezesse, Kontorakten und Archäologie (Schiffswracks, Hafenbauten) ergänzen die Darstellung. Museale Vermittlung: Europäisches Hansemuseum Lübeck.",
    },
    {
      type: "p",
      text: "Vertiefend **Hammel-Kiesow, R.: Die Hanse (2014)**. Für Spiel und Schule: Lübeck, 1356, Kontore, Kogge, ~200 Städte – ohne jeden Handelsstreit einzeln zu memorieren.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Höhepunkt und Bedrohung: [Stralsunder Frieden 1370 und Störtebeker](/spiel/epoche/epoche-03/artikel/stralsund). Der letzte Hansetag folgt erst 1669.",
    },
    {
      type: "p",
      text: "Drei Punkte: **Lübeck**; **Hansetag 1356**; **Kontore** und **Kogge**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welche Stadt galt als „Königin der Hanse“?", a: "Lübeck." },
    { q: "Wann fand der erste allgemeine Hansetag statt?", a: "1356 in Lübeck." },
    { q: "Wie hieß das typische Schiff der Hanse?", a: "Die Kogge." },
    { q: "Wie hieß das Hansekontor in London?", a: "Stalhof (Steelyard)." },
    { q: "In welcher Stadt lag Bryggen?", a: "In Bergen." },
  ],
  sources: [
    "Europäisches Hansemuseum Lübeck",
    "Hammel-Kiesow, R.: Die Hanse, 2014",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 3",
  ],
  questions: [
    q("Welche Stadt galt als „Königin der Hanse“?", ["Hamburg", "Lübeck", "Bremen", "Danzig"], 1, "Hier tagte der Hansetag."),
    q("Wann fand der erste allgemeine Hansetag statt?", ["1159", "1356", "1370", "1669"], 1, "In Lübeck."),
    q("Wie hieß das typische Schiff der Hanse?", ["Galeere", "Kogge", "Karavelle", "Drachenboot"], 1, "Ein bauchiges Segelschiff."),
    q("Wie hieß das Hansekontor in London?", ["Stalhof", "Peterhof", "Bryggen", "Fondaco"], 0, "Englisch „Steelyard“."),
    q("In welcher Stadt lag das Kontor Bryggen?", ["Brügge", "Bergen", "Riga", "Stockholm"], 1, "Heute UNESCO-Welterbe in Norwegen."),
    q("Wo lag der Peterhof?", ["London", "Nowgorod", "Aachen", "Prag"], 1, "Kontor im Osten."),
    q("Wie viele Städte umfasste die Hanse später etwa?", ["Etwa 20", "Fast 200", "Etwa 2000", "Nur Lübeck"], 1, "Nord- und Ostseeraum."),
    q("Was war die Hanse vor allem?", ["Ein Territorialstaat", "Ein Bund von Kaufleuten und Städten", "Ein Bistum", "Ein Ritterorden"], 1, "Zusammenschluss, kein Flächenreich."),
  ],
  body: [
    "Die Hanse war ein Zusammenschluss von Kaufleuten und später fast 200 Städten im Nord- und Ostseeraum. Lübeck galt als „Königin der Hanse“; 1356 trat dort der erste allgemeine Hansetag zusammen.",
    "Wichtige Niederlassungen (Kontore) waren der Stalhof in London, Brügge, Bryggen in Bergen und der Peterhof in Nowgorod. Typisches Schiff war die Kogge.",
  ],
};
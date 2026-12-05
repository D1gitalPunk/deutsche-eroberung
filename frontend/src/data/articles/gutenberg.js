import { q } from "@/data/helpers";

/** SEO long-form article: Gutenberg und der Buchdruck (Saison 03 / Folge 6) */
export const ARTICLE_GUTENBERG = {
  id: "gutenberg",
  episode: "e03-6",
  parent: null,
  title: "Gutenberg und der Buchdruck",
  headline: "Gutenberg: bewegliche Metalllettern, B42 und Medienrevolution",
  summary:
    "Johannes Gutenberg entwickelte in Mainz den Druck mit beweglichen Metalllettern. Um 1454 war seine 42-zeilige Bibel in etwa 180 Exemplaren fertig. Um 1500 gab es Druckereien in rund 250 europäischen Städten – eine Voraussetzung für die schnelle Ausbreitung der Reformation.",
  seo: {
    title: "Gutenberg: Buchdruck & Bibel B42 | Deutsche Eroberung",
    description:
      "Johannes Gutenberg in Mainz: Druck mit beweglichen Metalllettern, 42-zeilige Bibel um 1454 in etwa 180 Exemplaren, Ausbreitung bis um 1500 in rund 250 Städten.",
    image: "/articles/gutenberg/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was erfand Gutenberg?",
    text:
      "In Mainz entwickelte Johannes Gutenberg den Druck mit beweglichen Metalllettern samt Gießtechnik. Um 1454 war die 42-zeilige Bibel fertig (etwa 180 Exemplare). Der Buchdruck verbreitete sich rasch und wurde eine Voraussetzung für die schnelle Ausbreitung der Reformation.",
  },
  takeaways: [
    "Wirkungsort: Mainz (zeitweise auch Straßburg).",
    "Kern: Druck mit beweglichen Metalllettern.",
    "42-zeilige Bibel (B42) um 1454, etwa 180 Exemplare.",
    "Um 1500: Druckereien in rund 250 europäischen Städten.",
    "Voraussetzung für die schnelle Ausbreitung der Reformation.",
  ],
  glossary: [
    { term: "Bewegliche Metalllettern", text: "Wiederverwendbare Drucktypen aus Metall; Kern von Gutenbergs Verfahren." },
    { term: "B42", text: "42-zeilige Gutenberg-Bibel; um 1454 fertig." },
    { term: "Mainz", text: "Stadt, in der Gutenberg den Buchdruck entwickelte." },
    { term: "Gutenberg-Museum", text: "Museum in Mainz zur Geschichte des Buchdrucks." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/gutenberg/hero.jpg",
      alt: "Johannes Gutenberg: Buchdruck mit beweglichen Metalllettern, B42 und Medienrevolution",
      width: 1200,
      height: 675,
      caption: "Mainz – Lettern – Bibel B42.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Am Ende der Saison steht eine Medienrevolution: **Johannes Gutenberg** und der **Buchdruck**. Wissen, das [Universitäten](/spiel/epoche/epoche-03/artikel/universitaeten) und Konzilien in Handschriften hielten, wird vervielfältigbar.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Politik derselben Schwelle: [Maximilian I.](/spiel/epoche/epoche-03/artikel/maximilian). Kirche zuvor: [Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Füssel, S.: Gutenberg und seine Wirkung (1999)** und das **Gutenberg-Museum Mainz**. Erhaltene Bibel-Exemplare und Druckforschung stützen Auflage und Zeilenzahl.",
    },
    {
      type: "p",
      text: "Merkspruch: **Mainz** – **bewegliche Metalllettern** – **B42 um 1454** (etwa **180** Exemplare) – **rund 250** Städte um **1500**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Gutenberg" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Person", "Johannes Gutenberg"],
        ["Ort", "Mainz"],
        ["Verfahren", "Druck mit beweglichen Metalllettern"],
        ["Bibel", "42 Zeilen (B42), um 1454"],
        ["Auflage", "Etwa 180 Exemplare"],
        ["Um 1500", "Druckereien in rund 250 Städten"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Mainz** ≠ „nur Straßburg“; **42 Zeilen** ≠ 24 oder 36; **etwa 180** Exemplare ≠ 20 oder 20.000; Gutenberg erfindet **nicht** Papier oder Holzschnitt „im Kern“.",
    },
    {
      type: "p",
      text: "Buchdruck als **Voraussetzung der Reformation** – nicht Ursache der [Pest](/spiel/epoche/epoche-03/artikel/pest) und nicht Inhalt der [Goldenen Bulle](/spiel/epoche/epoche-03/artikel/goldene-bulle).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Mainz · Metalllettern · B42 / 1454 / 180 · 250 Städte um 1500.",
    },
    { type: "h2", id: "lettern", text: "Bewegliche Metalllettern" },
    {
      type: "figure",
      src: "/articles/gutenberg/lettern.jpg",
      alt: "Gutenberg-Verfahren: Druck mit beweglichen Metalllettern und Gießtechnik in Mainz",
      width: 1200,
      height: 675,
      caption: "Lettern und Gießtechnik – Kern der Erfindung.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Gutenberg entwickelt in **Mainz** den Druck mit **beweglichen Metalllettern** – dazu eine **Gießtechnik** für die Lettern. Er arbeitet zeitweise auch in **Straßburg**, doch der Merksatz fürs Quiz bleibt **Mainz**.",
    },
    {
      type: "p",
      text: "Erfindet er Papier, Holzschnitt oder Tinte „im Kern“? **Nein** – der Kern ist das **Letternverfahren**. „Das Papier“ oder „Den Holzschnitt“ sind typische Fallen.",
    },
    {
      type: "p",
      text: "Bewegliche Lettern bedeuten: Ein Satz kann gesetzt, gedruckt und die Typen wieder für neue Texte verwendet werden – ein qualitativer Sprung gegenüber reiner Handschrift.",
    },
    {
      type: "p",
      text: "Quiz: „In welcher Stadt wirkte Gutenberg?“ → **Mainz** (mit Hinweis: zeitweise auch Straßburg). „Straßburg allein“ ist die falsche Alleinantwort.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "Metalllettern = Gutenberg-Kern – nicht chinesischer Holzdruck als Lexikon-Antwort, nicht Buchmalerei allein.",
    },
    {
      type: "p",
      text: "Das **Gutenberg-Museum Mainz** ist die zentrale Anlaufstelle für Forschung und Öffentlichkeit – im Stub neben Füssel (1999) als Quellenhinweis.",
    },
    { type: "h2", id: "bibel", text: "Die 42-zeilige Bibel" },
    {
      type: "figure",
      src: "/articles/gutenberg/bibel.jpg",
      alt: "Gutenberg-Bibel B42: 42 Zeilen pro Seite, fertig um 1454 in etwa 180 Exemplaren",
      width: 1200,
      height: 675,
      caption: "B42 – um 1454 – Papier und Pergament.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Um **1454** ist seine **42-zeilige Bibel** fertig – daher **„B42“**. Gedruckt wird in etwa **180 Exemplaren**, auf **Papier und Pergament**.",
    },
    {
      type: "p",
      text: "Wann war die Bibel etwa fertig? → **Um 1454** – nicht 1356 (Goldene Bulle), nicht 1517 (Luther), nicht 1273 (Rudolf).",
    },
    {
      type: "p",
      text: "In wie vielen Exemplaren wurde sie etwa gedruckt? → **Etwa 180** – nicht etwa 20 oder 20.000. Die Größenordnung ist Prüfungsstoff.",
    },
    {
      type: "callout",
      title: "Zeilen zählen",
      text: "Nicht 24, nicht 36, nicht 50: Eine Seite der Gutenberg-Bibel hat **42 Zeilen** – Kurzname **B42**.",
    },
    {
      type: "p",
      text: "Wie nennt man die Gutenberg-Bibel kurz? → **B42** – nicht B24 oder GB1 als Stub-Antwort.",
    },
    {
      type: "p",
      text: "Die Bibel als Hauptwerk zeigt, wofür das neue Verfahren zuerst in großem Maßstab genutzt wird: lange, teure Handschriften werden ersetzbar durch Vervielfältigung.",
    },
    { type: "h2", id: "verbreitung", text: "Verbreitung und Reformation" },
    {
      type: "figure",
      src: "/articles/gutenberg/verbreitung.jpg",
      alt: "Ausbreitung des Buchdrucks bis um 1500: Druckereien in rund 250 europäischen Städten",
      width: 1200,
      height: 675,
      caption: "Mediennetz bis um 1500.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Buchdruck verbreitet sich rasch: Um **1500** gibt es Druckereien in rund **250** europäischen Städten. Er ist eine **Voraussetzung** für die schnelle Ausbreitung der **Reformation**.",
    },
    {
      type: "p",
      text: "Ohne schnelle Vervielfältigung keine Flugschriften in diesem Tempo – der Stub nennt die Verbindung klar. Quiz: „Wofür war der Buchdruck eine Voraussetzung?“ → **Für die schnelle Ausbreitung der Reformation**.",
    },
    {
      type: "p",
      text: "In wie vielen Städten gab es um 1500 Druckereien? → **Rund 250** – nicht etwa 25 oder 2500, nicht „nur in Mainz“.",
    },
    {
      type: "p",
      text: "„Für die Hanse allein“ oder „Für die Pest“ sind bewusste Distraktoren – der Buchdruck gehört zur Mediengeschichte der Frühen Neuzeit.",
    },
    {
      type: "callout",
      title: "Stub-Kern Verbreitung",
      text: "250 Städte um 1500 + Reformation als Voraussetzung – beides oft in einer Quest-Kette.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Vertiefend u. a. **Füssel, S.: Gutenberg und seine Wirkung (1999)** und das **Gutenberg-Museum Mainz**. Erhaltene Bibel-Exemplare und Druckforschung stützen Auflage und Zeilenzahl.",
    },
    {
      type: "p",
      text: "Für Spiel und Schule zählen die stabilen Kernfakten: **Mainz**, **Metalllettern**, **B42 / 1454 / 180**, **250 Städte um 1500** – ohne jede Druckerfamilie Europas auswendig zu lernen.",
    },
    {
      type: "p",
      text: "Quiz-Falle Erfindung: **Metalllettern** im Kern – Papier und Tinte waren Voraussetzungen, aber nicht die Lexikon-Kernantwort auf „Was erfand Gutenberg?“",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Parallel zur Medienrevolution reformiert [Maximilian I.](/spiel/epoche/epoche-03/artikel/maximilian) das Reich: Ewiger Landfriede und Reichskammergericht 1495.",
    },
    {
      type: "p",
      text: "Drei Punkte: **Mainz** und **Lettern**; **B42 um 1454**; **Verbreitung bis 1500**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "In welcher Stadt wirkte Gutenberg?", a: "In Mainz; zeitweise auch in Straßburg." },
    { q: "Was erfand Gutenberg im Kern?", a: "Den Druck mit beweglichen Metalllettern." },
    { q: "Wie viele Zeilen hat eine Seite der Gutenberg-Bibel?", a: "42 – deshalb „B42“." },
    { q: "In wie vielen Exemplaren wurde sie etwa gedruckt?", a: "Etwa 180." },
  ],
  sources: [
    "Gutenberg-Museum Mainz",
    "Füssel, S.: Gutenberg und seine Wirkung, 1999",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 6",
  ],
  questions: [
    q("In welcher Stadt wirkte Gutenberg?", ["Straßburg allein", "Mainz", "Nürnberg", "Köln"], 1, "Er arbeitete zeitweise auch in Straßburg."),
    q("Was erfand Gutenberg im Kern?", ["Das Papier", "Den Druck mit beweglichen Metalllettern", "Den Holzschnitt", "Die Tinte"], 1, "Dazu eine Gießtechnik für die Lettern."),
    q("Wie viele Zeilen hat eine Seite der Gutenberg-Bibel?", ["24", "36", "42", "50"], 2, "Deshalb „B42“."),
    q("In wie vielen Exemplaren wurde sie etwa gedruckt?", ["Etwa 20", "Etwa 180", "Etwa 2000", "Etwa 20.000"], 1, "Auf Papier und Pergament."),
    q("Wann war die Gutenberg-Bibel etwa fertig?", ["Um 1356", "Um 1454", "Um 1517", "Um 1273"], 1, "Mitte des 15. Jahrhunderts."),
    q("In wie vielen Städten gab es um 1500 Druckereien?", ["Etwa 25", "Rund 250", "Etwa 2500", "Nur in Mainz"], 1, "Schnelle Ausbreitung."),
    q("Wofür war der Buchdruck eine Voraussetzung?", ["Für die Hanse allein", "Für die schnelle Ausbreitung der Reformation", "Für die Pest", "Für die Goldene Bulle"], 1, "Medienrevolution."),
    q("Wie nennt man die Gutenberg-Bibel kurz?", ["B42", "B24", "GB1", "Vulgata-App"], 0, "42 Zeilen pro Seite."),
  ],
  body: [
    "Johannes Gutenberg entwickelte in Mainz den Druck mit beweglichen Metalllettern. Um 1454 war seine 42-zeilige Bibel fertig, gedruckt in etwa 180 Exemplaren.",
    "Der Buchdruck verbreitete sich rasch: Um 1500 gab es Druckereien in rund 250 europäischen Städten. Er war eine Voraussetzung für die schnelle Ausbreitung der Reformation.",
  ],
};
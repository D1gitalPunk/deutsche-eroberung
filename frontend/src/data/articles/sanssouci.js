import { q } from "@/data/helpers";

/** SEO long-form article: Sanssouci (Saison 05 / Folge 4 Vertiefung) */
export const ARTICLE_SANSSOUCI = {
  id: "sanssouci",
  episode: "e05-4",
  parent: "friedrich-ii-schlesien",
  title: "Sanssouci",
  headline: "Potsdam: Schloss Sanssouci – Sommerresidenz Friedrichs II.",
  summary:
    "Schloss Sanssouci in Potsdam ließ Friedrich II. ab 1745 als Sommersitz erbauen. Der Name bedeutet „ohne Sorge“; Park, Weinbergterrassen und Rokokokultur gehören zum Bild des aufgeklärten Königs.",
  seo: {
    title: "Schloss Sanssouci Potsdam: Friedrich II. | Deutsche Eroberung",
    description:
      "Sanssouci in Potsdam: Bau ab 1745, Name „ohne Sorge“, Weinbergterrassen und Hofkultur Friedrichs II. erklärt.",
    image: "/articles/sanssouci/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was ist Sanssouci?",
    text:
      "Sanssouci ist die Sommerresidenz Friedrichs II. in Potsdam. Der Bau begann 1745; der französische Name bedeutet „ohne Sorge“. Schloss und Park stehen für die höfische und kulturelle Seite des aufgeklärten Absolutismus.",
  },
  takeaways: [
    "Sanssouci liegt in Potsdam; Bau ab 1745.",
    "Name aus dem Französischen: „ohne Sorge“.",
    "Sommerresidenz Friedrichs II., nicht Festung.",
    "Weinbergterrassen und Park prägen die Anlage.",
    "Symbol der Kulturpolitik des aufgeklärten Königs.",
  ],
  glossary: [
    { term: "Sanssouci", text: "Französisch „ohne Sorge“; Schloss Friedrichs II. in Potsdam." },
    { term: "Potsdam", text: "Residenzstadt nahe Berlin; Standort von Sanssouci." },
    { term: "Rokoko", text: "Kunststil des 18. Jahrhunderts; prägt Teile der Ausstattung." },
    { term: "Weinbergterrassen", text: "Stufenanlage vor dem Schloss; Teil der Gartenarchitektur." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/sanssouci/hero.jpg",
      alt: "Schloss Sanssouci in Potsdam: Sommerresidenz Friedrichs II.",
      width: 1200,
      height: 675,
      caption: "Potsdam – ohne Sorge, mit Macht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Neben Krieg und Verwaltung stand bei **Friedrich II.** die Selbstinszenierung als kultivierter Herrscher. **Sanssouci** in **Potsdam** wurde ihr bauliches Zeichen – nicht Festung, sondern Rückzug.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien), Folge 4 der [Saison Absolutismus & Aufstieg Preußens](/spiel/epoche/epoche-05).",
    },
    {
      type: "p",
      text: "Quellen u. a. **Stiftung Preußische Schlösser und Gärten**, **Kunisch, J.: Friedrich der Große (2004)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Potsdam** – **Bau ab 1745** – **„ohne Sorge“** – **Weinbergterrassen** – **Sommerresidenz**, nicht Versailles im Maßstab.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Sanssouci** (Potsdam, Friedrich II.) ≠ **Schloss Charlottenburg** (Berlin) ≠ **Versailles** (Frankreich) ≠ **Neuschwanstein** (19. Jahrhundert).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Sanssouci" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ort", "Potsdam"],
        ["Baubeginn", "1745"],
        ["Bauherr", "Friedrich II."],
        ["Name", "Französisch „ohne Sorge“"],
        ["Funktion", "Sommerresidenz"],
        ["Merkmale", "Weinbergterrassen, Park, Rokoko"],
      ],
    },
    {
      type: "p",
      text: "Heute ist die Anlage Teil des UNESCO-Welterbes **„Schlösser und Parks von Potsdam und Berlin“** – ein Hinweis auf die europäische Bedeutung der Gartenlandschaft.",
    },
    {
      type: "p",
      text: "Quiz: Wo liegt Sanssouci? → **Potsdam** – nicht Königsberg, nicht Breslau, nicht Wien.",
    },
    {
      type: "p",
      text: "Quiz: Wer ließ Sanssouci erbauen? → **Friedrich II.** – nicht Friedrich Wilhelm I. (Soldatenkönig), nicht Maria Theresia.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: Potsdam · 1745 · „ohne Sorge“ · Sommerresidenz mit Weinbergterrassen.",
    },
    {
      type: "p",
      text: "Sanssouci ergänzt das Militärbild Friedrichs aus den [Schlesischen Kriegen](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien): derselbe König, der 1740 Schlesien eroberte, plant ab 1745 seinen persönlichen Rückzugsort.",
    },
    { type: "h2", id: "bau", text: "Bau ab 1745" },
    {
      type: "figure",
      src: "/articles/sanssouci/bau.jpg",
      alt: "Bau von Schloss Sanssouci ab 1745 unter Friedrich II. in Potsdam",
      width: 1200,
      height: 675,
      caption: "1745 – Sommersitz statt Barockriese.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Der Bau von Schloss Sanssouci begann **1745** – in der Zeit des **Zweiten Schlesischen Kriegs**. Architekt war u. a. **Georg Wenzeslaus von Knobelsdorff**; Friedrich griff selbst stark in Planung und Details ein.",
    },
    {
      type: "p",
      text: "Es war als **privater Sommersitz** gedacht, kleiner und intimer als große Barockresidenzen wie **Versailles**. Das eine Geschoß und die flache Dachlandschaft werden oft als bewusster Gegenentwurf gelesen.",
    },
    {
      type: "p",
      text: "Quiz: „Wann Baubeginn?“ → **1745** – nicht 1648, nicht 1701 (Krönung), nicht 1763 (Hubertusburg).",
    },
    {
      type: "p",
      text: "Der **Hörsaal der Philosophischen Sitzungen** und spätere Erweiterungen (Neues Palais, Chinesisches Haus im Park) zeigen: Sanssouci war Kern einer wachsenden **Potsdamer Residenzlandschaft**, nicht ein einzelnes Gebäude.",
    },
    {
      type: "p",
      text: "Friedrich wohnte oft im Schloss; die Berliner Stadtschloss blieb politisches Zentrum – Potsdam war Arbeits- und Musenort zugleich.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Sommerresidenz** Sanssouci ≠ **Festung** – Quizoptionen mischen oft „Festung“ und „Sommerresidenz“.",
    },
    { type: "h2", id: "name", text: "„Ohne Sorge“" },
    {
      type: "figure",
      src: "/articles/sanssouci/name.jpg",
      alt: "Name Sanssouci: französisch ohne Sorge am Hof Friedrichs II.",
      width: 1200,
      height: 675,
      caption: "Sanssouci – Namensprogramm.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Name **Sanssouci** kommt aus dem Französischen und bedeutet **„ohne Sorge“**. Er signalisierte Rückzug, Musen und Gespräche – bei bleibender königlicher Macht.",
    },
    {
      type: "p",
      text: "**Französisch** war die Sprache des gebildeten Hofes; Friedrich korrespondierte und dichtete oft auf Französisch. Der Name passt zur Selbstdarstellung als Philosoph auf dem Thron.",
    },
    {
      type: "p",
      text: "Quiz: „Was bedeutet Sanssouci?“ → **Ohne Sorge** – nicht „Große Festung“, nicht „König von Preußen“, nicht „stehendes Heer“.",
    },
    {
      type: "p",
      text: "Die Formel „ohne Sorge“ ist idealisiert: Friedrich führte gleichzeitig Kriege und strenge Verwaltung – Sanssouci ist **Inszenierung**, nicht Alltagsrealität des preußischen Staates.",
    },
    {
      type: "p",
      text: "Quiz: „Welche Sprache am Hof?“ → **Französisch** (neben Deutsch) – Bildungssprache des 18. Jahrhunderts, nicht „nur Latein“ oder „nur Russisch“.",
    },
    {
      type: "callout",
      title: "Zum Parent-Artikel",
      text: "Sanssouci gehört zum Thema [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien) – Kulturpolitik und Kriegspolitik desselben Herrschers.",
    },
    { type: "h2", id: "kultur", text: "Park, Musik, Aufklärung" },
    {
      type: "figure",
      src: "/articles/sanssouci/kultur.jpg",
      alt: "Park, Weinbergterrassen und Hofkultur in Sanssouci",
      width: 1200,
      height: 675,
      caption: "Garten, Musik, Aufklärung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Weinbergterrassen**, Garten und Musik gehörten zum Alltag in Sanssouci. Philosophen und Künstler wurden empfangen – bekannt ist der Aufenthalt **Voltaires**, der später im Streit endete.",
    },
    {
      type: "p",
      text: "Sanssouci zeigt die kulturelle Seite des **aufgeklärten Absolutismus**, ohne die Kriege um Schlesien zu ersetzen. Der König inszenierte Toleranz und Gespräch – Zensur und Untertanenpflicht blieben.",
    },
    {
      type: "p",
      text: "Quiz: „Was prägt die Anlage vor dem Schloss?“ → **Weinbergterrassen und Park** – nicht Fabriken, nicht Dom allein, kein Flughafen.",
    },
    {
      type: "p",
      text: "Der **Rokoko**-Stil in Ausstattung und Möbeln unterstreicht Leichtigkeit und Eleganz – passend zum Namen und zur kleinen Schlossform.",
    },
    {
      type: "p",
      text: "Flötenkonzerte und private Lesungen waren Teil des Hoflebens; Friedrich komponierte selbst. Das unterscheidet sein Bild vom Vater **Friedrich Wilhelm I.**, dem Soldatenkönig.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Sanssouci = **Kultur** + **Aufklärung** + **Französisch** – merken für Zuordnungsfragen zum aufgeklärten Absolutismus.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Der nächste Härtetest folgt im [Siebenjährigen Krieg](/spiel/epoche/epoche-05/artikel/siebenjaehriger-krieg): Preußen kämpft um den Großmachtstatus – Schlesien bleibt der Kern des Konflikts.",
    },
    {
      type: "p",
      text: "Zurück zum Parent: [Friedrich II. und Schlesien](/spiel/epoche/epoche-05/artikel/friedrich-ii-schlesien) für Kriegsdaten, **Dresden 1745** und Maria Theresia.",
    },
    {
      type: "p",
      text: "Drei Punkte: **Potsdam 1745** – **ohne Sorge** – **Park und Hofkultur**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wo liegt Sanssouci?", a: "In Potsdam." },
    { q: "Wann begann der Bau?", a: "1745." },
    { q: "Was bedeutet der Name?", a: "Französisch „ohne Sorge“." },
    { q: "Wozu diente das Schloss?", a: "Als Sommerresidenz Friedrichs II." },
  ],
  sources: [
    "Stiftung Preußische Schlösser und Gärten Berlin-Brandenburg: Sanssouci",
    "Kunisch, J.: Friedrich der Große, 2004",
    "Deutsche Eroberung Lexikon: Saison 05 / Sanssouci",
  ],
  questions: [
    q("Wo liegt Schloss Sanssouci?", ["Königsberg", "Potsdam", "Breslau", "Wien"], 1, "Residenzstadt nahe Berlin."),
    q("Wann begann der Bau von Sanssouci?", ["1648", "1701", "1745", "1763"], 2, "Unter Friedrich II."),
    q("Was bedeutet „Sanssouci“?", ["Große Festung", "Ohne Sorge", "König von Preußen", "Stehendes Heer"], 1, "Aus dem Französischen."),
    q("Wozu diente Sanssouci vor allem?", ["Als Festung", "Als Sommerresidenz", "Als Universität", "Als Hansekontor"], 1, "Privater Sommersitz."),
    q("Wer ließ Sanssouci erbauen?", ["Friedrich Wilhelm I.", "Friedrich II.", "Maria Theresia", "Kant"], 1, "Nach den ersten Schlesischen Kriegen."),
    q("Was prägt die Anlage vor dem Schloss?", ["Nur ein Flughafen", "Weinbergterrassen und Park", "Nur Fabriken", "Nur ein Dom"], 1, "Gartenarchitektur."),
    q("Welche Sprache prägte den Hof Friedrichs II. stark?", ["Nur Latein", "Französisch", "Nur Russisch", "Nur Altnordisch"], 1, "Bildungssprache des 18. Jahrhunderts."),
    q("Zu welchem Parent-Thema gehört Sanssouci?", ["Westfälischer Friede", "Friedrich II. und Schlesien", "Kant allein", "Luther"], 1, "Vertiefung von Folge 4."),
  ],
  body: [
    "Schloss Sanssouci in Potsdam ließ Friedrich II. ab 1745 als Sommerresidenz erbauen.",
    "Der Name bedeutet „ohne Sorge“; Park und Weinbergterrassen gehören zum Bild des aufgeklärten Königs.",
  ],
};
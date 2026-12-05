import { q } from "@/data/helpers";

/** SEO long-form article: Leipzig 1813 (Saison 06 / Folge 2 Vertiefung) */
export const ARTICLE_LEIPZIG_1813 = {
  id: "leipzig-1813",
  episode: "e06-2",
  parent: "befreiungskriege",
  title: "Leipzig 1813",
  headline: "Völkerschlacht bei Leipzig: 16.–19. Oktober 1813",
  summary:
    "Die Völkerschlacht bei Leipzig vom 16. bis 19. Oktober 1813 war eine der größten Schlachten der napoleonischen Kriege. Die Verbündeten besiegten Napoleon; der Rheinbund brach zusammen.",
  seo: {
    title: "Völkerschlacht Leipzig 1813 | Deutsche Eroberung",
    description:
      "Leipzig 16.–19. Oktober 1813: Völkerschlacht, Koalition gegen Napoleon, Folgen für Rheinbund und Befreiungskriege – Kernfakten.",
    image: "/articles/leipzig-1813/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Völkerschlacht bei Leipzig?",
    text:
      "Vom 16. bis 19. Oktober 1813 schlug die Koalition aus Preußen, Österreich, Russland und Schweden Napoleon bei Leipzig. Die Niederlage zwang ihn zum Rückzug; viele Rheinbundstaaten wechselten die Seiten.",
  },
  takeaways: [
    "Völkerschlacht: 16.–19. Oktober 1813 bei Leipzig.",
    "Verbündete: u. a. Preußen, Österreich, Russland, Schweden.",
    "Napoleon unterlag und zog sich zurück.",
    "Der Rheinbund brach danach zusammen.",
    "Wendepunkt der Befreiungskriege in Deutschland.",
  ],
  glossary: [
    { term: "Völkerschlacht", text: "Bezeichnung für die Schlacht bei Leipzig 1813 wegen der vielen beteiligten Völker." },
    { term: "Koalition", text: "Bündnis mehrerer Mächte gegen Napoleon." },
    { term: "Rheinbund", text: "Napoleonischer Staatenbund; zerfiel nach Leipzig." },
    { term: "Leipzig", text: "Ort der Schlacht in Sachsen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/leipzig-1813/hero.jpg",
      alt: "Völkerschlacht bei Leipzig 1813: Koalition gegen Napoleon in Sachsen",
      width: 1200,
      height: 675,
      caption: "16.–19. Oktober 1813 – auf deutschem Boden.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Im Oktober **1813** trifft bei **Leipzig** eine riesige **Koalitionsarmee** auf **Napoleon**. Mehrere Tage lang entscheidet sich der Krieg in **Deutschland** – mit Folgen für den Rheinbund und die gesamte napoleonische Ordnung.",
    },
    {
      type: "p",
      text: "Vertiefung zu den [Befreiungskriegen](/spiel/epoche/epoche-06/artikel/befreiungskriege). Vorgeschichte: [Ende des Alten Reichs](/spiel/epoche/epoche-06/artikel/ende-altes-reich) und **Rheinbund 1806**.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Planert, U.: Der Mythos vom Befreiungskrieg (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **16.–19. Oktober 1813** – **Leipzig (Sachsen)** – **Völkerschlacht** – **Koalition** siegt – **Rheinbund** zerfällt.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Leipzig 1813** ≠ **Waterloo 1815** ≠ **Jena/Auerstedt 1806** ≠ **Königgrätz 1866**. **Völkerschlacht** bezeichnet hier **Leipzig**, nicht jede große Schlacht.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Leipzig 1813" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "16.–19. Oktober 1813"],
        ["Ort", "Leipzig (Sachsen)"],
        ["Bezeichnung", "Völkerschlacht"],
        ["Sieger", "Koalition gegen Napoleon"],
        ["Beteiligte u. a.", "Preußen, Österreich, Russland, Schweden"],
        ["Folge", "Rückzug Napoleons, Zerfall des Rheinbunds"],
      ],
    },
    {
      type: "figure",
      src: "/articles/leipzig-1813/steckbrief.jpg",
      alt: "Steckbrief Völkerschlacht Leipzig: Daten und Beteiligte",
      width: 1200,
      height: 675,
      caption: "Kernfakten der Völkerschlacht – fürs Quiz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Name **Völkerschlacht** betont die **internationale Zusammensetzung** der Armeen: Russen, Österreicher, Preußen, Schweden und weitere – nicht „nur Sachsen“ oder „nur Deutsche“ allein gegen Napoleon.",
    },
    {
      type: "p",
      text: "Quiz: Wann fand die Völkerschlacht bei Leipzig statt? → **16.–19. Oktober 1813** – nicht 1806, nicht 18. Juni 1815, nicht März 1848.",
    },
    {
      type: "p",
      text: "Quiz: Wo lag das Schlachtfeld? → **Bei Leipzig** in Sachsen – nicht bei Waterloo, Königgrätz oder Sedan.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **16.–19. Okt. 1813** · **Leipzig** · **Koalition** gegen **Napoleon** · **Rheinbund** bricht zusammen.",
    },
    {
      type: "p",
      text: "Leipzig lag im Zentrum der **sächsischen Bahnen** – strategisch ein Knotenpunkt. Napoleon kämpfte mit verbündeten Truppen (u. a. Sachsen), während der Koalition immer mehr Kräfte zusammenströmten.",
    },
    {
      type: "p",
      text: "Parent-Thema im Spiel: **Befreiungskriege** (Folge 2). Leipzig ist keine eigene „Saison“, sondern die **Schlüsselschlacht** innerhalb von 1813–1815.",
    },
    { type: "h2", id: "verlauf", text: "Verlauf der Schlacht" },
    {
      type: "figure",
      src: "/articles/leipzig-1813/verlauf.jpg",
      alt: "Verlauf der Völkerschlacht bei Leipzig 16.–19. Oktober 1813",
      width: 1200,
      height: 675,
      caption: "Vier Tage Kämpfe – Rückzug am 19. Oktober.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Mehrere Tage tobten Kämpfe **um und bei Leipzig**. Die Verbündeten **drängten Napoleons Truppen** aus mehreren Richtungen zurück; am **19. Oktober** musste er die Stadt **räumen** – der Rückzug über den Rhein und nach Frankreich begann.",
    },
    {
      type: "p",
      text: "**Verluste** und **Materialverbrauch** waren enorm. Die Schlacht gilt als eine der **größten des 19. Jahrhunderts** vor den Weltkriegen – Hunderttausende Soldaten waren beteiligt.",
    },
    {
      type: "p",
      text: "Quiz: Warum heißt sie Völkerschlacht? → **Wegen der vielen beteiligten Völker/Armeen** – nicht weil nur ein Volk kämpfte, nicht weil Bismarck sie so nannte.",
    },
    {
      type: "p",
      text: "Quiz: Wer unterlag bei Leipzig? → **Napoleon** – nicht Blücher, nicht Wellington allein, nicht Metternich.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**19. Oktober 1813** (Räumung Leipzig) ≠ **18. Juni 1815** (Waterloo) – beide Niederlagen Napoleons, andere Jahre und Orte.",
    },
    {
      type: "p",
      text: "Die **Brücke** bei Leipzig und der chaotische Rückzug sind legendär – für Prüfungen reichen oft **Datum**, **Ort**, **Sieger** und **Folge für den Rheinbund**.",
    },
    {
      type: "p",
      text: "Militärisch markierte Leipzig den Punkt, an dem Napoleon in Deutschland **nicht mehr siegreich** blieb. Die Koalition konnte **Paris** und damit das Kriegsende 1814 anstreben – wenn auch 1815 noch **Waterloo** folgte.",
    },
    { type: "h2", id: "folgen", text: "Folgen für Deutschland" },
    {
      type: "figure",
      src: "/articles/leipzig-1813/folgen.jpg",
      alt: "Folgen der Völkerschlacht: Zerfall des Rheinbunds und Befreiungskriege",
      width: 1200,
      height: 675,
      caption: "Nach Leipzig: Rheinbund weg, Koalition nach Westen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Leipzig brach der **Rheinbund** zusammen. Viele deutsche Staaten **schlossen sich der Koalition an** oder wurden **neu ausgerichtet** – der napoleonische Protektoratstaat war am Ende.",
    },
    {
      type: "p",
      text: "Der Weg nach **Westen** war offen: **1814** besetzten die Verbündeten **Paris**; **1815** folgte nach Napoleons Rückkehr noch **Waterloo** – dann der **[Wiener Kongress](/spiel/epoche/epoche-06/artikel/deutscher-bund)**.",
    },
    {
      type: "p",
      text: "Quiz: Was geschah mit dem Rheinbund nach Leipzig? → **Er brach zusammen** – nicht Erhebung zum Kaiserreich, nicht Anexion Frankreichs.",
    },
    {
      type: "p",
      text: "Quiz: Welche Mächte kämpften u. a. gegen Napoleon? → **Preußen, Österreich, Russland, Schweden** – nicht nur Dänemark oder die Schweiz allein.",
    },
    {
      type: "callout",
      title: "Wendepunkt",
      text: "Leipzig **1813** = Wendepunkt der **[Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege)** in Deutschland – vorher französische Dominanz, danach Rückzug und Neuordnung 1815.",
    },
    {
      type: "p",
      text: "Das **Völkerschlachtdenkmal** in Leipzig (Jahrhundertwende) erinnert später an die Schlacht – historisch gehört die Schlacht selbst in die **Befreiungskriege**, nicht in die Einigungskriege des 19. Jahrhunderts.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zum Überblick der [Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege) – mit **Waterloo 1815** und dem politischen Epilog.",
    },
    {
      type: "p",
      text: "Weiter im Lernpfad: [Deutscher Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund) – was nach dem Wiener Kongress aus der deutschen Staatenwelt wurde.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **16.–19. Okt. 1813** – **Leipzig** – **Rheinbund zerfällt**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann war die Völkerschlacht?", a: "16.–19. Oktober 1813." },
    { q: "Wo fand sie statt?", a: "Bei Leipzig in Sachsen." },
    { q: "Wer siegte?", a: "Die Koalition gegen Napoleon." },
    { q: "Was geschah mit dem Rheinbund?", a: "Er brach nach der Niederlage Napoleons zusammen." },
  ],
  sources: [
    "Planert, U.: Der Mythos vom Befreiungskrieg, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Leipzig 1813",
  ],
  questions: [
    q("Wann fand die Völkerschlacht bei Leipzig statt?", ["1806", "16.–19. Oktober 1813", "18. Juni 1815", "März 1848"], 1, "Höhepunkt der Befreiungskriege."),
    q("Wo lag das Schlachtfeld?", ["Bei Waterloo", "Bei Leipzig", "Bei Königgrätz", "Bei Sedan"], 1, "In Sachsen."),
    q("Warum heißt sie Völkerschlacht?", ["Weil nur ein Volk kämpfte", "Wegen der vielen beteiligten Völker/Armeen", "Weil sie im Mittelalter lag", "Weil Bismarck sie so nannte"], 1, "Internationale Koalition."),
    q("Wer unterlag bei Leipzig?", ["Blücher", "Napoleon", "Wellington allein", "Metternich"], 1, "Rückzug aus Deutschland."),
    q("Welche Mächte kämpften u. a. gegen Napoleon?", ["Nur Dänemark allein", "Preußen, Österreich, Russland, Schweden", "Nur die Schweiz", "Nur die Hanse"], 1, "Große Koalition."),
    q("Was geschah mit dem Rheinbund nach Leipzig?", ["Er wurde zum Kaiserreich", "Er brach zusammen", "Er annektierte Frankreich", "Er gründete die EU"], 1, "Viele Staaten wechselten die Seiten."),
    q("Wann räumte Napoleon Leipzig etwa?", ["Am 6. August 1806", "Am 19. Oktober 1813", "Am 18. Januar 1871", "Am 3. Juli 1866"], 1, "Letzter Schlachttag."),
    q("Zu welchem Parent-Thema gehört Leipzig 1813?", ["Paulskirche", "Befreiungskriege", "Reichsgründung 1871", "Kant"], 1, "Vertiefung Folge 2."),
  ],
  body: [
    "Die Völkerschlacht bei Leipzig vom 16. bis 19. Oktober 1813 besiegte Napoleon.",
    "Der Rheinbund zerfiel; die Befreiungskriege wendeten sich zugunsten der Koalition.",
  ],
};
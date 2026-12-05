import { q } from "@/data/helpers";

/** SEO long-form article: Ende des Alten Reichs (Saison 06 / Folge 1) */
export const ARTICLE_ENDE_ALTES_REICH = {
  id: "ende-altes-reich",
  episode: "e06-1",
  parent: null,
  title: "Ende des Alten Reichs",
  headline: "1806: Rheinbund, Franz II. legt die Kaiserkrone nieder, napoleonische Neuordnung",
  summary:
    "Unter Napoleons Druck entstand 1806 der Rheinbund. Kaiser Franz II. legte die Krone des Heiligen Römischen Reichs nieder – das Alte Reich endete. Deutsche Staaten wurden mediatisiert und neu geordnet.",
  seo: {
    title: "Ende des Alten Reichs 1806: Rheinbund & Franz II. | Deutsche Eroberung",
    description:
      "1806: Rheinbund, Niederlegung der Kaiserkrone durch Franz II., Ende des Heiligen Römischen Reichs und napoleonische Neuordnung – Kernfakten.",
    image: "/articles/ende-altes-reich/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wann endete das Heilige Römische Reich?",
    text:
      "Am 6. August 1806 legte Kaiser Franz II. die Kaiserkrone des Heiligen Römischen Reichs nieder. Zuvor hatten sich deutsche Fürsten im Rheinbund unter Napoleons Protektorat zusammengeschlossen. Das Alte Reich bestand danach nicht mehr.",
  },
  takeaways: [
    "1806: Gründung des Rheinbunds unter Napoleons Protektorat.",
    "6. August 1806: Franz II. legt die Kaiserkrone nieder.",
    "Das Heilige Römische Reich deutscher Nation endet.",
    "Viele Kleinstaaten verschwinden durch Mediatisierung.",
    "Napoleon ordnet die deutsche Staatenlandschaft neu.",
  ],
  glossary: [
    { term: "Rheinbund", text: "Staatenbund deutscher Fürsten ab 1806 unter Napoleons Protektorat." },
    { term: "Franz II.", text: "Letzter Kaiser des Heiligen Römischen Reichs; legte 1806 die Krone nieder." },
    { term: "Mediatisierung", text: "Verlust der Reichsunmittelbarkeit vieler kleiner Herrschaften zugunsten größerer Staaten." },
    { term: "Heiliges Römisches Reich", text: "Mittelalterlich-frühneuzeitlicher Reichsverband; endete 1806." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/ende-altes-reich/hero.jpg",
      alt: "Ende des Alten Reichs 1806: Rheinbund, Franz II. und napoleonische Neuordnung",
      width: 1200,
      height: 675,
      caption: "1806 – das Heilige Römische Reich hört auf zu existieren.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1806** endet eine über tausendjährige Ordnung: Das **Heilige Römische Reich** zerbricht unter dem Druck **Napoleons**. Was folgt, ist eine neue deutsche Landkarte – ohne Kaiser, ohne Kurfürstenkollegium, ohne alte Reichsverfassung.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06). Danach: [Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege) und der [Deutsche Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Whaley, J.: Germany and the Holy Roman Empire, Vol. II (2012)** und **Planert, U.: Der Mythos vom Befreiungskrieg (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Reichsdeputationshauptschluss 1803** – **Rheinbund 1806** – **6. August 1806** – **Franz II.** legt Krone nieder – **Mediatisierung**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Ende des Reichs 1806** ≠ **Westfälischer Frieden 1648** ≠ **Wiener Kongress 1815** ≠ **Reichsgründung 1871**. **Franz II.** (letzter römisch-deutscher Kaiser) ≠ **Franz I.** von Österreich (derselbe Herrscher, neuer Titel) ≠ **Kaiser Wilhelm I.** (1871).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Ende des Alten Reichs" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1806"],
        ["Kaiser", "Franz II. (Niederlegung der Krone)"],
        ["Datum", "6. August 1806"],
        ["Rheinbund", "1806 unter Napoleons Protektorat"],
        ["Ergebnis", "Ende des Heiligen Römischen Reichs"],
        ["Vorgeschichte", "u. a. Reichsdeputationshauptschluss 1803"],
      ],
    },
    {
      type: "p",
      text: "Bereits der **Reichsdeputationshauptschluss 1803** hatte viele geistliche und kleine weltliche Herrschaften aufgelöst, Gebiete an größere Mittelstaaten übergeben und die Zahl der Reichsstände drastisch reduziert. **1806** war der juristische und symbolische Schlusspunkt.",
    },
    {
      type: "p",
      text: "Quiz: Wann endete das Heilige Römische Reich? → **1806** – nicht 1648 (Westfalen beendet den Dreißigjährigen Krieg, nicht das Reich), nicht 1815 (Wiener Kongress), nicht 1866 (Deutscher Krieg).",
    },
    {
      type: "p",
      text: "Quiz: Welches Datum für die Niederlegung der Krone? → **6. August 1806** – nicht 18. Januar 1701 (preußische Krönung), nicht 18. Juni 1815 (Waterloo).",
    },
    {
      type: "p",
      text: "Quiz: Wer war der letzte Kaiser des Heiligen Römischen Reichs? → **Franz II.** – nicht Karl V., nicht Wilhelm I., nicht Friedrich II. von Preußen.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1806** · **Rheinbund** unter **Napoleon** · **6. August** Niederlegung durch **Franz II.** · Ende des **Heiligen Römischen Reichs**.",
    },
    {
      type: "p",
      text: "Das Reich war seit der **Goldenen Bulle** (1356) und unzähligen Reichstagen ein föderatives Gebilde – Kaiser, Kurfürsten, Reichsstände. Napoleon nutzte innere Schwäche und militärischen Sieg, um diese Struktur zu **entkernen**.",
    },
    {
      type: "p",
      text: "Preußen und Österreich waren noch Reichsmitglieder, als 1806 der Rheinbund die Mehrheit der süd- und westdeutschen Staaten Napoleons Einflusssfäre zuordnete. Wer „Was löste das Ende aus?“ fragt, nennt fast immer **Rheinbund** plus **Niederlegung Franz’ II.**",
    },
    { type: "h2", id: "rheinbund", text: "Rheinbund 1806" },
    {
      type: "figure",
      src: "/articles/ende-altes-reich/rheinbund.jpg",
      alt: "Rheinbund 1806: deutscher Staatenbund unter Napoleons Protektorat",
      width: 1200,
      height: 675,
      caption: "Juli 1806 – Fürsten bündeln sich unter französischer Hegemonie.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Im Juli **1806** schlossen sich mehrere deutsche Fürsten zum **Rheinbund** zusammen. **Napoleon** wurde **Protektor** des Bundes – die Mitglieder traten **aus dem Alten Reich** aus und erkannten Napoleon als obersten Schirmherrn ihrer Neuordnung.",
    },
    {
      type: "p",
      text: "Der Rheinbund war **kein deutsches Nationalreich**, sondern ein **Instrument französischer Hegemonie**: Truppenstellungen für Napoleon, abhängige Außenpolitik, Modernisierung der Verwaltung – aber unter Pariser Vorgaben.",
    },
    {
      type: "p",
      text: "Bayeren, Württemberg, Baden und weitere Staaten gewannen durch den Bund **Königstitel** oder vergrößerte Gebiete – der Preis war Loyalität zu Napoleon. Viele ehemals reichsunmittelbare Kleinherrschaften verschwanden zugunsten dieser Mittelstaaten.",
    },
    {
      type: "p",
      text: "Quiz: Wer war Protektor des Rheinbunds? → **Napoleon** – nicht Metternich (Wiener Kongress), nicht Bismarck, nicht Wilhelm I.",
    },
    {
      type: "p",
      text: "Quiz: Was war der Rheinbund? → **Bündnis deutscher Fürsten unter Napoleons Protektorat** – nicht das Deutsche Kaiserreich (1871), nicht der Deutsche Bund (1815), nicht die Paulskirchenversammlung (1848).",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Rheinbund 1806** (napoleonisch) ≠ **Deutscher Bund 1815** (Wiener Kongress) ≠ **Norddeutscher Bund 1867**.",
    },
    {
      type: "p",
      text: "Der Rheinbund brach erst nach der Niederlage Napoleons bei **[Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813)** zusammen – in Folge 1 geht es um seinen Beitrag zum **Ende des Reichs 1806**.",
    },
    { type: "h2", id: "franz", text: "Franz II. legt die Kaiserkrone nieder" },
    {
      type: "figure",
      src: "/articles/ende-altes-reich/franz.jpg",
      alt: "Franz II. legt 1806 die Kaiserkrone des Heiligen Römischen Reichs nieder",
      width: 1200,
      height: 675,
      caption: "6. August 1806 – letzter römisch-deutscher Kaiser.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Am **6. August 1806** erklärte **Franz II.** die **Niederlegung der römisch-deutschen Kaiserwürde**. Ohne Reichsstände, die ihm noch Gehorsam schuldeten, und mit dem Rheinbund als Gegengewicht, bestand das **Heilige Römische Reich deutscher Nation** faktisch und rechts nicht mehr fort.",
    },
    {
      type: "p",
      text: "Franz blieb als **Franz I. Kaiser von Österreich**. Die alte Reichsverfassung mit Kaiser, Kurfürstenkollegium, Reichstag und reichsunmittelbaren Freien Reichsstädten **galt nicht mehr** – ein epochaler Schnitt in der deutschen Verfassungsgeschichte.",
    },
    {
      type: "p",
      text: "Historiker debattieren, ob Franz „freiwillig“ niederlegte oder Napoleon ihn dazu zwang. Praktisch war die Krone ohne Rheinbundstaaten nicht mehr handlungsfähig; die Niederlegung verhinderte, dass Napoleon sie selbst „für ihn“ abgab.",
    },
    {
      type: "p",
      text: "Quiz: Was blieb Franz nach 1806? → **Kaiser von Österreich** (als Franz I.) – nicht Papst, nicht König von Preußen, nicht Präsident der Paulskirche.",
    },
    {
      type: "p",
      text: "Quiz: „Wer war der letzte römisch-deutsche Kaiser?“ → **Franz II.** – danach gibt es keinen Nachfolger im **Reichstitel**, nur noch Herrscher einzelner Staaten.",
    },
    {
      type: "callout",
      title: "Zwei Titel, eine Person",
      text: "**Franz II.** (Kaiser des Heiligen Römischen Reichs bis 1806) wird **Franz I.** (Kaiser von Österreich ab 1806) – keine zwei verschiedenen Personen.",
    },
    {
      type: "p",
      text: "Österreich behielt Großmachtstatus, verlor aber die reichsweite Kaisermacht. Preußen stand außerhalb des ersten Rheinbunds, litt unter der Niederlage von 1806 (Jena/Auerstedt) und rüstete sich später für die **[Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege)**.",
    },
    { type: "h2", id: "neuordnung", text: "Napoleonische Neuordnung" },
    {
      type: "figure",
      src: "/articles/ende-altes-reich/neuordnung.jpg",
      alt: "Mediatisierung und napoleonische Neuordnung der deutschen Staatenlandschaft",
      width: 1200,
      height: 675,
      caption: "Weniger Kleinstaaten – stärkere Mittelstaaten unter französischem Einfluss.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Viele **reichsunmittelbare** Kleinstaaten und Reichsstädte verloren ihre Selbstständigkeit (**Mediatisierung**). Sie wurden Mediatisiert und unterstanden nun Größeren – oft den neuen **Königreichen** des Rheinbunds oder napoleonischen Verwandten.",
    },
    {
      type: "p",
      text: "Es entstanden und wuchsen **Mittelstaaten** wie **Bayern**, **Württemberg** und **Baden**. Die Karte Mitteleuropas wurde übersichtlicher, aber nicht „deutsch einheitlich“ – Frankreich kontrollierte den Rheinbund und besetzte strategische Gebiete.",
    },
    {
      type: "p",
      text: "Der **Reichsdeputationshauptschluss 1803** (Säkularisation geistlicher Territorien, Mediatisierung) hatte den Weg geebnet. **1806** vollendete die Auflösung der alten Reichsstruktur; die Frage einer **deutschen Einheit** blieb offen und wurde in den Befreiungskriegen und auf dem Wiener Kongress neu verhandelt.",
    },
    {
      type: "p",
      text: "Quiz: Was bedeutet Mediatisierung? → **Verlust der Reichsunmittelbarkeit kleiner Herrschaften** zugunsten größerer Staaten – nicht Papstwahl, nicht Hansegründung, nicht Berliner Mauer.",
    },
    {
      type: "p",
      text: "Quiz: Welches Gesetz von 1803 bereitete die Neuordnung vor? → **Reichsdeputationshauptschluss** – nicht Goldene Bulle, nicht Karlsbader Beschlüsse, nicht Versailles 1871.",
    },
    {
      type: "callout",
      title: "Landkarte im Kopf",
      text: "Vor 1803/06: **Flickenteppich** aus Hunderten Reichsständen. Nach 1806: **weniger, größere** Staaten – Einheit aber erst viel später (1871).",
    },
    {
      type: "p",
      text: "Frankreichs Einfluss reichte tief in die **Rheinlande** und darüber hinaus. Zollrecht, Militärpräsenz und napoleonisches Recht prägten die Epoche bis 1813/15. Deutsche Nationalliberale erinnerten später: Einheit scheiterte nicht erst 1848 – sie war nach 1806 **nicht erreicht**.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Ab **1813** kämpfen deutsche und europäische Truppen in den **[Befreiungskriege](/spiel/epoche/epoche-06/artikel/befreiungskriege)** gegen Napoleon. Der Sieg bei **Leipzig** und **Waterloo** öffnet den Weg zum Wiener Kongress.",
    },
    {
      type: "p",
      text: "Lesetipp: [Leipzig 1813](/spiel/epoche/epoche-06/artikel/leipzig-1813) als Schlüsselschlacht · [Deutscher Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund) als Nachfolgeordnung ab 1815.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1806 Rheinbund** – **6. August Franz II.** – **Mediatisierung**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann endete das Heilige Römische Reich?", a: "1806, mit der Niederlegung der Kaiserkrone durch Franz II. am 6. August." },
    { q: "Was war der Rheinbund?", a: "Ein Bund deutscher Fürsten ab 1806 unter Napoleons Protektorat." },
    { q: "Wer war der letzte römisch-deutsche Kaiser?", a: "Franz II." },
    { q: "Was bedeutet Mediatisierung?", a: "Viele kleine reichsunmittelbare Herrschaften verloren ihre Selbstständigkeit an größere Staaten." },
  ],
  sources: [
    "Whaley, J.: Germany and the Holy Roman Empire, Vol. II, 2012",
    "Planert, U.: Der Mythos vom Befreiungskrieg, 2007",
    "Deutsche Eroberung Lexikon: Saison 06 / Ende des Alten Reichs",
  ],
  questions: [
    q("In welchem Jahr endete das Heilige Römische Reich?", ["1648", "1806", "1815", "1871"], 1, "Niederlegung der Kaiserkrone durch Franz II."),
    q("Wann legte Franz II. die Kaiserkrone nieder?", ["18. Januar 1701", "6. August 1806", "18. Juni 1815", "18. Januar 1871"], 1, "Ende des Alten Reichs."),
    q("Was war der Rheinbund?", ["Ein Bündnis unter Napoleons Protektorat", "Das Deutsche Kaiserreich", "Der Deutsche Bund von 1815", "Die Paulskirchenversammlung"], 0, "Ab 1806; Mitglieder traten aus dem Reich aus."),
    q("Wer war Protektor des Rheinbunds?", ["Metternich", "Bismarck", "Napoleon", "Wilhelm I."], 2, "Französische Hegemonie."),
    q("Wer war der letzte Kaiser des Heiligen Römischen Reichs?", ["Karl V.", "Franz II.", "Wilhelm I.", "Friedrich II."], 1, "Danach Kaiser von Österreich als Franz I."),
    q("Was bedeutet Mediatisierung um 1803/1806?", ["Wahl des Papstes", "Verlust der Reichsunmittelbarkeit kleiner Herrschaften", "Gründung der Hanse", "Bau der Berliner Mauer"], 1, "Zugunsten größerer Staaten."),
    q("Welches Gesetz von 1803 bereitete die Neuordnung vor?", ["Goldene Bulle", "Reichsdeputationshauptschluss", "Karlsbader Beschlüsse", "Versailles 1871"], 1, "Säkularisation und Mediatisierung."),
    q("Was blieb Franz nach 1806?", ["Papst", "Kaiser von Österreich", "König von Preußen", "Präsident der Paulskirche"], 1, "Als Franz I."),
  ],
  body: [
    "1806 entstand der Rheinbund unter Napoleons Protektorat; Franz II. legte die Kaiserkrone nieder.",
    "Das Heilige Römische Reich endete; Mediatisierung und napoleonische Neuordnung veränderten die deutsche Staatenwelt.",
  ],
};
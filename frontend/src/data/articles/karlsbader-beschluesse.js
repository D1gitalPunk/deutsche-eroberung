import { q } from "@/data/helpers";

/** SEO long-form article: Karlsbader Beschlüsse (Saison 06 / Folge 3 Vertiefung) */
export const ARTICLE_KARLSBADER_BESCHLUESSE = {
  id: "karlsbader-beschluesse",
  episode: "e06-3",
  parent: "deutscher-bund",
  title: "Karlsbader Beschlüsse",
  headline: "1819: Zensur, Universitätskontrolle und Kampf gegen die nationale Bewegung",
  summary:
    "Die Karlsbader Beschlüsse von 1819 verschärften Zensur und Überwachung im Deutschen Bund. Anlass war die Ermordung August von Kotzebues; Ziel war die Eindämmung von Burschenschaften und liberal-nationaler Kritik.",
  seo: {
    title: "Karlsbader Beschlüsse 1819: Zensur | Deutsche Eroberung",
    description:
      "Karlsbader Beschlüsse 1819: Anlass Kotzebue-Mord, Pressezensur, Universitätsaufsicht und Verbot radikaler Burschenschaften – Kernfakten.",
    image: "/articles/karlsbader-beschluesse/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was waren die Karlsbader Beschlüsse?",
    text:
      "1819 beschlossen Vertreter deutscher Staaten in Karlsbad Maßnahmen gegen die liberale und nationale Bewegung: strenge Pressezensur, Kontrolle der Universitäten und Maßnahmen gegen Burschenschaften. Sie prägten den repressiven Vormärz.",
  },
  takeaways: [
    "Karlsbader Beschlüsse: 1819.",
    "Anlass: Ermordung Kotzebues durch den Burschenschafter Sand.",
    "Pressezensur und Universitätskontrolle.",
    "Maßnahmen gegen Burschenschaften.",
    "Teil des „Systems Metternich“ im Deutschen Bund.",
  ],
  glossary: [
    { term: "Karlsbader Beschlüsse", text: "Repressionsmaßnahmen des Deutschen Bundes von 1819." },
    { term: "Zensur", text: "Staatliche Vor- und Kontrolle der Presse und Publikationen." },
    { term: "Kotzebue", text: "Schriftsteller; 1819 von Karl Ludwig Sand ermordet." },
    { term: "Metternich", text: "Österreichischer Staatskanzler; treibende Kraft der Beschlüsse." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/karlsbader-beschluesse/hero.jpg",
      alt: "Karlsbader Beschlüsse 1819: Zensur, Metternich und Deutsche Bund",
      width: 1200,
      height: 675,
      caption: "1819 – Restauration greift nach der nationalen Bewegung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**1819** antwortet der **Deutsche Bund** auf Unruhe und Gewalt mit **Zensur** und Polizeimaßnahmen. Die **Karlsbader Beschlüsse** werden zum Symbol der Restauration – und des sogenannten **Systems Metternich**.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Deutscher Bund & Vormärz](/spiel/epoche/epoche-06/artikel/deutscher-bund) in der [Saison Napoleon & Deutsche Einigung](/spiel/epoche/epoche-06).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Siemann, W.: Metternich (2016)** und **Nipperdey, T.: Deutsche Geschichte 1800–1866 (1983)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1819 Karlsbad** – **Kotzebue-Mord** – **Zensur & Uni-Kontrolle** – **Burschenschaften** – **Metternich** – **Bundestag Frankfurt**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Karlsbader Beschlüsse 1819** ≠ **Wartburgfest 1817** ≠ **Hamburger Verfassung 1849** ≠ **Reichsgründung 1871**.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Karlsbader Beschlüsse" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Jahr", "1819"],
        ["Ort der Beratungen", "Karlsbad (Böhmen)"],
        ["Anlass", "Ermordung Kotzebues"],
        ["Maßnahmen", "Zensur, Uni-Kontrolle, Burschenschaften"],
        ["Leitfigur", "Metternich"],
        ["Rahmen", "Deutscher Bund"],
      ],
    },
    {
      type: "figure",
      src: "/articles/karlsbader-beschluesse/steckbrief.jpg",
      alt: "Steckbrief Karlsbader Beschlüsse: Deutsche Bund und Jahr 1819",
      width: 1200,
      height: 675,
      caption: "1819 – Beschlüsse für alle Bundestaaten.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die Beschlüsse wurden vom **Bundestag in Frankfurt am Main** übernommen und in den Mitgliedstaaten umgesetzt – ein einheitlicher Reaktionsrahmen statt nur lokaler Maßnahmen.",
    },
    {
      type: "p",
      text: "Hintergrund war die **nationale und liberale Bewegung** nach den Befreiungskriegen: Burschenschaften, Turnbewegung, Presse und Universitäten als Schauplätze kritischer Öffentlichkeit.",
    },
    {
      type: "p",
      text: "Quiz: Wann? → **1819** – nicht 1815 (Wiener Kongress allein), nicht 1848 (Märzrevolution), nicht 1866 (Deutscher Krieg).",
    },
    {
      type: "p",
      text: "Quiz: Wo beraten? → **Karlsbad** (Karlovy Vary) – nicht Versailles, nicht Sedan, nicht die Paulskirche.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **1819** · **Kotzebue** · **Zensur & Universitäten** · **Metternich / Deutscher Bund**.",
    },
    {
      type: "p",
      text: "Metternich sah in jedem „revolutionären“ Keim die Gefahr einer erneuten Staatszusammenbruchs-Welle wie nach **1789** – deshalb bundesweite Verschärfung.",
    },
    { type: "h2", id: "anlass", text: "Anlass: Kotzebue und Sand" },
    {
      type: "figure",
      src: "/articles/karlsbader-beschluesse/anlass.jpg",
      alt: "Anlass der Karlsbader Beschlüsse: Kotzebue und Karl Ludwig Sand",
      width: 1200,
      height: 675,
      caption: "März 1819 – die Tat liefert den Vorwand.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Im März **1819** ermordete der Burschenschafter **Karl Ludwig Sand** den Schriftsteller **August von Kotzebue**, der als Gegner der nationalen Bewegung und als Vertrauter russischer Interessen galt.",
    },
    {
      type: "p",
      text: "Die Tat lieferte konservativen Staaten den **Vorwand** für eine bundeseinheitliche Verschärfung der inneren Sicherheit – unabhängig davon, ob Sand „allein“ handelte oder in breiteren Kreisen gedacht wurde.",
    },
    {
      type: "p",
      text: "Kotzebue stand für das **alte Hof- und Restaurationslager**; Sand für radikale **Burschenschaft** und nationalistische Jugend – in Schulbüchern stehen beide Namen oft nebeneinander.",
    },
    {
      type: "p",
      text: "Quiz: Anlass? → **Ermordung Kotzebues** – nicht Leipziger Völkerschlacht 1813, nicht Reichsgründung, nicht der Rheinbund allein.",
    },
    {
      type: "p",
      text: "Quiz: Täter? → **Karl Ludwig Sand** – nicht Metternich, nicht Blücher, nicht Bismarck (der war 1815 noch Kind).",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Wartburgfest 1817** (symbolische Einheit) ≠ **Kotzebue-Mord 1819** (Anlass für Repression). Beides gehört zum Vormärz-Kontext.",
    },
    {
      type: "p",
      text: "Metternich nutzte den Mord, um **Preußen**, **Österreich** und kleinere Staaten auf eine gemeinsame **Überwachungslinie** zu verpflichten – zentral für das Bundessystem.",
    },
    { type: "h2", id: "massnahmen", text: "Zensur und Kontrolle" },
    {
      type: "figure",
      src: "/articles/karlsbader-beschluesse/massnahmen.jpg",
      alt: "Karlsbader Beschlüsse: Pressezensur, Universitätsaufsicht und Burschenschaften",
      width: 1200,
      height: 675,
      caption: "Presse, Uni und studentische Verbände unter Druck.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Zu den Kernmaßnahmen gehörten **Pressezensur**, die Aufsicht über **Universitäten** (einschließlich Absetzung verdächtiger Lehrender) und Schritte gegen **Burschenschaften**.",
    },
    {
      type: "p",
      text: "Eine **Zentraluntersuchungskommission** sollte „revolutionäre Umtriebe“ verfolgen. Freiheitliche Öffentlichkeit wurde stark eingeschränkt – der **Vormärz** bleibt bis 1848 politisch eng.",
    },
    {
      type: "p",
      text: "Quiz: Zentrale Maßnahme? → **Pressezensur** – nicht „Sofortige Demokratie“, nicht „Abschaffung aller Fürsten“.",
    },
    {
      type: "p",
      text: "Quiz: Hochschulen? → **Universitäten und verdächtige Lehrende** – Aufsicht, Entlassungen, Überwachung studentischer Vereine.",
    },
    {
      type: "p",
      text: "Quiz: Gegen wen richteten sich Maßnahmen auch? → **Burschenschaften** – nationale studentische Bewegung, nicht „nur Napoleon“.",
    },
    {
      type: "callout",
      title: "System Metternich",
      text: "Konservative **Balance der Mächte**, **legitimistische** Monarchien, **polizeiliche** Kontrolle – die Karlsbader Beschlüsse sind das innenpolitische Gegenstück dazu im deutschen Raum.",
    },
    {
      type: "p",
      text: "Die Repression **beseitigte die Opposition nicht**: Sie verlagerte Debatten in Geheimbünde, Emigration und später in die **Heinische**, **Jungdeutschen** und die **1848er** Bewegung.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Die Beschlüsse prägten den **Vormärz**. Opposition verschwand nicht – sie brach **1848** offen aus. Die Einigung kam später „von oben“ unter [Bismarck](/spiel/epoche/epoche-06/artikel/bismarck-einigung).",
    },
    {
      type: "p",
      text: "Zurück zum [Deutschen Bund](/spiel/epoche/epoche-06/artikel/deutscher-bund). Drei Quiz-Punkte: **1819** – **Kotzebue** – **Zensur / Metternich**.",
    },
  ],
  faq: [
    { q: "Wann waren die Karlsbader Beschlüsse?", a: "1819." },
    { q: "Was war der Anlass?", a: "Die Ermordung Kotzebues durch Karl Ludwig Sand." },
    { q: "Welche Maßnahmen folgten?", a: "Pressezensur, Universitätskontrolle und Maßnahmen gegen Burschenschaften." },
    { q: "Wer war treibende Kraft?", a: "Metternich." },
  ],
  sources: [
    "Siemann, W.: Metternich, 2016",
    "Nipperdey, T.: Deutsche Geschichte 1800–1866, 1983",
    "Deutsche Eroberung Lexikon: Saison 06 / Karlsbader Beschlüsse",
  ],
  questions: [
    q("In welchem Jahr wurden die Karlsbader Beschlüsse gefasst?", ["1806", "1815", "1819", "1848"], 2, "Nach dem Kotzebue-Mord."),
    q("Was war der Anlass der Beschlüsse?", ["Schlacht bei Leipzig", "Ermordung Kotzebues", "Reichsgründung", "Bau der Mauer"], 1, "Durch Karl Ludwig Sand."),
    q("Welche Maßnahme gehörte zentral dazu?", ["Abschaffung aller Fürsten", "Pressezensur", "Sofortige Demokratie", "Anschluss an Frankreich"], 1, "Kontrolle der Öffentlichkeit."),
    q("Wen betraf die Kontrolle besonders an den Hochschulen?", ["Nur Soldaten", "Universitäten und verdächtige Lehrende", "Nur Bauern", "Nur Kaufleute"], 1, "Aufsicht und Disziplinierung."),
    q("Gegen wen richteten sich Maßnahmen auch?", ["Nur gegen Napoleon", "Gegen Burschenschaften", "Nur gegen die Hanse", "Nur gegen Preußen"], 1, "Nationale studentische Bewegung."),
    q("Wer galt als treibende Kraft hinter den Beschlüssen?", ["Bismarck", "Metternich", "Blücher", "Wilhelm I."], 1, "Österreichischer Staatskanzler."),
    q("Wo wurden die Beschlüsse beraten?", ["In Versailles", "In Karlsbad", "In Sedan", "In Königsberg"], 1, "Böhmen; danach Bundestag."),
    q("Zu welchem Parent-Thema gehören die Karlsbader Beschlüsse?", ["Befreiungskriege", "Deutscher Bund & Vormärz", "Reichsgründung 1871", "Sanssouci"], 1, "Vertiefung Folge 3."),
  ],
  body: [
    "Die Karlsbader Beschlüsse von 1819 verschärften Zensur und Überwachung im Deutschen Bund.",
    "Anlass war der Kotzebue-Mord; Ziel war die Eindämmung liberal-nationaler Bewegungen.",
  ],
};
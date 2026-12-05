import { q } from "@/data/helpers";

/** SEO long-form article: Holocaust (Saison 09 / Folge 5) */
export const ARTICLE_HOLOCAUST = {
  id: "holocaust",
  episode: "e09-5",
  parent: null,
  title: "Holocaust",
  headline: "Systematischer Völkermord an europäischen Jüdinnen und Juden",
  summary:
    "Während des Zweiten Weltkriegs ermordete das NS-Regime systematisch etwa sechs Millionen europäische Jüdinnen und Juden. Auch Sinti und Roma sowie weitere Opfergruppen wurden verfolgt und ermordet.",
  seo: {
    title: "Holocaust | Deutsche Eroberung",
    description:
      "Systematischer Völkermord an europäischen Jüdinnen und Juden – quellenbasiert, kritisch, ohne grafische Gewalt. Auch Sinti, Roma und weitere Opfergruppen.",
    image: "/articles/holocaust/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war der Holocaust?",
    text:
      "Der Holocaust (Shoah) war der vom NS-Regime organisierte systematische Völkermord an europäischen Jüdinnen und Juden. Etwa sechs Millionen Menschen wurden ermordet. Auch Sinti und Roma sowie weitere Gruppen – darunter Menschen mit Behinderungen, politische Gegner, Homosexuelle und sowjetische Kriegsgefangene – wurden verfolgt und ermordet.",
  },
  takeaways: [
    "Systematischer Völkermord an europäischen Jüdinnen und Juden.",
    "Etwa sechs Millionen jüdische Opfer.",
    "Auch Sinti und Roma wurden Opfer von Völkermord.",
    "Weitere Opfergruppen: u. a. Menschen mit Behinderungen, politische Gegner, Homosexuelle.",
    "Erinnerung und Verantwortung sind Verpflichtung.",
  ],
  glossary: [
    { term: "Holocaust / Shoah", text: "Systematischer Völkermord an den europäischen Jüdinnen und Juden." },
    { term: "Völkermord", text: "Vorsätzliche Zerstörung einer nationalen, ethnischen, rassischen oder religiösen Gruppe." },
    { term: "Sinti und Roma", text: "Minderheiten, die vom NS-Regime verfolgt und ermordet wurden (Porajmos)." },
    { term: "Wannsee-Konferenz", text: "Besprechung 1942 zur Organisation der Deportation und Ermordung europäischer Juden." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/holocaust/hero.jpg",
      alt: "Holocaust: memorial Erinnerung an den Völkermord, ohne grafische Gewalt",
      width: 1200,
      height: 675,
      caption: "Erinnern – ohne Gewaltbilder.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Der **Holocaust** ist das zentrale Menschheitsverbrechen der NS-Zeit. Diese Darstellung bleibt **quellenbasiert, kritisch und ohne grafische Gewalt**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison NS-Zeit & Zweiter Weltkrieg](/spiel/epoche/epoche-09).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Friedländer, S.: Das Dritte Reich und die Juden (1998/2006)**, **Hilberg, R.: Die Vernichtung der europäischen Juden (1961/1990)** und **Benz, W.: Der Holocaust (2005)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Shoah** – **etwa 6 Millionen** – **staatlich geplant** – **Wannsee 1942** – **auch Sinti und Roma** – **Erinnerungspflicht**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Holocaust** ≠ „nur Kriegsopfer“. **Leugnung** ≠ Meinung. **Etwa sechs Millionen** ≠ „wenige Hundert“.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Holocaust" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Begriff", "Holocaust / Shoah"],
        ["Charakter", "Systematischer Völkermord"],
        ["Jüdische Opfer", "etwa 6 Millionen"],
        ["Auch", "Sinti und Roma (Porajmos)"],
        ["Weitere Opfer", "u. a. Menschen mit Behinderung, politische Gegner"],
        ["Pflicht", "Erinnern und Verantwortung"],
      ],
    },
    {
      type: "figure",
      src: "/articles/holocaust/steckbrief.jpg",
      alt: "Steckbrief Holocaust: Kernfakten zur Shoah und Erinnerung",
      width: 1200,
      height: 675,
      caption: "Fakten gegen Verharmlosung.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Leugnung oder Verharmlosung sind **Unrecht und Geschichtsfälschung**. Bildung dient der **Erinnerung** und der **Abwehr von Antisemitismus**.",
    },
    {
      type: "p",
      text: "Quiz: Was war der Holocaust? → **Der systematische Völkermord an europäischen Jüdinnen und Juden**. Quiz: Opferzahl etwa? → **Etwa sechs Millionen**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Völkermord** · **etwa 6 Mio.** · **geplant** · **Erinnerungspflicht**.",
    },
    {
      type: "p",
      text: "Gedenkstätten, Archive und Forschung dokumentieren das Verbrechen – Grundlage jeder Bildungsarbeit.",
    },
    { type: "h2", id: "voelkermord", text: "Systematischer Völkermord" },
    {
      type: "figure",
      src: "/articles/holocaust/voelkermord.jpg",
      alt: "Systematischer Völkermord: memorial Darstellung ohne grafische Gewalt",
      width: 1200,
      height: 675,
      caption: "Staatlich geplant – nicht Zufall.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Im Krieg organisierte das NS-Regime die **systematische Ermordung** europäischer Jüdinnen und Juden: Deportationen, Ghettos, Massenerschießungen und Vernichtungslager. Etwa **sechs Millionen** Menschen wurden getötet.",
    },
    {
      type: "p",
      text: "Die **Wannsee-Konferenz** (Januar 1942) dokumentiert die bürokratische Organisation der Deportationen. Der Völkermord war **staatlich geplant** – kein „Betriebsunfall“.",
    },
    {
      type: "p",
      text: "Quiz: Was dokumentiert Wannsee 1942? → **Die Organisation von Deportation und Völkermord**. Quiz: War es Zufall? → **Nein; staatlich geplant und systematisch**.",
    },
    {
      type: "p",
      text: "Quiz: Was ist Leugnung? → **Geschichtsfälschung und Unrecht**.",
    },
    {
      type: "callout",
      title: "Darstellung",
      text: "Memorial und faktisch – keine grafische Gewalt, keine Spektakelbilder.",
    },
    {
      type: "p",
      text: "Die Shoah hat eine Singularität in der Geschichte des modernen Völkermords – und steht zugleich im Kontext weiterer NS-Verbrechen.",
    },
    { type: "h2", id: "weitere-opfer", text: "Weitere Opfergruppen" },
    {
      type: "figure",
      src: "/articles/holocaust/weitere-opfer.jpg",
      alt: "Weitere Opfergruppen: memorial Gedenken ohne grafische Gewalt",
      width: 1200,
      height: 675,
      caption: "Gedenken an alle Opfer – klar und würdig.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Auch **Sinti und Roma** wurden Opfer eines Völkermords (Porajmos). Menschen mit Behinderungen wurden im Rahmen der sogenannten „Euthanasie“-Morde getötet.",
    },
    {
      type: "p",
      text: "Weitere Verfolgte waren u. a. **politische Gegner**, **Homosexuelle**, Zeugen Jehovas und Millionen **sowjetischer Kriegsgefangener**. Die Erinnerung gilt **allen Opfern** – ohne die Singularität der Shoah zu verwischen.",
    },
    {
      type: "p",
      text: "Quiz: Welche Minderheit ebenfalls Opfer von Völkermord? → **Sinti und Roma**. Quiz: Weitere Gruppen u. a.? → **Menschen mit Behinderung, politische Gegner, Homosexuelle u. a.**",
    },
    {
      type: "callout",
      title: "Würde",
      text: "Opfer benennen – ohne Hierarchie der Leiden, ohne Verharmlosung der Shoah.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 6 behandelt **[Kriegsende und Verantwortung](/spiel/epoche/epoche-09/artikel/kriegsende-verantwortung)**: Kapitulation 1945, Befreiung und die Pflicht zur Erinnerung.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Völkermord** – **etwa 6 Millionen** – **Erinnerungspflicht**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was war der Holocaust?", a: "Der systematische Völkermord an europäischen Jüdinnen und Juden durch das NS-Regime." },
    { q: "Wie viele jüdische Menschen wurden ermordet?", a: "Etwa sechs Millionen." },
    { q: "Wurden auch Sinti und Roma verfolgt?", a: "Ja; sie wurden Opfer von Völkermord (Porajmos)." },
    { q: "War der Völkermord geplant?", a: "Ja; er war staatlich organisiert und systematisch." },
  ],
  sources: [
    "Friedländer, S.: Das Dritte Reich und die Juden, 1998/2006",
    "Hilberg, R.: Die Vernichtung der europäischen Juden, 1961/1990",
    "Benz, W.: Der Holocaust, 2005",
    "Deutsche Eroberung Lexikon: Saison 09 / Holocaust",
  ],
  questions: [
    q("Was war der Holocaust?", ["Nur ein Wirtschaftsabkommen", "Der systematische Völkermord an europäischen Jüdinnen und Juden", "Nur die Hanse", "Nur 1848"], 1, "Shoah."),
    q("Wie viele jüdische Opfer werden etwa genannt?", ["Etwa 600", "Etwa sechs Millionen", "Genau 50", "Null"], 1, "Historischer Konsens."),
    q("Welche Minderheit wurde ebenfalls Opfer von Völkermord?", ["Nur Hansekaufleute", "Sinti und Roma", "Nur der Wiener Kongress", "Nur Schulkinder 1871"], 1, "Porajmos."),
    q("Was dokumentiert die Wannsee-Konferenz 1942?", ["Nur Schulpläne", "Die Organisation von Deportation und Völkermord", "Nur Flottenbau", "Nur den Euro"], 1, "Bürokratie des Verbrechens."),
    q("War der Holocaust ein Zufall?", ["Ja, rein zufällig", "Nein; er war staatlich geplant und systematisch", "Nur ein Wetterereignis", "Nur ein Hanseprivileg"], 1, "Kritische Einordnung."),
    q("Welche weiteren Gruppen wurden u. a. verfolgt?", ["Nur Touristen", "Menschen mit Behinderung, politische Gegner, Homosexuelle u. a.", "Nur der Adel ohne Politik", "Nur die Hanse allein"], 1, "Weitere Opfergruppen."),
    q("Was ist Leugnung des Holocausts?", ["Neutrale Meinung", "Geschichtsfälschung und Unrecht", "Nur Schulstoff ohne Wertung", "Nur Agrarreform"], 1, "Erinnerungspflicht."),
    q("Wozu dient die Bildungsarbeit hier?", ["Nur zur Kriegsverherrlichung", "Erinnerung, Aufklärung und Verantwortung", "Nur zur Flottenparade", "Nur zur Hansegründung"], 1, "Nächste Folge."),
  ],
  body: [
    "Der Holocaust war der systematische Völkermord an etwa sechs Millionen europäischen Jüdinnen und Juden.",
    "Auch Sinti und Roma sowie weitere Opfergruppen wurden verfolgt und ermordet.",
  ],
};

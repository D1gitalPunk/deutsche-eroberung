import { q } from "@/data/helpers";

/** SEO long-form article: Weimarer Verfassung (Saison 08 / Folge 1 Vertiefung) */
export const ARTICLE_WEIMARER_VERFASSUNG = {
  id: "weimarer-verfassung",
  episode: "e08-1",
  parent: "novemberrevolution",
  title: "Weimarer Verfassung",
  headline: "Grundgesetz der ersten deutschen Demokratie vom 11. August 1919",
  summary:
    "Die Weimarer Reichsverfassung vom 11. August 1919 schuf eine parlamentarische Demokratie mit Reichspräsident, Reichstag und Grundrechten – und enthielt mit Artikel 48 auch Notstandsregeln.",
  seo: {
    title: "Weimarer Verfassung 1919 | Deutsche Eroberung",
    description:
      "Reichstag, Reichspräsident, Grundrechte und Artikel 48 – Kernfakten zur Weimarer Reichsverfassung vom 11. August 1919.",
    image: "/articles/weimarer-verfassung/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was war die Weimarer Verfassung?",
    text:
      "Am 11. August 1919 trat die Weimarer Reichsverfassung in Kraft. Sie organisierte das Reich als parlamentarische Demokratie mit gewähltem Reichstag und starkem Reichspräsidenten und verbürgte Grundrechte. Artikel 48 erlaubte Notverordnungen – später ein Einfallstor für Präsidialkabinette.",
  },
  takeaways: [
    "In Kraft: 11. August 1919.",
    "Parlamentarische Demokratie mit Reichstag.",
    "Reichspräsident mit weitreichenden Befugnissen.",
    "Grundrechte im Verfassungstext.",
    "Artikel 48: Notstandsrecht – später politisch missbraucht.",
  ],
  glossary: [
    { term: "Weimarer Reichsverfassung", text: "Verfassung des Deutschen Reichs vom 11. August 1919." },
    { term: "Reichstag", text: "Gewähltes Parlament der Weimarer Republik." },
    { term: "Reichspräsident", text: "Staatsoberhaupt; u. a. Friedrich Ebert, später Paul von Hindenburg." },
    { term: "Artikel 48", text: "Notstandsartikel; erlaubte u. a. Notverordnungen des Reichspräsidenten." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/weimarer-verfassung/hero.jpg",
      alt: "Weimarer Reichsverfassung 1919: Grundgesetz der ersten deutschen Demokratie",
      width: 1200,
      height: 675,
      caption: "11. August 1919 – Verfassung der Republik.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Die **Weimarer Reichsverfassung** vom **11. August 1919** ist das Grundgesetz der ersten deutschen Demokratie – fortschrittlich und zugleich politisch verwundbar.",
    },
    {
      type: "p",
      text: "Vertiefung zu [Novemberrevolution & Republik](/spiel/epoche/epoche-08/artikel/novemberrevolution).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Winkler, H. A.: Weimar 1918–1933 (1993)** und **Kolb, E.: Die Weimarer Republik (2002)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **11. August 1919** – **Reichstag** – **Reichspräsident** – **Grundrechte** – **Artikel 48** – **Ebert**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **11. August 1919** ≠ **28. Juni 1919** (Versailles). **Artikel 48** ≠ Grundrechtekatalog. **Ebert** ≠ Hindenburg (später).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Weimarer Verfassung" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Datum", "11. August 1919"],
        ["Ort der Beratung", "Weimar (Nationalversammlung)"],
        ["Staatsform", "Parlamentarische Demokratie / Republik"],
        ["Parlament", "Reichstag"],
        ["Staatsoberhaupt", "Reichspräsident"],
        ["Kritischer Artikel", "Artikel 48 (Notstand)"],
      ],
    },
    {
      type: "figure",
      src: "/articles/weimarer-verfassung/steckbrief.jpg",
      alt: "Steckbrief Weimarer Verfassung: Reichstag, Präsident, Artikel 48",
      width: 1200,
      height: 675,
      caption: "Ordnung und Notstand – zwei Seiten derselben Verfassung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Erster Reichspräsident wurde **Friedrich Ebert** (SPD). Die Verfassung galt bis zur Zerstörung der Demokratie 1933 faktisch und rechtlich zunehmend ausgehöhlt.",
    },
    {
      type: "p",
      text: "Quiz: Wann trat die Verfassung in Kraft? → **11. August 1919**. Quiz: Erster Reichspräsident? → **Friedrich Ebert**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Merker: **11.8.1919** · **Reichstag + starker Präsident** · **Artikel 48 als Risiko**.",
    },
    {
      type: "p",
      text: "Die Nationalversammlung tagte in Weimar, weil Berlin als zu unsicher galt. Der Ortsname wurde zum Epochennamen.",
    },
    { type: "h2", id: "ordnung", text: "Politische Ordnung" },
    {
      type: "figure",
      src: "/articles/weimarer-verfassung/ordnung.jpg",
      alt: "Politische Ordnung der Weimarer Republik: Reichstag und Wahlrecht",
      width: 1200,
      height: 675,
      caption: "Parlament, Präsident, Grundrechte – neue Ordnung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das Volk wählte den **Reichstag**; die Regierung brauchte parlamentarische Mehrheit. Der **Reichspräsident** wurde ebenfalls gewählt und besaß weitreichende Kompetenzen.",
    },
    {
      type: "p",
      text: "Frauen hatten das Wahlrecht (seit 1918/19). Die Verfassung verbürgte **Grundrechte** und markierte einen Bruch mit der konstitutionellen Monarchie des Kaiserreichs.",
    },
    {
      type: "p",
      text: "Föderale Elemente und der Reichsrat blieben. Das Verhältniswahlrecht begünstigte Vielparteiensysteme – später ein Faktor für schwierige Mehrheiten.",
    },
    {
      type: "p",
      text: "Quiz: Welches Organ war das Parlament? → **Der Reichstag**. Quiz: Was verbürgte die Verfassung u. a.? → **Grundrechte**.",
    },
    {
      type: "p",
      text: "Quiz: Ab wann hatten Frauen das Wahlrecht? → **1918/19**. Quiz: Wo wurde die Verfassung beraten? → **In Weimar**.",
    },
    {
      type: "callout",
      title: "Fortschritt und Risiko",
      text: "**Grundrechte und Frauenwahlrecht** waren modern – der **starke Präsident** und **Artikel 48** wurden später zur Gefahr.",
    },
    { type: "h2", id: "artikel-48", text: "Artikel 48" },
    {
      type: "figure",
      src: "/articles/weimarer-verfassung/artikel-48.jpg",
      alt: "Artikel 48: Notverordnungen des Reichspräsidenten",
      width: 1200,
      height: 675,
      caption: "Notstand – später Einfallstor für Präsidialkabinette.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "**Artikel 48** erlaubte dem Reichspräsidenten, bei erheblicher Störung der öffentlichen Sicherheit und Ordnung **Notverordnungen** zu erlassen und nötigenfalls die Reichswehr einzusetzen.",
    },
    {
      type: "p",
      text: "In den Krisenjahren ab **1930** nutzten Präsidialkabinette diese Regel intensiv – ohne stabile Reichstagsmehrheit. Das schwächte die parlamentarische Demokratie.",
    },
    {
      type: "p",
      text: "Schon in den frühen 1920ern wurde Artikel 48 genutzt. Entscheidend wurde der Dauerbetrieb ab 1930: Regierung per Dekret statt per Mehrheit – Stoff für Folge 6.",
    },
    {
      type: "p",
      text: "Quiz: Was erlaubte Artikel 48? → **Notverordnungen des Reichspräsidenten**. Quiz: Parent-Thema? → **Novemberrevolution & Republik**.",
    },
    {
      type: "callout",
      title: "Merke",
      text: "**Artikel 48** ist kein „Nebenartikel“ – quiz- und geschichtsrelevant für den Weg **1930–1933**.",
    },
    {
      type: "p",
      text: "Die Verfassung allein „machte“ weder Erfolg noch Scheitern. Institutionen, Parteien und Krisen entschieden mit – die Text schuf aber den Rahmen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Zurück zur [Novemberrevolution](/spiel/epoche/epoche-08/artikel/novemberrevolution). Folge 2: [Versailles](/spiel/epoche/epoche-08/artikel/versailles).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **11.8.1919** – **Reichstag/Ebert** – **Artikel 48**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann trat die Weimarer Verfassung in Kraft?", a: "Am 11. August 1919." },
    { q: "Wer war der erste Reichspräsident?", a: "Friedrich Ebert." },
    { q: "Was regelte Artikel 48?", a: "Notstandsrechte des Reichspräsidenten, u. a. Notverordnungen." },
    { q: "Zu welchem Parent-Thema gehört die Verfassung?", a: "Novemberrevolution & Republik." },
  ],
  sources: [
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Kolb, E.: Die Weimarer Republik, 2002",
    "Deutsche Eroberung Lexikon: Saison 08 / Weimarer Verfassung",
  ],
  questions: [
    q("Wann trat die Weimarer Verfassung in Kraft?", ["1871", "11. August 1919", "30. Januar 1933", "1949"], 1, "Weimarer Reichsverfassung."),
    q("Wer wurde erster Reichspräsident?", ["Wilhelm II.", "Friedrich Ebert", "Hitler 1919", "Adenauer"], 1, "SPD; gewählt von der Nationalversammlung."),
    q("Welches Organ war das Parlament?", ["Nur der Bundestag 1949", "Der Reichstag", "Nur der Bundesrat des Kaiserreichs", "Nur der Wiener Kongress"], 1, "Gewähltes Parlament."),
    q("Was verbürgte die Verfassung u. a.?", ["Nur Adelsprivilegien", "Grundrechte", "Nur Kolonialrecht allein", "Nur Kriegsrecht ohne Rechte"], 1, "Katalog von Grundrechten."),
    q("Was erlaubte Artikel 48?", ["Nur Schulferien", "Notverordnungen des Reichspräsidenten", "Nur die Hanse", "Nur Königswahl"], 1, "Notstandsartikel."),
    q("Wo wurde die Verfassung beraten?", ["Nur in Versailles", "In Weimar", "Nur in London", "Nur in Moskau"], 1, "Nationalversammlung."),
    q("Ab wann hatten Frauen das Wahlrecht im Reich?", ["Nur 1949", "1918/19", "1871", "1815"], 1, "Mit der Republik."),
    q("Zu welchem Parent-Thema gehört die Verfassung?", ["Versailles allein", "Novemberrevolution & Republik", "Nur Goldene Zwanziger", "Nur NS-Zeit"], 1, "Vertiefung Folge 1."),
  ],
  body: [
    "Am 11. August 1919 trat die Weimarer Reichsverfassung in Kraft.",
    "Sie schuf Demokratie und Grundrechte, enthielt aber mit Artikel 48 ein später missbrauchtes Notstandsrecht.",
  ],
};

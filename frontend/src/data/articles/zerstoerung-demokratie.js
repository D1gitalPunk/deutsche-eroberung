import { q } from "@/data/helpers";

/** SEO long-form article: Zerstörung der Demokratie (Saison 08 / Folge 6) */
export const ARTICLE_ZERSTOERUNG_DEMOKRATIE = {
  id: "zerstoerung-demokratie",
  episode: "e08-6",
  parent: null,
  title: "Zerstörung der Demokratie",
  headline: "Präsidialkabinette und Machtübertragung am 30. Januar 1933",
  summary:
    "Ab 1930 regierten Präsidialkabinette weitgehend ohne stabile Reichstagsmehrheit. Am 30. Januar 1933 ernannte Reichspräsident Hindenburg Hitler zum Reichskanzler – der Beginn der Zerstörung der Weimarer Demokratie.",
  seo: {
    title: "Zerstörung der Weimarer Demokratie 1933 | Deutsche Eroberung",
    description:
      "Präsidialkabinette, Artikel 48 und der 30. Januar 1933 – faktische, kritische Kernfakten zur Machtübertragung an Hitler.",
    image: "/articles/zerstoerung-demokratie/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie wurde die Weimarer Demokratie zerstört?",
    text:
      "Ab 1930 regierten Kabinette vor allem über Notverordnungen des Reichspräsidenten (Artikel 48). Am 30. Januar 1933 ernannte Paul von Hindenburg Adolf Hitler zum Reichskanzler. Damit begann die rasche Ausschaltung der Demokratie und der Aufbau der NS-Diktatur – kein „unvermeidliches Schicksal“, sondern eine politische Machtübertragung.",
  },
  takeaways: [
    "Ab 1930: Präsidialkabinette (Brüning, Papen, Schleicher).",
    "Regierung oft über Artikel-48-Notverordnungen.",
    "Reichspräsident: Paul von Hindenburg.",
    "30. Januar 1933: Hitler wird Reichskanzler.",
    "Damit beginnt die Zerstörung der Weimarer Demokratie.",
  ],
  glossary: [
    { term: "Präsidialkabinett", text: "Regierung, die sich vor allem auf den Reichspräsidenten stützt, nicht auf eine stabile Mehrheit." },
    { term: "Artikel 48", text: "Notstandsartikel der Weimarer Verfassung; Basis vieler Notverordnungen." },
    { term: "Machtübertragung", text: "Ernennung Hitlers zum Reichskanzler am 30. Januar 1933." },
    { term: "Paul von Hindenburg", text: "Reichspräsident 1925–1934; ernannte Hitler 1933." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/zerstoerung-demokratie/hero.jpg",
      alt: "Zerstörung der Weimarer Demokratie: Präsidialkabinette und Machtübertragung 1933",
      width: 1200,
      height: 675,
      caption: "1930–1933 – Demokratie wird ausgehöhlt und übertragen.",
      credit: "Illustration · Deutsche Eroberung · kritisch, ohne Glorifizierung",
    },
    {
      type: "p",
      text: "Die Weimarer Demokratie endet nicht durch einen zufälligen Blitz – sondern durch **politische Entscheidungen** in Krise, Intrige und Machtkalkül. Der **30. Januar 1933** markiert die **Machtübertragung** an Hitler.",
    },
    {
      type: "p",
      text: "Folge 6 der [Saison Weimarer Republik](/spiel/epoche/epoche-08).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Winkler, H. A.: Weimar 1918–1933 (1993)** und **Pyta, W.: Hindenburg (2007)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Ab 1930 Präsidialkabinette** – **Artikel 48** – **Hindenburg** – **30. Januar 1933** – **Machtübertragung** – **NS-Diktatur folgt**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **30.1.1933** ≠ **9.11.1918**. **Machtübertragung** ≠ „Schicksal“. **Artikel 48** ≠ Artikel 231.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Zerstörung der Demokratie" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ab 1930", "Präsidialkabinette"],
        ["Kanzler u. a.", "Brüning, von Papen, von Schleicher"],
        ["Instrument", "Artikel 48 / Notverordnungen"],
        ["Reichspräsident", "Paul von Hindenburg"],
        ["30. Januar 1933", "Hitler Reichskanzler"],
        ["Charakter", "Machtübertragung; Beginn der NS-Diktatur"],
      ],
    },
    {
      type: "figure",
      src: "/articles/zerstoerung-demokratie/steckbrief.jpg",
      alt: "Steckbrief Zerstörung der Demokratie: Präsidialphase und 30. Januar 1933",
      width: 1200,
      height: 675,
      caption: "Institutionen zuerst – dann die Machtübertragung.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Die Darstellung bleibt sachlich und kritisch: Es geht um Verantwortung, Institutionen und den Bruch mit der Demokratie – nicht um spektakuläre Gewaltbilder.",
    },
    {
      type: "p",
      text: "Quiz: Ab wann Präsidialkabinette? → **Ab 1930**. Quiz: Wann Hitler Reichskanzler? → **30. Januar 1933**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Drei Merker: **Präsidialkabinette / Art. 48** · **Hindenburg** · **30.1.1933 Machtübertragung**.",
    },
    {
      type: "p",
      text: "Weltwirtschaftskrise und Radikalisierung schufen den Kontext – die Ernennung war dennoch eine Entscheidung von Eliten und Präsident.",
    },
    { type: "h2", id: "praesidial", text: "Präsidialkabinette" },
    {
      type: "figure",
      src: "/articles/zerstoerung-demokratie/praesidial.jpg",
      alt: "Präsidialkabinette ab 1930: Regierung per Notverordnung",
      width: 1200,
      height: 675,
      caption: "Parlament entmachtet – Dekrete statt Mehrheit.",
      credit: "Illustration · Deutsche Eroberung · kritisch",
    },
    {
      type: "p",
      text: "Ab **1930** verloren Reichstagsmehrheiten an Stabilität. Reichskanzler wie **Heinrich Brüning**, später **Franz von Papen** und **Kurt von Schleicher** regierten weitgehend als **Präsidialkabinette**.",
    },
    {
      type: "p",
      text: "Statt parlamentarischer Mehrheit nutzten sie **Notverordnungen** des Reichspräsidenten nach **Artikel 48**. Das Parlament wurde entmachtet, ohne dass die Verfassung formell sofort aufgehoben war.",
    },
    {
      type: "p",
      text: "Die Demokratie wurde so schrittweise ausgehöhlt. Wer „nur 1933“ lernt, verpasst die Präsidialphase als Vorlauf.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Artikel? → **Artikel 48**. Quiz: Parlament in der Präsidialphase? → **Faktisch entmachtet**. Quiz: Reichspräsident 1933? → **Paul von Hindenburg**.",
    },
    {
      type: "callout",
      title: "Legalität und Bruch",
      text: "Vieles geschah **im Rahmen der Verfassung** – und zerstörte dennoch die parlamentarische Praxis.",
    },
    {
      type: "p",
      text: "Papen und konservative Kreise glaubten, Hitler als Kanzler „zähmen“ zu können. Das war eine fatale Fehleinschätzung.",
    },
    { type: "h2", id: "januar-1933", text: "30. Januar 1933" },
    {
      type: "figure",
      src: "/articles/zerstoerung-demokratie/januar-1933.jpg",
      alt: "30. Januar 1933 Machtübertragung: Ernennung Hitlers zum Reichskanzler",
      width: 1200,
      height: 675,
      caption: "Machtübertragung – Beginn der NS-Diktatur.",
      credit: "Illustration · Deutsche Eroberung · kritisch, ohne Glorifizierung",
    },
    {
      type: "p",
      text: "Am **30. Januar 1933** ernannte Reichspräsident **Paul von Hindenburg** **Adolf Hitler** zum **Reichskanzler**. Konservative Eliten glaubten, Hitler „einrahmen“ zu können.",
    },
    {
      type: "p",
      text: "Das war eine **Machtübertragung** in einem legalen Amtsakt – und zugleich der Beginn der systematischen Zerstörung der Demokratie. In den folgenden Monaten wurden Grundrechte ausgehebelt, Parteien ausgeschaltet und die Diktatur errichtet. Damit endet Saison 08; die NS-Zeit folgt gesondert und kritisch.",
    },
    {
      type: "p",
      text: "Kein „unvermeidliches Schicksal“: Alternativen wurden verworfen. Verantwortung tragen Ernennende, Koalitionäre und jene, die die Demokratie schon zuvor ausgehöhlt hatten.",
    },
    {
      type: "p",
      text: "Quiz: Wer ernannte Hitler? → **Hindenburg**. Quiz: Bezeichnung 30.1.1933? → **Machtübertragung**. Quiz: Was folgte? → **Aufbau der NS-Diktatur**.",
    },
    {
      type: "callout",
      title: "Sprache",
      text: "**Machtübertragung** statt „Machtergreifung“ allein – betont die Rolle der Eliten und des Präsidenten.",
    },
    {
      type: "p",
      text: "Reichstagsbrand, Ermächtigungsgesetz und Gleichschaltung folgen rasch – Stoff der nächsten Epoche, nicht Spektakel hier.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Saison 08 endet mit dem 30. Januar 1933. Die nächste Epoche behandelt die **NS-Zeit und den Zweiten Weltkrieg** faktisch, quellenbasiert und kritisch.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Präsidial/Art. 48** – **Hindenburg** – **30.1.1933 Machtübertragung**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was sind Präsidialkabinette?", a: "Regierungen, die sich vor allem auf den Reichspräsidenten und Notverordnungen stützen." },
    { q: "Wann wurde Hitler Reichskanzler?", a: "Am 30. Januar 1933." },
    { q: "Wer ernannte Hitler?", a: "Reichspräsident Paul von Hindenburg." },
    { q: "War 1933 ein „unvermeidliches Schicksal“?", a: "Nein; es war eine politische Machtübertragung in der Krise." },
  ],
  sources: [
    "Winkler, H. A.: Weimar 1918–1933, 1993",
    "Pyta, W.: Hindenburg, 2007",
    "Deutsche Eroberung Lexikon: Saison 08 / Zerstörung der Demokratie",
  ],
  questions: [
    q("Ab wann regierten vor allem Präsidialkabinette?", ["1919 sofort ohne Krise", "Ab 1930", "1871", "1949"], 1, "Krise der parlamentarischen Mehrheit."),
    q("Welcher Verfassungsartikel ermöglichte Notverordnungen?", ["Nur Artikel 1 GG 1949", "Artikel 48", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Weimarer Notstand."),
    q("Wer war Reichspräsident 1933?", ["Ebert erneut", "Paul von Hindenburg", "Nur Wilhelm II.", "Adenauer"], 1, "Ernannte Hitler."),
    q("Wann wurde Hitler Reichskanzler?", ["9. November 1918", "30. Januar 1933", "28. Juni 1919", "11. August 1919"], 1, "Machtübertragung."),
    q("Wer ernannte Hitler zum Reichskanzler?", ["Nur der Reichstag allein ohne Präsident", "Hindenburg", "Nur Stresemann 1926", "Nur Ebert 1919"], 1, "Reichspräsident."),
    q("Wie bezeichnet man den 30. Januar 1933 sachlich oft?", ["Nur als Schulreform", "Als Machtübertragung", "Nur als Hanseprivileg", "Nur als Wiener Kongress"], 1, "Beginn der NS-Herrschaft."),
    q("Was geschah mit dem Parlament in der Präsidialphase?", ["Es wurde gestärkt unbegrenzt", "Es wurde faktisch entmachtet", "Es gründete nur den Rheinbund", "Es verschwand 1815"], 1, "Notverordnungsregime."),
    q("Was folgte auf den 30. Januar 1933?", ["Sofortige stabile Demokratie", "Der Aufbau der NS-Diktatur", "Nur die Rückkehr Wilhelms II.", "Nur die Hanse"], 1, "Zerstörung der Weimarer Ordnung."),
  ],
  body: [
    "Ab 1930 regierten Präsidialkabinette über Artikel-48-Notverordnungen.",
    "Am 30. Januar 1933 ernannte Hindenburg Hitler zum Reichskanzler – Beginn der Zerstörung der Demokratie.",
  ],
};

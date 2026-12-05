import { q } from "@/data/helpers";

/** SEO long-form article: Judenverfolgung bis 1939 (Saison 09 / Folge 3) */
export const ARTICLE_JUDENVERFOLGUNG_BIS_1939 = {
  id: "judenverfolgung-bis-1939",
  episode: "e09-3",
  parent: null,
  title: "Judenverfolgung bis 1939",
  headline: "Entrechtung, Nürnberger Gesetze und Novemberpogrom 1938",
  summary:
    "Ab 1933 entrechtete das NS-Regime Jüdinnen und Juden systematisch. Die Nürnberger Gesetze 1935 und der Novemberpogrom 1938 markieren Stufen der Verfolgung vor dem Krieg.",
  seo: {
    title: "Judenverfolgung bis 1939 | Deutsche Eroberung",
    description:
      "Nürnberger Gesetze 1935 und Novemberpogrom 1938 – faktische, kritische Kernfakten zur Judenverfolgung vor dem Zweiten Weltkrieg.",
    image: "/articles/judenverfolgung-bis-1939/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wie verlief die Judenverfolgung bis 1939?",
    text:
      "Ab 1933 wurden Jüdinnen und Juden aus dem öffentlichen Leben gedrängt, boykottiert und entrechtet. Die Nürnberger Gesetze 1935 entzogen Staatsbürgerrechte und verboten Ehen zwischen Juden und Nichtjuden. Im Novemberpogrom 1938 eskalierte die Gewalt: Synagogen wurden zerstört, Menschen misshandelt, Tausende inhaftiert.",
  },
  takeaways: [
    "Ab 1933: Boykott, Entrechtung, Ausgrenzung.",
    "1935: Nürnberger Gesetze.",
    "9./10. November 1938: Novemberpogrom.",
    "Synagogenzerstörung, Gewalt, Massenverhaftungen.",
    "Stufe vor dem systematischen Völkermord im Krieg.",
  ],
  glossary: [
    { term: "Nürnberger Gesetze", text: "Gesetze von 1935 zur rassistischen Entrechtung von Jüdinnen und Juden." },
    { term: "Novemberpogrom 1938", text: "Organisierte Gewaltwelle am 9./10. November 1938 gegen jüdische Menschen und Einrichtungen." },
    { term: "Entrechtung", text: "Systematischer Entzug von Rechten und Teilhabe." },
    { term: "Antisemitismus", text: "Judenfeindschaft; im NS-Staat Staatsdoktrin und Verfolgungsgrundlage." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/judenverfolgung-bis-1939/hero.jpg",
      alt: "Judenverfolgung bis 1939: Entrechtung und Erinnerung, memorial und kritisch",
      width: 1200,
      height: 675,
      caption: "Stufen der Verfolgung – klar benannt.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Die Verfolgung jüdischer Menschen war **kein Nebeneffekt**, sondern **Kern der NS-Ideologie**. Diese Folge bleibt **faktisch und kritisch**.",
    },
    {
      type: "p",
      text: "Folge 3 der [Saison NS-Zeit & Zweiter Weltkrieg](/spiel/epoche/epoche-09). Vertiefung: [Nürnberger Gesetze](/spiel/epoche/epoche-09/artikel/nuernberger-gesetze).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Friedländer, S.: Das Dritte Reich und die Juden (1998/2006)** und **Benz, W.: Die Juden im Dritten Reich (1988)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **ab 1933 Boykott** – **1935 Nürnberger Gesetze** – **9./10.11.1938 Pogrom** – **staatlich gelenkt** – **vor dem Holocaust**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **9.11.1938** ≠ **9.11.1918**. **Nürnberger Gesetze 1935** ≠ Nürnberger Prozesse 1945/46. **Pogrom** ≠ spontane „Volkswut“.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Judenverfolgung bis 1939" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Ab 1933", "Boykott, Ausgrenzung, Entrechtung"],
        ["1935", "Nürnberger Gesetze"],
        ["9./10. Nov. 1938", "Novemberpogrom"],
        ["Folgen 1938", "Zerstörung, Gewalt, Inhaftierungen"],
        ["Ziel der Politik", "Ausgrenzung und Vertreibung"],
        ["Nächste Stufe", "Völkermord im Krieg (Holocaust)"],
      ],
    },
    {
      type: "figure",
      src: "/articles/judenverfolgung-bis-1939/steckbrief.jpg",
      alt: "Steckbrief Judenverfolgung bis 1939: Stufen von 1933 bis 1938",
      width: 1200,
      height: 675,
      caption: "Stufenmodell – ohne Verharmlosung.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Viele Menschen flohen; andere blieben gefangen in wachsender Ausgrenzung. Mit dem Krieg eskalierte die Verfolgung zum **systematischen Völkermord** (Folge 5).",
    },
    {
      type: "p",
      text: "Quiz: Wann Nürnberger Gesetze? → **1935**. Quiz: Wann Novemberpogrom? → **9./10. November 1938**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **ab 1933** · **1935 Gesetze** · **9./10.11.1938** · **staatlich gelenkt**.",
    },
    {
      type: "p",
      text: "Erinnerungskultur und Bildungsarbeit halten diese Stufen fest – als Verantwortung, nicht als Sensation.",
    },
    { type: "h2", id: "entrechtung", text: "Entrechtung ab 1933" },
    {
      type: "figure",
      src: "/articles/judenverfolgung-bis-1939/entrechtung.jpg",
      alt: "Entrechtung ab 1933: Ausgrenzung und Entzug von Rechten",
      width: 1200,
      height: 675,
      caption: "Boykott und Gesetz – Entrechtung Schritt für Schritt.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Schon **1933** begannen Boykotte, Berufsverbote und öffentliche Demütigung. Jüdische Menschen wurden aus Ämtern, Schulen und dem Wirtschaftsleben gedrängt.",
    },
    {
      type: "p",
      text: "Die **Nürnberger Gesetze** (1935) entzogen die volle Staatsbürgerschaft und verboten Ehen sowie Beziehungen zwischen Juden und Nichtjuden – rassistische Entrechtung per Gesetz.",
    },
    {
      type: "p",
      text: "Quiz: Was entzogen die Gesetze u. a.? → **Volle Staatsbürgerrechte**. Quiz: Was begann ab 1933? → **Boykott, Ausgrenzung und Entrechtung**.",
    },
    {
      type: "callout",
      title: "Vertiefung",
      text: "Details zu Reichsbürger- und Blutschutzgesetz: [Nürnberger Gesetze](/spiel/epoche/epoche-09/artikel/nuernberger-gesetze).",
    },
    {
      type: "p",
      text: "Die Entrechtung war öffentlich, bürokratisch und alltäglich – und deshalb besonders gefährlich.",
    },
    { type: "h2", id: "pogrom", text: "Novemberpogrom 1938" },
    {
      type: "figure",
      src: "/articles/judenverfolgung-bis-1939/pogrom.jpg",
      alt: "Novemberpogrom 1938: memorial aftermath mood, nicht Gewalt",
      width: 1200,
      height: 675,
      caption: "Nach dem Pogrom – Erinnerung statt Gewaltbild.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Am **9./10. November 1938** organisierte das Regime eine Gewaltwelle: Synagogen wurden zerstört, Geschäfte verwüstet, Menschen misshandelt. Tausende wurden in Konzentrationslager verschleppt.",
    },
    {
      type: "p",
      text: "Der Pogrom war **staatlich gelenkt**, keine spontane „Volkswut“. Er markiert eine Eskalation der Verfolgung vor dem Krieg – und die Verantwortung der Täter und Mitläufer.",
    },
    {
      type: "p",
      text: "Quiz: Was wurde zerstört? → **Synagogen und jüdische Geschäfte**. Quiz: Organisation? → **Staatlich gelenkt**.",
    },
    {
      type: "p",
      text: "Quiz: Wohin wurden Tausende verschleppt? → **In Konzentrationslager**.",
    },
    {
      type: "callout",
      title: "Darstellung",
      text: "Hier: Folgen und Verantwortung – keine grafische Gewalt.",
    },
    { type: "h2", id: "weiter", text: "Ausblick" },
    {
      type: "p",
      text: "Folge 4 behandelt den **[Zweiten Weltkrieg](/spiel/epoche/epoche-09/artikel/zweiter-weltkrieg)** ab dem Überfall auf Polen 1939. Folge 5 den **[Holocaust](/spiel/epoche/epoche-09/artikel/holocaust)**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **1935** – **9./10.11.1938** – **staatlich gelenkt**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was waren die Nürnberger Gesetze?", a: "Rassegesetze von 1935 zur Entrechtung von Jüdinnen und Juden." },
    { q: "Wann war der Novemberpogrom?", a: "Am 9./10. November 1938." },
    { q: "Was geschah beim Novemberpogrom?", a: "Zerstörung von Synagogen und Geschäften, Gewalt gegen Menschen, Massenverhaftungen." },
    { q: "War der Pogrom spontan?", a: "Nein; er war staatlich organisiert und gelenkt." },
  ],
  sources: [
    "Friedländer, S.: Das Dritte Reich und die Juden, 1998/2006",
    "Benz, W.: Die Juden im Dritten Reich, 1988",
    "Deutsche Eroberung Lexikon: Saison 09 / Judenverfolgung bis 1939",
  ],
  questions: [
    q("Wann wurden die Nürnberger Gesetze erlassen?", ["1919", "1935", "1945", "1871"], 1, "Rassegesetze zur Entrechtung."),
    q("Wann war der Novemberpogrom?", ["30. Januar 1933", "9./10. November 1938", "8. Mai 1945", "1918"], 1, "Eskalation der Verfolgung."),
    q("Was entzogen die Nürnberger Gesetze u. a.?", ["Nur Schulferien", "Volle Staatsbürgerrechte", "Nur die Hanseprivilegien", "Nur den Euro"], 1, "Rassistische Entrechtung."),
    q("Was wurde beim Novemberpogrom u. a. zerstört?", ["Nur Burgen des Mittelalters", "Synagogen und jüdische Geschäfte", "Nur der Limes", "Nur die Goldene Bulle"], 1, "Organisierte Gewalt."),
    q("Wie war der Novemberpogrom organisiert?", ["Rein spontan ohne Staat", "Staatlich gelenkt", "Nur durch die Hanse", "Nur durch den Wiener Kongress"], 1, "Keine „Volkswut“."),
    q("Was begann bereits ab 1933 gegen jüdische Menschen?", ["Nur Agrarreform", "Boykott, Ausgrenzung und Entrechtung", "Nur Flottenbau", "Nur Kirchenbau"], 1, "Stufen der Verfolgung."),
    q("Wohin wurden Tausende nach dem Pogrom verschleppt?", ["Nur in Urlaub", "In Konzentrationslager", "Nur nach Versailles zur Feier", "Nur zur Hanseversammlung"], 1, "Massenverhaftungen."),
    q("Was folgte später im Krieg auf die Entrechtung?", ["Sofortige Demokratie", "Der systematische Völkermord (Holocaust)", "Nur die Rückkehr zur Hanse", "Nur 1848"], 1, "Nächste Stufen."),
  ],
  body: [
    "Ab 1933 entrechtete das NS-Regime Jüdinnen und Juden systematisch.",
    "Nürnberger Gesetze 1935 und Novemberpogrom 1938 markieren zentrale Stufen vor dem Holocaust.",
  ],
};

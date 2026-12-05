import { q } from "@/data/helpers";

/** SEO long-form article: Berliner Republik (Saison 11 / Folge 2) */
export const ARTICLE_BERLINER_REPUBLIK = {
  id: "berliner-republik",
  episode: "e11-2",
  parent: null,
  title: "Berliner Republik",
  headline: "Umzug von Bonn nach Berlin und Wandel der politischen Bühne",
  summary:
    "Als Berliner Republik bezeichnet man die Bundesrepublik nach der Einheit mit politischem Schwerpunkt in Berlin. Bundestag und Teile der Regierung zogen in den 1990er Jahren von Bonn nach Berlin um.",
  seo: {
    title: "Berliner Republik Umzug Bonn Berlin | Deutsche Eroberung",
    description:
      "Begriff Berliner Republik, Umzug von Bundestag und Regierung nach Berlin und Rolle Bonns als Bundesstadt – Kernfakten.",
    image: "/articles/berliner-republik/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was meint „Berliner Republik“?",
    text:
      "„Berliner Republik“ bezeichnet die Bundesrepublik nach der Wiedervereinigung mit politischem Zentrum in Berlin. Nach dem Hauptstadtbeschluss 1991 zogen Bundestag und Teile der Bundesregierung schrittweise von Bonn nach Berlin; Bonn blieb Bundesstadt.",
  },
  takeaways: [
    "„Berliner Republik“: Bundesrepublik nach 1990 mit Zentrum Berlin.",
    "Umzug von Parlament und Teilen der Regierung in den 1990ern.",
    "Bundestag ab 1999 im Reichstagsgebäude.",
    "Bonn bleibt Bundesstadt.",
    "Politische Kultur und Medienöffentlichkeit verlagerten sich mit.",
  ],
  glossary: [
    { term: "Berliner Republik", text: "Bezeichnung für die Bundesrepublik nach der Einheit mit politischem Schwerpunkt Berlin." },
    { term: "Umzug", text: "Verlagerung von Bundestag und Teilen der Regierung von Bonn nach Berlin in den 1990er Jahren." },
    { term: "Reichstagsgebäude", text: "Sitz des Bundestages in Berlin seit 1999." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/berliner-republik/hero.jpg",
      alt: "Berliner Republik: politisches Zentrum Berlin nach 1990",
      width: 1200,
      height: 675,
      caption: "Von Bonn nach Berlin – die politische Bühne wandert.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach [Einheit](/spiel/epoche/epoche-11/artikel/einigungsvertrag) und [Hauptstadtbeschluss](/spiel/epoche/epoche-11/artikel/hauptstadtbeschluss) verschob sich die politische Bühne: von der **Bonner** zur **Berliner Republik**.",
    },
    {
      type: "p",
      text: "Folge 2 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **bpb: Berliner Republik** und Materialien des Bundestags zum Umzug.",
    },
    {
      type: "p",
      text: "Merkspruch: **Begriff nach 1990** – **Beschluss 1991** – **Umzug schrittweise** – **Bundestag 1999** – **Bonn Bundesstadt**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **Berliner Republik** ≠ Weimar. **1999 Reichstag** ≠ 1991 Beschluss. **Bundesstadt** ≠ „ohne Bund“.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Berliner Republik" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Begriff", "Berliner Republik (nach 1990)"],
        ["Ausgangspunkt", "Hauptstadtbeschluss 1991"],
        ["Umzug", "schrittweise in den 1990er Jahren"],
        ["Bundestag in Berlin", "ab 1999 (Reichstagsgebäude)"],
        ["Bonn", "Bundesstadt"],
        ["Kennzeichen", "vereintes Deutschland; neue politische Bühne"],
      ],
    },
    {
      type: "figure",
      src: "/articles/berliner-republik/steckbrief.jpg",
      alt: "Steckbrief Berliner Republik: Umzug und Kennzeichen",
      width: 1200,
      height: 675,
      caption: "Publizistischer Begriff – faktischer Umzug.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Begriff ist historisch-publizistisch – kein eigener Verfassungsname.",
    },
    {
      type: "p",
      text: "Quiz: Was meint Berliner Republik? → **Bundesrepublik nach 1990 mit Zentrum Berlin**. Quiz: Startschuss? → **Hauptstadtbeschluss 1991**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **nach 1990** · **1991 Beschluss** · **1999 Reichstag** · **Bonn bleibt**.",
    },
    {
      type: "p",
      text: "Die Bonner Republik endete nicht abrupt – der Wandel war ein Prozess.",
    },
    {
      type: "p",
      text: "Quiz-Trennung: **Beschluss 1991** ≠ **Umzug fertig 1999** – beides gehört zusammen, ist aber nicht dasselbe Datum.",
    },
    { type: "h2", id: "umzug", text: "Umzug Bonn → Berlin" },
    {
      type: "figure",
      src: "/articles/berliner-republik/umzug.jpg",
      alt: "Umzug von Parlament und Regierung von Bonn nach Berlin",
      width: 1200,
      height: 675,
      caption: "Schrittweise – nicht an einem Tag.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach 1991 zogen **Bundestag**, Bundesrat (teilweise) und **Teile der Bundesregierung** nach **Berlin**. Der Umzug war teuer, umstritten und zog sich über Jahre.",
    },
    {
      type: "p",
      text: "Ab **1999** tagte der Bundestag im umgebauten **Reichstagsgebäude**. Viele Ministerien arbeiteten mit Doppelstrukturen Berlin/Bonn.",
    },
    {
      type: "p",
      text: "Quiz: Wohin zogen Parlament und Teile der Regierung? → **Von Bonn nach Berlin**. Quiz: Bundestag im Reichstag ab? → **1999**.",
    },
    {
      type: "p",
      text: "Quiz: Zeitlich? → **Schrittweise über die 1990er Jahre**.",
    },
    {
      type: "callout",
      title: "Kosten & Kritik",
      text: "Umzugskosten und Doppelstrukturen waren Streitpunkte – der Beschluss blieb.",
    },
    { type: "h2", id: "wandel", text: "Politischer Wandel" },
    {
      type: "figure",
      src: "/articles/berliner-republik/wandel.jpg",
      alt: "Politischer Wandel und Medienöffentlichkeit in Berlin",
      width: 1200,
      height: 675,
      caption: "Öffentlichkeit und Politik konzentrieren sich auf Berlin.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Mit dem Umzug veränderte sich auch die **Öffentlichkeit**: Medien, Lobby und internationale Präsenz konzentrierten sich stärker auf Berlin. Bonn blieb Standort wichtiger Behörden.",
    },
    {
      type: "p",
      text: "Innenpolitisch prägten Aufbau Ost, Haushaltslasten und Reformdebatten die 1990er und frühen 2000er Jahre – Thema der Vertiefung.",
    },
    {
      type: "p",
      text: "Quiz: Status Bonn? → **Bundesstadt**. Quiz: Was veränderte sich auch? → **Medien- und politische Öffentlichkeit**.",
    },
    {
      type: "callout",
      title: "Vertiefung",
      text: "Reformen Ost und Agenda 2010: nächster Artikel.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Reformen der 90er und 2000er](/spiel/epoche/epoche-11/artikel/reformen-90er). Folge 3: **Europa & Euro**.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **Zentrum Berlin** – **Umzug 1990er** – **1999 Reichstag**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Was bedeutet „Berliner Republik“?", a: "Bezeichnung für die Bundesrepublik nach der Einheit mit politischem Schwerpunkt in Berlin." },
    { q: "Wann zog der Bundestag nach Berlin?", a: "Ab 1999 tagte er im Reichstagsgebäude." },
    { q: "Blieb Bonn ohne Bundesfunktion?", a: "Nein; Bonn blieb Bundesstadt mit wichtigen Einrichtungen." },
    { q: "Wann begann der Weg nach Berlin politisch?", a: "Mit dem Hauptstadtbeschluss 1991." },
  ],
  sources: [
    "Bundeszentrale für politische Bildung: Berliner Republik",
    "Deutscher Bundestag: Umzug und Reichstagsgebäude",
    "Deutsche Eroberung Lexikon: Saison 11 / Berliner Republik",
  ],
  questions: [
    q("Was meint „Berliner Republik“?", ["Nur die DDR 1949–1990", "Die Bundesrepublik nach 1990 mit Zentrum Berlin", "Nur das Kaiserreich", "Nur die Weimarer Republik"], 1, "Publizistisch-historischer Begriff."),
    q("Wohin zogen Parlament und Teile der Regierung?", ["Nur nach Straßburg", "Von Bonn nach Berlin", "Nur nach Frankfurt", "Nur nach Leipzig"], 1, "Umzug der 1990er."),
    q("Ab wann tagte der Bundestag im Reichstagsgebäude?", ["1991 am Beschlusstag", "1999", "1989", "2002"], 1, "Ende der 1990er."),
    q("Welchen Status behielt Bonn?", ["Keine Bundesrolle mehr", "Bundesstadt", "Nur EU-Hauptstadt", "Nur Landeshauptstadt ohne Bund"], 1, "Wichtige Einrichtungen blieben."),
    q("Wann fiel der politische Startschuss zum Umzug?", ["Hauptstadtbeschluss 1991", "Nur 1871", "Nur 1949 ohne Debatte", "Nur 2011"], 1, "20. Juni 1991."),
    q("Was veränderte sich mit dem Umzug auch?", ["Nur das Wetter", "Medien- und politische Öffentlichkeit", "Nur die Hanseprivilegien", "Nur das Grundgesetz-Datum 1949"], 1, "Konzentration auf Berlin."),
    q("Wie verlief der Umzug zeitlich?", ["An einem Tag 1990", "Schrittweise über die 1990er Jahre", "Erst 2020", "Nur im 19. Jahrhundert"], 1, "Langer Prozess."),
    q("Was folgt als Vertiefung zu dieser Folge?", ["Nur Neandertaler", "Reformen der 90er und 2000er", "Nur Varusschlacht", "Nur Versailles 1919"], 1, "Nächster Artikel."),
  ],
  body: [
    "Die Berliner Republik bezeichnet die Bundesrepublik nach 1990 mit politischem Schwerpunkt in Berlin.",
    "Bundestag und Teile der Regierung zogen in den 1990ern von Bonn nach Berlin; Bonn blieb Bundesstadt.",
  ],
};

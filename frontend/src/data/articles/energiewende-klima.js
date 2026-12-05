import { q } from "@/data/helpers";

/** SEO long-form article: Energiewende und Klima (Saison 11 / Folge 5) */
export const ARTICLE_ENERGIEWENDE_KLIMA = {
  id: "energiewende-klima",
  episode: "e11-5",
  parent: null,
  title: "Energiewende und Klima",
  headline: "EEG, Atomausstieg und Klimapolitik im Überblick",
  summary:
    "Seit 2000 fördert das Erneuerbare-Energien-Gesetz den Ausbau erneuerbarer Energien. Atomausstieg und Klimaschutz (u. a. Paris 2015) prägen die deutsche Energie- und Umweltpolitik.",
  seo: {
    title: "Energiewende Klimapolitik Deutschland | Deutsche Eroberung",
    description:
      "EEG 2000, Atomausstieg und Pariser Klimaabkommen 2015 – faktischer Überblick zur Energiewende und Klimapolitik.",
    image: "/articles/energiewende-klima/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Was kennzeichnet Energiewende und Klimapolitik?",
    text:
      "Das Erneuerbare-Energien-Gesetz (EEG) von 2000 förderte den Ausbau von Wind, Sonne und anderen Erneuerbaren. Deutschland beschloss den Atomausstieg (beschleunigt nach Fukushima 2011). International verpflichtete sich Deutschland u. a. im Pariser Klimaabkommen 2015 zu Klimaschutzzielen.",
  },
  takeaways: [
    "EEG: Erneuerbare-Energien-Gesetz, 2000.",
    "Ziel: Ausbau erneuerbarer Energien.",
    "Atomausstieg: politische Entscheidungen; Beschleunigung nach Fukushima 2011.",
    "Pariser Klimaabkommen: 2015.",
    "Klimaschutz und Energiepreise bleiben Daueraufgaben.",
  ],
  glossary: [
    { term: "Energiewende", text: "Umbau der Energieversorgung hin zu erneuerbaren Energien und Effizienz." },
    { term: "EEG", text: "Erneuerbare-Energien-Gesetz (2000) zur Förderung erneuerbarer Energien." },
    { term: "Atomausstieg", text: "Politisch beschlossenes Ende der Kernenergienutzung in Deutschland." },
    { term: "Paris 2015", text: "Internationales Klimaabkommen mit nationalen Minderungszielen." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/energiewende-klima/hero.jpg",
      alt: "Energiewende und Klimapolitik: erneuerbare Energien im Überblick",
      width: 1200,
      height: 675,
      caption: "EEG, Atomausstieg, Paris – Stationen.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Energie und Klima gehören zu den großen Politikfeldern der Berliner Republik: **Energiewende**, **Atomausstieg**, **Klimaschutz**.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11).",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **EEG 2000 ff.**, **bpb: Energiewende** und **Paris Agreement 2015**.",
    },
    {
      type: "p",
      text: "Merkspruch: **EEG 2000** – **Erneuerbare** – **Fukushima 2011** – **Paris 2015** – **letzte AKW 2023**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **EEG 2000** ≠ **Paris 2015**. **Fukushima** ≠ Mauerfall. **Faktischer Überblick** ≠ Parteikampf.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Energie und Klima" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["EEG", "2000"],
        ["Inhalt EEG", "Förderung erneuerbarer Energien"],
        ["Fukushima", "2011; Beschleunigung des Atomausstiegs"],
        ["Paris", "Klimaabkommen 2015"],
        ["Richtung", "weniger Kohle/Kernenergie; mehr Erneuerbare"],
        ["Daueraufgabe", "Versorgungssicherheit und Klimaziele"],
      ],
    },
    {
      type: "figure",
      src: "/articles/energiewende-klima/steckbrief.jpg",
      alt: "Steckbrief Energie und Klima: EEG, Atomausstieg, Paris",
      width: 1200,
      height: 675,
      caption: "Schlüsseldaten der Energiepolitik.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Technische Details und Parteistreit bleiben hier außen vor; es zählen die Stationen.",
    },
    {
      type: "p",
      text: "Quiz: Wann EEG? → **2000**. Quiz: Was fördert es? → **Erneuerbare Energien**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **EEG 2000** · **Fukushima 2011** · **Paris 2015** · **2023 letzte AKW**.",
    },
    {
      type: "p",
      text: "Versorgungssicherheit und Klimaziele bleiben Daueraufgaben – parallel zum Ausbau.",
    },
    { type: "h2", id: "eeg", text: "EEG und erneuerbare Energien" },
    {
      type: "figure",
      src: "/articles/energiewende-klima/eeg.jpg",
      alt: "EEG und Ausbau erneuerbarer Energien",
      width: 1200,
      height: 675,
      caption: "Wind und Sonne – gefördert ab 2000.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Das **Erneuerbare-Energien-Gesetz (EEG)** von **2000** sicherte Einspeisevergütungen und beschleunigte den Ausbau von **Wind-** und **Solarenergie**. Der Anteil Erneuerbarer am Strommix stieg seither deutlich.",
    },
    {
      type: "p",
      text: "Kosten, Netze und Standortkonflikte begleiteten den Ausbau – ebenso der schrittweise **Kohleausstieg** als klimapolitisches Ziel.",
    },
    {
      type: "p",
      text: "Quiz: Was meint Energiewende? → **Umbau zu erneuerbaren Energien und Effizienz**. Quiz: Klimaziel u. a.? → **Minderung von Treibhausgasen**.",
    },
    {
      type: "callout",
      title: "Begriff",
      text: "**Energiewende** = Richtung, nicht ein einzelnes Gesetz allein.",
    },
    {
      type: "p",
      text: "Das EEG wurde mehrfach novelliert – der Start 2000 bleibt die Quiz-Jahreszahl.",
    },
    { type: "h2", id: "atom-klima", text: "Atomausstieg und Klimapolitik" },
    {
      type: "figure",
      src: "/articles/energiewende-klima/atom-klima.jpg",
      alt: "Atomausstieg und internationale Klimapolitik",
      width: 1200,
      height: 675,
      caption: "Ausstieg und Paris – parallel gedacht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Deutschland beschloss den **Ausstieg aus der Kernenergie**; nach der Katastrophe von **Fukushima 2011** wurde der Zeitplan **beschleunigt**. Die letzten Reaktoren gingen 2023 vom Netz.",
    },
    {
      type: "p",
      text: "International unterzeichnete Deutschland das **Pariser Klimaabkommen 2015**. Nationale Klimaschutzgesetze setzen Minderungsziele – Umsetzung und Zielerreichung bleiben Gegenstand öffentlicher Kontrolle.",
    },
    {
      type: "p",
      text: "Quiz: Fukushima? → **beschleunigte den Atomausstieg**. Quiz: Paris? → **2015**.",
    },
    {
      type: "p",
      text: "Quiz: Letzte Kernkraftwerke vom Netz? → **2023**. Quiz: Ton? → **Faktischer Überblick**.",
    },
    {
      type: "callout",
      title: "Darstellung",
      text: "Keine Katastrophenbilder – Stationen und Verantwortung.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Folge 6: [Außenpolitik nach 1990](/spiel/epoche/epoche-11/artikel/aussenpolitik-nach-1990).",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **EEG 2000** – **Fukushima 2011** – **Paris 2015**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann kam das EEG?", a: "Im Jahr 2000." },
    { q: "Was fördert das EEG?", a: "Den Ausbau erneuerbarer Energien." },
    { q: "Welche Katastrophe beschleunigte den Atomausstieg?", a: "Fukushima 2011." },
    { q: "Wann war das Pariser Klimaabkommen?", a: "2015." },
  ],
  sources: [
    "Erneuerbare-Energien-Gesetz (EEG), 2000 ff.",
    "Bundeszentrale für politische Bildung: Energiewende; Klimapolitik",
    "UNFCCC: Paris Agreement, 2015",
    "Deutsche Eroberung Lexikon: Saison 11 / Energiewende und Klima",
  ],
  questions: [
    q("Wann wurde das EEG beschlossen?", ["1990", "2000", "1871", "1949"], 1, "Erneuerbare-Energien-Gesetz."),
    q("Was fördert das EEG besonders?", ["Nur Kohlebergbau ohne Wandel", "Erneuerbare Energien", "Nur die D-Mark", "Nur den Limes"], 1, "Wind, Sonne u. a."),
    q("Welche Katastrophe 2011 beschleunigte den Atomausstieg?", ["Nur der Mauerfall", "Fukushima", "Nur Versailles", "Nur 1848"], 1, "Japan 2011."),
    q("Wann wurde das Pariser Klimaabkommen geschlossen?", ["1992", "2015", "2002", "1989"], 1, "Internationale Klimapolitik."),
    q("Was meint Energiewende grob?", ["Nur Rückkehr zur Dampflok 1871", "Umbau zu erneuerbaren Energien und Effizienz", "Nur den Euro", "Nur den Anwerbestopp"], 1, "Energiepolitik."),
    q("Wann gingen die letzten deutschen Kernkraftwerke vom Netz?", ["1990", "2023", "1945", "1973"], 1, "Ende der Kernkraftnutzung."),
    q("Welches Ziel gehört zur Klimapolitik?", ["Unbegrenzte Emissionen", "Minderung von Treibhausgasen", "Nur Flottenbau 1898", "Nur Hanseprivilegien"], 1, "Paris und nationale Gesetze."),
    q("Wie soll dieses Thema hier behandelt werden?", ["Nur als Parteikampf", "Als faktischer Überblick", "Nur als Werbung", "Nur ohne Jahreszahlen"], 1, "Lehrbuchton."),
  ],
  body: [
    "Das EEG 2000 förderte erneuerbare Energien; der Atomausstieg wurde nach Fukushima 2011 beschleunigt.",
    "Das Pariser Klimaabkommen 2015 rahmt die internationale Klimapolitik Deutschlands.",
  ],
};

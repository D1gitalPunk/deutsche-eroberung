import { q } from "@/data/helpers";

/** SEO long-form article: Einigungsvertrag (Saison 11 / Folge 1) */
export const ARTICLE_EINIGUNGSVERTRAG = {
  id: "einigungsvertrag",
  episode: "e11-1",
  parent: null,
  title: "Einigungsvertrag",
  headline: "31. August 1990: Vertrag über die Herstellung der Einheit Deutschlands",
  summary:
    "Der Einigungsvertrag vom 31. August 1990 regelte den Beitritt der DDR zur Bundesrepublik. Am 3. Oktober 1990 trat die Einheit in Kraft – der gesetzliche Tag der Deutschen Einheit.",
  seo: {
    title: "Einigungsvertrag 1990 | Deutsche Eroberung",
    description:
      "Einigungsvertrag vom 31. August 1990, Beitritt nach Art. 23 GG a. F. und Tag der Deutschen Einheit am 3. Oktober 1990 – Kernfakten.",
    image: "/articles/einigungsvertrag/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Was regelte der Einigungsvertrag?",
    text:
      "Der Einigungsvertrag vom 31. August 1990 zwischen Bundesrepublik und DDR regelte den Beitritt der DDR zur Bundesrepublik. Am 3. Oktober 1990 trat die Einheit in Kraft; seither ist der 3. Oktober gesetzlicher Feiertag (Tag der Deutschen Einheit).",
  },
  takeaways: [
    "Einigungsvertrag: unterzeichnet am 31. August 1990.",
    "Beitritt der DDR zur Bundesrepublik nach Art. 23 GG a. F.",
    "Inkrafttreten der Einheit: 3. Oktober 1990.",
    "3. Oktober ist der Tag der Deutschen Einheit.",
    "Außenpolitisch ergänzte der Zwei-plus-Vier-Vertrag die Einheit.",
  ],
  glossary: [
    { term: "Einigungsvertrag", text: "Vertrag vom 31. August 1990 über die Herstellung der Einheit Deutschlands." },
    { term: "Art. 23 GG a. F.", text: "Damalige Beitrittsregelung des Grundgesetzes, über die die DDR der Bundesrepublik beitrat." },
    { term: "3. Oktober 1990", text: "Tag des Inkrafttretens der Einheit; gesetzlicher Feiertag." },
    { term: "Zwei-plus-Vier-Vertrag", text: "Regelungen der äußeren Aspekte der deutschen Einheit (12. September 1990)." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach Mauerfall und Verhandlungen folgte **1990** die rechtliche Vollendung der Einheit: **Einigungsvertrag** und Beitritt am **3. Oktober**.",
    },
    {
      type: "p",
      text: "Folge 1 der [Saison Bundesrepublik heute](/spiel/epoche/epoche-11) – Anknüpfung an [Friedliche Revolution und Einheit](/spiel/epoche/epoche-10/artikel/friedliche-revolution).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Einigungsvertrag" },
    {
      type: "table",
      caption: "Daten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Unterzeichnung", "31. August 1990"],
        ["Parteien", "Bundesrepublik Deutschland und DDR"],
        ["Beitritt", "nach Art. 23 GG a. F."],
        ["Inkrafttreten", "3. Oktober 1990"],
        ["Feiertag", "Tag der Deutschen Einheit"],
        ["Äußere Aspekte", "Zwei-plus-Vier-Vertrag (12. September 1990)"],
      ],
    },
    {
      type: "p",
      text: "Der Vertrag regelte u. a. Verfassung, Verwaltung, Justiz, Eigentum und den Übergang vieler DDR-Institutionen.",
    },
    { type: "h2", id: "vertrag", text: "Inhalt und Beitritt" },
    {
      type: "p",
      text: "Am **31. August 1990** unterzeichneten Bundesrepublik und DDR den **Einigungsvertrag**. Die DDR trat der Bundesrepublik nach dem damaligen **Artikel 23** des Grundgesetzes bei.",
    },
    {
      type: "p",
      text: "Damit galt das Grundgesetz fortan auf dem Gebiet der früheren DDR. Viele Einzelregelungen betrafen den Rechtsangleich und den institutionellen Umbau.",
    },
    { type: "h2", id: "einheit", text: "3. Oktober 1990" },
    {
      type: "p",
      text: "Am **3. Oktober 1990** trat die Einheit in Kraft. Der Tag ist gesetzlicher Feiertag: **Tag der Deutschen Einheit**.",
    },
    {
      type: "p",
      text: "Die äußeren Aspekte (Grenzen, Bündniszugehörigkeit, Truppen) regelte parallel der **Zwei-plus-Vier-Vertrag** vom 12. September 1990.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Vertiefung: [Hauptstadtbeschluss](/spiel/epoche/epoche-11/artikel/hauptstadtbeschluss). Folge 2: die **Berliner Republik** und der Umzug von Bonn nach Berlin.",
    },
  ],
  faq: [
    { q: "Wann wurde der Einigungsvertrag unterzeichnet?", a: "Am 31. August 1990." },
    { q: "Wann trat die deutsche Einheit in Kraft?", a: "Am 3. Oktober 1990." },
    { q: "Wie trat die DDR der Bundesrepublik bei?", a: "Nach dem damaligen Artikel 23 des Grundgesetzes." },
    { q: "Was ist der Tag der Deutschen Einheit?", a: "Der 3. Oktober, gesetzlicher Feiertag seit 1990." },
  ],
  sources: [
    "Bundesgesetzblatt: Vertrag zwischen der Bundesrepublik Deutschland und der Deutschen Demokratischen Republik über die Herstellung der Einheit Deutschlands, 1990",
    "Bundeszentrale für politische Bildung: Deutsche Einheit",
    "Deutsche Eroberung Lexikon: Saison 11 / Einigungsvertrag",
  ],
  questions: [
    q("Wann wurde der Einigungsvertrag unterzeichnet?", ["9. November 1989", "31. August 1990", "3. Oktober 1991", "20. Juni 1991"], 1, "Vertrag BRD–DDR."),
    q("Wann trat die deutsche Einheit in Kraft?", ["9. November 1989", "3. Oktober 1990", "1. Juli 1989", "23. Mai 1949"], 1, "Tag der Deutschen Einheit."),
    q("Wie trat die DDR der Bundesrepublik bei?", ["Nur durch Volksabstimmung ohne Vertrag", "Nach Art. 23 GG a. F.", "Nur durch NATO-Beschluss", "Nur durch UN-Resolution"], 1, "Damalige Beitrittsregelung."),
    q("Wer unterzeichnete den Einigungsvertrag?", ["Nur die Vier Mächte allein", "Bundesrepublik und DDR", "Nur die EG-Kommission", "Nur der Bundestag ohne DDR"], 1, "Zwei deutsche Staaten."),
    q("Welcher Vertrag regelte die äußeren Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Maastricht-Vertrag", "Versailler Vertrag"], 1, "12. September 1990."),
    q("Was ist der 3. Oktober gesetzlich?", ["Nur ein Gedenktag ohne Feiertag", "Tag der Deutschen Einheit (Feiertag)", "Nur der Mauerfall-Tag", "Nur der Grundgesetz-Tag"], 1, "Gesetzlicher Feiertag."),
    q("Was galt nach dem Beitritt auf dem Gebiet der früheren DDR?", ["Nur DDR-Verfassung weiter", "Das Grundgesetz", "Nur Besatzungsrecht 1945", "Nur das Kaiserreich-Recht"], 1, "Verfassungsordnung der Bundesrepublik."),
    q("Wozu gehört der Einigungsvertrag in dieser Saison?", ["Nur Weimar 1919", "Folge 1: Wiedervereinigung vollendet", "Nur Kaiserreich 1871", "Nur Hanse"], 1, "Einstieg Saison 11."),
  ],
  body: [
    "Der Einigungsvertrag vom 31. August 1990 regelte den Beitritt der DDR zur Bundesrepublik.",
    "Am 3. Oktober 1990 trat die Einheit in Kraft – Tag der Deutschen Einheit.",
  ],
};

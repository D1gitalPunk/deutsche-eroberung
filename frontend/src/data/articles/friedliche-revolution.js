import { q } from "@/data/helpers";

/** SEO long-form article: Friedliche Revolution und Einheit (Saison 10) */
export const ARTICLE_FRIEDLICHE_REVOLUTION = {
  id: "friedliche-revolution",
  parent: null,
  title: "Friedliche Revolution und Einheit",
  headline: "1989/90: Leipzig, Mauerfall, Zwei-plus-Vier und 3. Oktober",
  summary:
    "Im Herbst 1989 gingen Hunderttausende auf die Straße, besonders bei den Leipziger Montagsdemonstrationen am 9. Oktober. Am 9. November 1989 fiel die Mauer. Nach dem Zwei-plus-Vier-Vertrag trat die DDR am 3. Oktober 1990 der Bundesrepublik bei.",
  seo: {
    title: "Friedliche Revolution & Einheit 1989/90 | Deutsche Eroberung",
    description:
      "Leipziger Montagsdemonstrationen, Mauerfall am 9. November 1989, Zwei-plus-Vier-Vertrag und Tag der Deutschen Einheit am 3. Oktober 1990.",
    image: "/articles/friedliche-revolution/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wie kam es zur deutschen Einheit?",
    text:
      "Im Herbst 1989 demonstrierten Hunderttausende friedlich – besonders in Leipzig am 9. Oktober. Am 9. November 1989 fiel die Berliner Mauer. Der Zwei-plus-Vier-Vertrag regelte die außenpolitischen Aspekte; am 3. Oktober 1990 trat die DDR der Bundesrepublik bei (Tag der Deutschen Einheit).",
  },
  takeaways: [
    "Die Leipziger Montagsdemonstrationen – besonders der 9. Oktober 1989 – gelten als Wendepunkt.",
    "Am 9. November 1989 fiel die Berliner Mauer nach einer missverständlichen Pressekonferenz.",
    "Der Zwei-plus-Vier-Vertrag (12. September 1990 in Moskau) regelte die außenpolitischen Aspekte der Einheit.",
    "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei – Tag der Deutschen Einheit.",
    "Die Revolution blieb weitgehend friedlich; deshalb der Name „Friedliche Revolution“.",
  ],
  glossary: [
    { term: "Montagsdemonstrationen", text: "Regelmäßige Protestzüge 1989, besonders bekannt aus Leipzig; 9. Oktober als Wendepunkt." },
    { term: "Mauerfall", text: "Öffnung der Berliner Grenzübergänge am 9. November 1989." },
    { term: "Zwei-plus-Vier-Vertrag", text: "Vertrag vom 12. September 1990 in Moskau über die außenpolitischen Aspekte der Einheit." },
    { term: "3. Oktober 1990", text: "Beitritt der DDR zur Bundesrepublik; gesetzlicher Feiertag Tag der Deutschen Einheit." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach Jahrzehnten der [Mauer](/spiel/epoche/epoche-10/artikel/mauer) endet die Teilung nicht durch Krieg, sondern durch **Protest, Öffnung und Verträge**. Dieser Artikel schließt die [Saison Teilung & Wiedervereinigung](/spiel/epoche/epoche-10).",
    },
    {
      type: "p",
      text: "Fakten zuerst: Leipzig, 9. November, Zwei-plus-Vier, 3. Oktober – ohne Pathos-Überladung.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: 1989/90" },
    {
      type: "table",
      caption: "Stationenkette",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Leipzig", "Montagsdemonstrationen; Wendepunkt 9. Oktober 1989"],
        ["Mauerfall", "9. November 1989"],
        ["Zwei-plus-Vier", "12. September 1990 in Moskau"],
        ["Einheit", "3. Oktober 1990 – Beitritt der DDR"],
        ["Feiertag", "Tag der Deutschen Einheit"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Trennung: **Mauerfall = 9. November 1989**, **Einheit = 3. Oktober 1990**.",
    },
    { type: "h2", id: "leipzig", text: "Montagsdemonstrationen in Leipzig" },
    {
      type: "p",
      text: "Im Herbst **1989** gingen **Hunderttausende** auf die Straße, besonders bei den **Leipziger Montagsdemonstrationen**. Der **9. Oktober 1989** in Leipzig gilt als **Wendepunkt**.",
    },
    {
      type: "p",
      text: "Der Protest blieb wesentlich friedlich – deshalb spricht man von der **Friedlichen Revolution**.",
    },
    { type: "h2", id: "mauerfall", text: "Mauerfall am 9. November 1989" },
    {
      type: "p",
      text: "Am **9. November 1989** fiel die Berliner Mauer. Nach einer **missverständlichen Pressekonferenz** öffneten sich die Grenzübergänge.",
    },
    {
      type: "p",
      text: "Menschen aus Ost und West begegneten sich an den Übergängen. Das Datum markiert das Ende der physischen Teilung Berlins – noch nicht die staatliche Einheit.",
    },
    { type: "h2", id: "einheit", text: "Zwei-plus-Vier und 3. Oktober 1990" },
    {
      type: "p",
      text: "Der **Zwei-plus-Vier-Vertrag** regelte die **außenpolitischen Aspekte** der Einheit. Unterzeichnet wurde er am **12. September 1990 in Moskau**.",
    },
    {
      type: "p",
      text: "Am **3. Oktober 1990** trat die DDR der Bundesrepublik bei. Seither ist der **3. Oktober** der **Tag der Deutschen Einheit**.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Potsdam und Luftbrücke über Mauerbau bis Leipzig und Einheit: Die Quest „Mauer & Einheit“ prüft genau diese Stationen – sorgfältig und faktisch.",
    },
  ],
  faq: [
    { q: "In welcher Stadt fanden die bekannten Montagsdemonstrationen statt?", a: "In Leipzig; der 9. Oktober 1989 gilt als Wendepunkt." },
    { q: "Wann fiel die Berliner Mauer?", a: "Am 9. November 1989." },
    { q: "Welcher Vertrag regelte die außenpolitischen Aspekte der Einheit?", a: "Der Zwei-plus-Vier-Vertrag (12. September 1990 in Moskau)." },
    { q: "Wann ist der Tag der Deutschen Einheit?", a: "Am 3. Oktober – Beitritt der DDR 1990." },
  ],
  sources: [
    "Kowalczuk, I.-S.: Endspiel, 2015",
    "Deutsche Eroberung Lexikon: Saison 10 / Friedliche Revolution",
  ],
  questions: [
    q("In welcher Stadt fanden die bekannten Montagsdemonstrationen statt?", ["Dresden", "Leipzig", "Rostock", "Erfurt"], 1, "Der 9. Oktober 1989 in Leipzig gilt als Wendepunkt."),
    q("Wann fiel die Berliner Mauer?", ["9. November 1989", "3. Oktober 1990", "18. März 1990", "1. Juli 1990"], 0, "Nach einer missverständlichen Pressekonferenz öffneten sich die Grenzübergänge."),
    q("Welcher Vertrag regelte die außenpolitischen Aspekte der Einheit?", ["Elysée-Vertrag", "Zwei-plus-Vier-Vertrag", "Grundlagenvertrag", "Maastricht-Vertrag"], 1, "Unterzeichnet am 12. September 1990 in Moskau."),
    q("Wann ist der Tag der Deutschen Einheit?", ["9. November", "17. Juni", "3. Oktober", "23. Mai"], 2, "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei."),
  ],
  body: [
    "Im Herbst 1989 gingen Hunderttausende auf die Straße, besonders bei den Leipziger Montagsdemonstrationen am 9. Oktober.",
    "Am 9. November 1989 fiel die Mauer. Nach dem Zwei-plus-Vier-Vertrag trat die DDR am 3. Oktober 1990 der Bundesrepublik bei.",
  ],
};

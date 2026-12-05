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
    image: "/articles/friedliche-revolution/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/friedliche-revolution/hero.jpg",
      alt: "Friedliche Revolution 1989: Protest und Hoffnung auf Einheit",
      width: 1200,
      height: 675,
      caption: "1989 – Protest statt Krieg.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach Jahrzehnten der [Mauer](/spiel/epoche/epoche-10/artikel/mauer) endet die Teilung nicht durch Krieg, sondern durch **Protest, Öffnung und Verträge**. Dieser Artikel schließt die [Saison Teilung & Wiedervereinigung](/spiel/epoche/epoche-10).",
    },
    {
      type: "p",
      text: "Fakten zuerst: Leipzig, 9. November, Zwei-plus-Vier, 3. Oktober – ohne Pathos-Überladung.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Kowalczuk, I.-S.: Endspiel (2015)** und Dokumentationen zu 1989/90.",
    },
    {
      type: "p",
      text: "Merkspruch: **Leipzig 9.10.1989** – **Mauerfall 9.11.1989** – **Zwei-plus-Vier 12.9.1990** – **Einheit 3.10.1990**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **9.11.1989** ≠ **3.10.1990**. **Leipzig** ≠ Berlin allein. **Zwei-plus-Vier** ≠ Elysée-Vertrag.",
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
      type: "figure",
      src: "/articles/friedliche-revolution/steckbrief.jpg",
      alt: "Steckbrief 1989/90: Stationen von Leipzig bis Einheit",
      width: 1200,
      height: 675,
      caption: "Stationenkette fürs Quiz.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Quiz-Trennung: **Mauerfall = 9. November 1989**, **Einheit = 3. Oktober 1990**.",
    },
    {
      type: "p",
      text: "Quiz: In welcher Stadt Montagsdemonstrationen? → **Leipzig**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **Leipzig 9.10.** · **9.11.1989** · **Zwei-plus-Vier** · **3.10.1990**.",
    },
    {
      type: "p",
      text: "Die Friedliche Revolution war ein Prozess – nicht nur ein einzelnes Datum.",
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
    {
      type: "p",
      text: "Rufe nach Reisefreiheit und Reformen wuchsen; die SED-Führung geriet unter Druck.",
    },
    {
      type: "callout",
      title: "Friedlich",
      text: "Der Name betont den Charakter: Massenprotest ohne Bürgerkrieg.",
    },
    {
      type: "p",
      text: "Andere Städte demonstrierten ebenfalls – Leipzig wurde zum Symbol.",
    },
    { type: "h2", id: "mauerfall", text: "Mauerfall am 9. November 1989" },
    {
      type: "figure",
      src: "/articles/friedliche-revolution/mauerfall.jpg",
      alt: "Mauerfall 9. November 1989: Öffnung der Grenze",
      width: 1200,
      height: 675,
      caption: "9. November 1989 – die Grenze öffnet sich.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Am **9. November 1989** fiel die Berliner Mauer. Nach einer **missverständlichen Pressekonferenz** öffneten sich die Grenzübergänge.",
    },
    {
      type: "p",
      text: "Menschen aus Ost und West begegneten sich an den Übergängen. Das Datum markiert das Ende der physischen Teilung Berlins – noch nicht die staatliche Einheit.",
    },
    {
      type: "p",
      text: "Quiz: Wann fiel die Berliner Mauer? → **9. November 1989**.",
    },
    {
      type: "callout",
      title: "Nicht Einheit",
      text: "**Mauerfall ≠ Einheit**. Die staatliche Einheit folgte am **3. Oktober 1990**.",
    },
    { type: "h2", id: "einheit", text: "Zwei-plus-Vier und 3. Oktober 1990" },
    {
      type: "figure",
      src: "/articles/friedliche-revolution/einheit.jpg",
      alt: "Zwei-plus-Vier-Vertrag und deutsche Einheit 1990",
      width: 1200,
      height: 675,
      caption: "Verträge und Beitritt – 3. Oktober 1990.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Zwei-plus-Vier-Vertrag** regelte die **außenpolitischen Aspekte** der Einheit. Unterzeichnet wurde er am **12. September 1990 in Moskau**.",
    },
    {
      type: "p",
      text: "Am **3. Oktober 1990** trat die DDR der Bundesrepublik bei. Seither ist der **3. Oktober** der **Tag der Deutschen Einheit**.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Vertrag regelte die außenpolitischen Aspekte? → **Zwei-plus-Vier-Vertrag**. Quiz: Tag der Deutschen Einheit? → **3. Oktober**.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Kanzler stand für die Neue Ostpolitik (Kontext Teilung)? → **Willy Brandt**.",
    },
    {
      type: "callout",
      title: "Zwei plus Vier",
      text: "Zwei deutsche Staaten + vier Siegermächte – außenpolitische Absicherung der Einheit.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Potsdam und Luftbrücke über Mauerbau bis Leipzig und Einheit: Die Quest „Mauer & Einheit“ prüft genau diese Stationen – sorgfältig und faktisch.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **9.11.1989** – **Zwei-plus-Vier** – **3.10.1990**. Dann: Wissen beweisen.",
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

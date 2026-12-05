import { q } from "@/data/helpers";

/** SEO long-form article: Der Bau der Berliner Mauer (Saison 10) */
export const ARTICLE_MAUER = {
  id: "mauer",
  parent: null,
  title: "Der Bau der Berliner Mauer",
  headline: "13. August 1961: Abriegelung, Todesopfer und Neue Ostpolitik",
  summary:
    "Um die Massenflucht zu stoppen, ließ die SED-Führung in der Nacht zum 13. August 1961 die Sektorengrenze abriegeln. Mindestens 140 Menschen kamen an der Berliner Mauer ums Leben. Später stand Willy Brandt für die Neue Ostpolitik.",
  seo: {
    title: "Berliner Mauer 13. August 1961 | Deutsche Eroberung",
    description:
      "Mauerbau in der Nacht zum 13. August 1961, mindestens 140 Todesopfer und Brandts Neue Ostpolitik – faktisch und sorgfältig eingeordnet.",
    image: "/articles/mauer/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
  },
  answer: {
    heading: "Wann wurde die Berliner Mauer gebaut?",
    text:
      "In der Nacht zum 13. August 1961 ließ die SED-Führung die Sektorengrenze in Berlin abriegeln, um die Massenflucht zu stoppen. An der Berliner Mauer kamen mindestens 140 Menschen ums Leben. In den 1970ern prägte Willy Brandt die Neue Ostpolitik.",
  },
  takeaways: [
    "In der Nacht zum 13. August 1961 begann der Bau der Berliner Mauer.",
    "Ziel der SED-Führung war es, die Massenflucht zu stoppen.",
    "Mindestens 140 Menschen kamen an der Mauer ums Leben.",
    "Willy Brandt stand für die Neue Ostpolitik und erhielt 1971 den Friedensnobelpreis.",
    "Die Mauer zementierte die Teilung bis zum Fall 1989.",
  ],
  glossary: [
    { term: "13. August 1961", text: "Nacht, in der die SED die Sektorengrenze in Berlin abriegeln ließ – Beginn des Mauerbaus." },
    { term: "Sektorengrenze", text: "Grenze zwischen den alliierten Sektoren in Berlin; 1961 zur Todesgrenze ausgebaut." },
    { term: "Neue Ostpolitik", text: "Entspannungspolitik unter Bundeskanzler Willy Brandt gegenüber Osteuropa und der DDR." },
    { term: "Stiftung Berliner Mauer", text: "Zentrale Erinnerungs- und Forschungsinstitution zur Geschichte der Berliner Mauer." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "figure",
      src: "/articles/mauer/hero.jpg",
      alt: "Berliner Mauer: Abriegelung und Teilung, memorial und kritisch",
      width: 1200,
      height: 675,
      caption: "1961 – die Teilung wird Beton.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Nach [Staatsgründungen](/spiel/epoche/epoche-10/artikel/besatzung) und [Luftbrücke](/spiel/epoche/epoche-10/artikel/luftbruecke) zementierte **1961** die Teilung physisch: die **Berliner Mauer**.",
    },
    {
      type: "p",
      text: "Darstellung bleibt faktisch und respektvoll gegenüber den Opfern – ohne Spektakel.",
    },
    {
      type: "p",
      text: "Vertiefend u. a. **Stiftung Berliner Mauer** und **Hertle, H.-H.: Die Berliner Mauer (2011)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **Nacht zum 13.8.1961** – **Massenflucht stoppen** – **mindestens 140 Opfer** – **Brandt Ostpolitik 1971**.",
    },
    {
      type: "p",
      text: "Quiz-Fallen: **13.8.1961** ≠ **9.11.1989**. **Mauerbau** ≠ 17. Juni 1953. **Brandt** ≠ Adenauer.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Mauerbau" },
    {
      type: "table",
      caption: "Kernfakten",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "Nacht zum 13. August 1961"],
        ["Akteur", "SED-Führung"],
        ["Ziel", "Stopp der Massenflucht"],
        ["Opfer", "mindestens 140 Todesopfer an der Berliner Mauer"],
        ["Ostpolitik", "Willy Brandt; Friedensnobelpreis 1971"],
      ],
    },
    {
      type: "figure",
      src: "/articles/mauer/steckbrief.jpg",
      alt: "Steckbrief Berliner Mauer: Abriegelung und Kernfakten",
      width: 1200,
      height: 675,
      caption: "Datum und Folgen – klar benannt.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "Quiz-Datum: **Nacht zum 13. August 1961** – nicht der 9. November.",
    },
    {
      type: "p",
      text: "Quiz: In welcher Nacht begann der Bau? → **Zum 13. August 1961**.",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: **13.8.1961** · **Massenflucht** · **≥140 Opfer** · **Ostpolitik Brandt**.",
    },
    {
      type: "p",
      text: "Die Mauer war Herrschaftsinstrument – nicht „Schutzbau“ im propagandistischen Sinn.",
    },
    { type: "h2", id: "abriegelung", text: "Nacht zum 13. August 1961" },
    {
      type: "p",
      text: "Um die **Massenflucht** zu stoppen, ließ die **SED-Führung** in der Nacht zum **13. August 1961** die **Sektorengrenze** abriegeln. Aus Draht und Absperrungen wurde rasch eine bewachte Grenze durch die Stadt.",
    },
    {
      type: "p",
      text: "Familien, Alltag und Stadt wurden getrennt. Die Mauer wurde zum Symbol der deutschen Teilung.",
    },
    {
      type: "p",
      text: "Die Fluchtbewegung vor 1961 war massiv; die Abriegelung sollte Menschen am Verlassen der DDR hindern.",
    },
    {
      type: "callout",
      title: "Sprache",
      text: "**Abriegelung** und **Massenflucht** – nicht die SED-Propagandaformel „antifaschistischer Schutzwall“.",
    },
    {
      type: "p",
      text: "Quiz: Staatspartei der DDR? → **SED**.",
    },
    { type: "h2", id: "opfer", text: "Opfer an der Mauer" },
    {
      type: "figure",
      src: "/articles/mauer/opfer.jpg",
      alt: "Gedenken an die Opfer der Berliner Mauer, memorial ohne Gewalt",
      width: 1200,
      height: 675,
      caption: "Erinnern – ohne Gewaltbilder.",
      credit: "Illustration · Deutsche Eroberung · memorial",
    },
    {
      type: "p",
      text: "**Mindestens 140 Menschen** kamen an der Berliner Mauer ums Leben. Die Zahl stammt aus der Erinnerungs- und Forschungsarbeit (u. a. Stiftung Berliner Mauer).",
    },
    {
      type: "callout",
      title: "Erinnern statt ausmalen",
      text: "Wir nennen die Opferzahl und die Verantwortung der Abriegelung. Einzelschicksale gehören in Gedenkstätten und Quellen – nicht in reißerische Spieltexte.",
    },
    {
      type: "p",
      text: "Die Mauer blieb bis 1989 Todesgrenze. Gedenken und Forschung halten die Opfer im Blick.",
    },
    { type: "h2", id: "ostpolitik", text: "Neue Ostpolitik unter Willy Brandt" },
    {
      type: "figure",
      src: "/articles/mauer/ostpolitik.jpg",
      alt: "Neue Ostpolitik: Entspannungspolitik in der Zeit der Teilung",
      width: 1200,
      height: 675,
      caption: "Ostpolitik – Annäherung unter der Teilung.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "In der Zeit der Teilung stand Bundeskanzler **Willy Brandt** für die **„Neue Ostpolitik“**. Er erhielt **1971** den **Friedensnobelpreis**.",
    },
    {
      type: "p",
      text: "Ostpolitik verändert den Umgang mit der Grenze – sie ersetzt nicht den späteren Fall der Mauer 1989.",
    },
    {
      type: "p",
      text: "Quiz: Welcher Kanzler stand für die Neue Ostpolitik? → **Willy Brandt**. Quiz: Was geschah am 17. Juni 1953? → **Volksaufstand**.",
    },
    {
      type: "callout",
      title: "Zeitachse",
      text: "**1961 Mauer** – **1970er Ostpolitik** – **1989 Fall** – nicht vermischen.",
    },
    { type: "h2", id: "weiter", text: "Ausblick auf 1989" },
    {
      type: "p",
      text: "Weiter: [Friedliche Revolution und Einheit](/spiel/epoche/epoche-10/artikel/friedliche-revolution) – Montagsdemonstrationen, Mauerfall, Zwei-plus-Vier und der 3. Oktober 1990.",
    },
    {
      type: "p",
      text: "Drei Punkte fürs Quiz: **13.8.1961** – **≥140 Opfer** – **Brandt Ostpolitik**. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Wann begann der Bau der Berliner Mauer?", a: "In der Nacht zum 13. August 1961." },
    { q: "Warum wurde die Grenze abgeriegelt?", a: "Um die Massenflucht zu stoppen." },
    { q: "Wie viele Menschen starben an der Mauer mindestens?", a: "Mindestens 140." },
    { q: "Welcher Kanzler steht für die Neue Ostpolitik?", a: "Willy Brandt; Friedensnobelpreis 1971." },
  ],
  sources: [
    "Stiftung Berliner Mauer",
    "Hertle, H.-H.: Die Berliner Mauer, 2011",
    "Deutsche Eroberung Lexikon: Saison 10 / Mauer",
  ],
  questions: [
    q("In welcher Nacht begann der Bau der Berliner Mauer?", ["Zum 13. August 1961", "Zum 1. Mai 1960", "Zum 9. November 1961", "Zum 3. Oktober 1962"], 0, "Die SED riegelte in der Nacht zum 13. August 1961 die Grenze ab."),
    q("Welcher Kanzler stand für die „Neue Ostpolitik“?", ["Helmut Schmidt", "Willy Brandt", "Helmut Kohl", "Kurt Georg Kiesinger"], 1, "Brandt erhielt 1971 den Friedensnobelpreis."),
    q("Was geschah am 17. Juni 1953 in der DDR?", ["Mauerbau", "Volksaufstand", "Gründung der Stasi", "Beitritt zum Warschauer Pakt"], 1, "Der Aufstand wurde von sowjetischen Truppen niedergeschlagen."),
    q("Wie hieß die Staatspartei der DDR?", ["KPD", "SED", "PDS", "LDPD"], 1, "Die Sozialistische Einheitspartei Deutschlands."),
  ],
  body: [
    "Um die Massenflucht zu stoppen, ließ die SED-Führung in der Nacht zum 13. August 1961 die Sektorengrenze abriegeln.",
    "Mindestens 140 Menschen kamen an der Berliner Mauer ums Leben.",
  ],
};

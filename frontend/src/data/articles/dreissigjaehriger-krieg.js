import { q } from "@/data/helpers";

/** SEO long-form article: Der Dreißigjährige Krieg (Saison 04) */
export const ARTICLE_DREISSIGJAEHRIGER_KRIEG = {
  id: "dreissigjaehriger-krieg",
  parent: null,
  title: "Der Dreißigjährige Krieg",
  headline: "1618–1648: Prager Fenstersturz, Gustav Adolf, Westfälischer Friede",
  summary:
    "Der Prager Fenstersturz 1618 löste einen Krieg aus, der sich zum europäischen Machtkampf ausweitete. Schweden unter Gustav II. Adolf und Frankreich griffen ein. In manchen Regionen starb mehr als die Hälfte der Bevölkerung. Der Westfälische Friede von Münster und Osnabrück 1648 stärkte die Reichsstände und anerkannte auch die Reformierten.",
  seo: {
    title: "Dreißigjähriger Krieg 1618–1648 | Deutsche Eroberung",
    description:
      "Prager Fenstersturz 1618, Gustav II. Adolf, Verwüstung und Westfälischer Friede in Münster und Osnabrück 1648 – Kernfakten erklärt.",
    image: "/articles/dreissigjaehriger-krieg/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Wie endete der Dreißigjährige Krieg?",
    text:
      "Der Krieg begann 1618 mit dem Prager Fenstersturz und weitete sich zum europäischen Machtkampf aus. 1648 beendete der Westfälische Friede in Münster und Osnabrück den Krieg: Die Reichsstände wurden gestärkt, die Konfessionen inklusive der Reformierten gleichberechtigt anerkannt.",
  },
  takeaways: [
    "1618 löste der Prager Fenstersturz den Krieg aus.",
    "Schweden (Gustav II. Adolf) und Frankreich griffen in den europäischen Machtkampf ein.",
    "Gustav II. Adolf fiel 1632 in der Schlacht bei Lützen.",
    "In manchen Regionen starb mehr als die Hälfte der Bevölkerung.",
    "1648 schlossen Münster und Osnabrück den Westfälischen Frieden; Reformierte wurden anerkannt.",
  ],
  glossary: [
    { term: "Prager Fenstersturz", text: "1618: Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg – Auslöser des Krieges." },
    { term: "Gustav II. Adolf", text: "Schwedischer König; griff 1630 ein und fiel 1632 bei Lützen." },
    { term: "Westfälischer Friede", text: "Friedensschluss 1648 in Münster und Osnabrück; stärkte Reichsstände und Konfessionsgleichheit inkl. Reformierte." },
    { term: "Reformierte", text: "Calvinisten; 1555 noch ausgeschlossen, 1648 reichsrechtlich anerkannt." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Nach dem [Augsburger Religionsfrieden](/spiel/epoche/epoche-04/artikel/augsburg) blieb die Konfessionsfrage spannungsgeladen – besonders wegen der ausgeschlossenen Reformierten. **1618** explodierte der Konflikt.",
    },
    {
      type: "p",
      text: "Dieser Artikel schließt die [Saison Reformation & Religionskriege](/spiel/epoche/epoche-04): vom Fenstersturz bis Westfalen.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: 1618–1648" },
    {
      type: "table",
      caption: "Kriegsdaten fürs Quiz",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Beginn", "Prager Fenstersturz 1618"],
        ["Charakter", "Europäischer Machtkampf"],
        ["Schweden", "Gustav II. Adolf ab 1630; Tod 1632 bei Lützen"],
        ["Frankreich", "Eingriff auf der Gegenseite der Habsburger"],
        ["Opfer", "In manchen Regionen mehr als die Hälfte der Bevölkerung"],
        ["Ende", "Westfälischer Friede 1648 in Münster und Osnabrück"],
      ],
    },
    {
      type: "p",
      text: "Quiz-Trennung: Auslöser = **Prager Fenstersturz** – nicht Bauernkrieg, nicht Tod Luthers.",
    },
    { type: "h2", id: "prager-fenstersturz", text: "Prager Fenstersturz 1618" },
    {
      type: "p",
      text: "Der **Prager Fenstersturz 1618** löste den Krieg aus: Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg.",
    },
    {
      type: "p",
      text: "Aus einem böhmischen Konflikt wurde rasch ein Krieg, der das Reich und Europa erfasste.",
    },
    { type: "h2", id: "europa-schweden", text: "Europäischer Krieg und Gustav II. Adolf" },
    {
      type: "p",
      text: "Der Krieg weitete sich zum **europäischen Machtkampf** aus. **Schweden** und **Frankreich** griffen ein. Der schwedische König **Gustav II. Adolf** griff **1630** ein und fiel **1632** in der Schlacht bei **Lützen**.",
    },
    {
      type: "p",
      text: "Die Verwüstung war enorm: In manchen Regionen starb **mehr als die Hälfte der Bevölkerung**.",
    },
    { type: "h2", id: "westfalen", text: "Westfälischer Friede 1648" },
    {
      type: "p",
      text: "Der **Westfälische Friede** von **Münster und Osnabrück 1648** beendete den Krieg. Die Verhandlungen liefen **1643–1648** in beiden Städten.",
    },
    {
      type: "p",
      text: "Er **stärkte die Reichsstände** und bestätigte die **Gleichberechtigung der Konfessionen inklusive der Reformierten**. Was Augsburg 1555 ausgelassen hatte, wurde hier nachgezogen.",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Luthers Thesen 1517 über Augsburg 1555 bis Westfalen 1648: Konfession und Macht bleiben verschränkt. Die Quest „Thesen & Kriege“ prüft genau diese Stationen.",
    },
  ],
  faq: [
    { q: "Welches Ereignis löste 1618 den Krieg aus?", a: "Der Prager Fenstersturz." },
    { q: "Welcher schwedische König griff 1630 ein?", a: "Gustav II. Adolf; er fiel 1632 bei Lützen." },
    { q: "Wo wurde der Westfälische Friede geschlossen?", a: "In Münster und Osnabrück." },
    { q: "Welche Konfession wurde 1648 anerkannt?", a: "Die Reformierten (Calvinisten), die 1555 noch ausgeschlossen waren." },
  ],
  sources: [
    "Schmidt, G.: Der Dreißigjährige Krieg, 2018",
    "Wilson, P.: Der Dreißigjährige Krieg, 2017",
    "Deutsche Eroberung Lexikon: Saison 04 / Dreißigjähriger Krieg",
  ],
  questions: [
    q("Welches Ereignis löste 1618 den Dreißigjährigen Krieg aus?", ["Prager Fenstersturz", "Bauernkrieg", "Reichstag zu Speyer", "Tod Luthers"], 0, "Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg."),
    q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Die Verhandlungen fanden 1643–1648 in beiden Städten statt."),
    q("Welcher schwedische König griff 1630 in den Krieg ein?", ["Karl XII.", "Gustav II. Adolf", "Christian IV.", "Erik XIV."], 1, "Gustav II. Adolf fiel 1632 in der Schlacht bei Lützen."),
    q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
  ],
  body: [
    "Der Prager Fenstersturz 1618 löste einen Krieg aus, der sich zu einem europäischen Machtkampf ausweitete. Schweden und Frankreich griffen ein.",
    "In manchen Regionen starb mehr als die Hälfte der Bevölkerung. Der Westfälische Friede von Münster und Osnabrück 1648 stärkte die Reichsstände und bestätigte die Gleichberechtigung der Konfessionen inklusive der Reformierten.",
  ],
};

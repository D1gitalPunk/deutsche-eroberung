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
    image: "/articles/dreissigjaehriger-krieg/hero.jpg",
    published: "2026-12-04",
    updated: "2026-12-05",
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
      type: "figure",
      src: "/articles/dreissigjaehriger-krieg/hero.jpg",
      alt: "Dreißigjähriger Krieg 1618–1648 von Prag bis Westfälischer Friede",
      width: 1200,
      height: 675,
      caption: "1618–1648 – Konfession und europäische Macht.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Nach dem [Augsburger Religionsfrieden](/spiel/epoche/epoche-04/artikel/augsburg) blieb die Konfessionsfrage spannungsgeladen – besonders wegen der ausgeschlossenen Reformierten. **1618** explodierte der Konflikt.",
    },
    {
      type: "p",
      text: "Dieser Artikel schließt die [Saison Reformation & Religionskriege](/spiel/epoche/epoche-04): vom Fenstersturz bis Westfalen. Quellen u. a. **Schmidt, G.: Der Dreißigjährige Krieg (2018)** und **Wilson, P. (2017)**.",
    },
    {
      type: "p",
      text: "Merkspruch: **1618 Fenstersturz** – **1630 Gustav Adolf** – **1632 Lützen** – **1648 Münster und Osnabrück**.",
    },
    {
      type: "p",
      text: "Der Krieg ist **nicht** nur deutscher Bürgerkrieg: **Schweden**, **Frankreich** und Habsburger Machtpolitik machen ihn zum **europäischen** Konflikt.",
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
    {
      type: "p",
      text: "Quiz-Fallen: **Gustav II. Adolf** ≠ Karl XII. (später) ≠ Christian IV. (Dänemark, anderer Eingriff).",
    },
    {
      type: "callout",
      title: "Für die Schule",
      text: "Vier Merker: 1618 Start · Schweden 1630 · Lützen 1632 · Westfalen 1648.",
    },
    { type: "h2", id: "prager-fenstersturz", text: "Prager Fenstersturz 1618" },
    {
      type: "figure",
      src: "/articles/dreissigjaehriger-krieg/fenstersturz.jpg",
      alt: "Prager Fenstersturz 1618: protestantische Adlige werfen kaiserliche Statthalter aus der Burg",
      width: 1200,
      height: 675,
      caption: "1618 – Auslöser in Prag.",
      credit: "Illustration · Deutsche Eroberung · keine historische Aufnahme",
    },
    {
      type: "p",
      text: "Der **Prager Fenstersturz 1618** löste den Krieg aus: Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg.",
    },
    {
      type: "p",
      text: "Quiz: Welches Ereignis 1618? → **Prager Fenstersturz** – nicht Reichstag zu Speyer, nicht Mühlberg 1547.",
    },
    {
      type: "p",
      text: "Aus einem böhmischen Konflikt wurde rasch ein Krieg, der das Reich und Europa erfasste – Konfession trifft auf **kaiserliche und ständische Macht**.",
    },
    {
      type: "p",
      text: "Die Lücke von [Augsburg 1555](/spiel/epoche/epoche-04/artikel/augsburg) – ausgeschlossene Reformierte – spielt in Böhmen eine Rolle in der Eskalation.",
    },
    { type: "h2", id: "europa-schweden", text: "Europäischer Krieg und Gustav II. Adolf" },
    {
      type: "figure",
      src: "/articles/dreissigjaehriger-krieg/schweden.jpg",
      alt: "Gustav II. Adolf und Schwedens Eingriff 1630 im Dreißigjährigen Krieg",
      width: 1200,
      height: 675,
      caption: "Schweden – Gustav II. Adolf ab 1630.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der Krieg weitete sich zum **europäischen Machtkampf** aus. **Schweden** und **Frankreich** griffen ein. Der schwedische König **Gustav II. Adolf** griff **1630** ein und fiel **1632** in der Schlacht bei **Lützen**.",
    },
    {
      type: "p",
      text: "Quiz: Schwedischer König 1630? → **Gustav II. Adolf** – er fiel **1632** bei Lützen, nicht 1618.",
    },
    {
      type: "p",
      text: "Die Verwüstung war enorm: In manchen Regionen starb **mehr als die Hälfte der Bevölkerung** – Hungersnot, Seuchen, Plünderung.",
    },
    {
      type: "p",
      text: "Frankreich kämpft **gegen** die habsburgische Übermacht – auch wenn Frankreich katholisch ist: **Machtpolitik** und Konfession sind nicht dasselbe.",
    },
    {
      type: "callout",
      title: "Nicht verwechseln",
      text: "**Bauernkrieg 1524/25** ≠ **Dreißigjähriger Krieg 1618–1648** – andere Epoche, anderer Auslöser ([Luther](/spiel/epoche/epoche-04/artikel/luther)).",
    },
    { type: "h2", id: "westfalen", text: "Westfälischer Friede 1648" },
    {
      type: "figure",
      src: "/articles/dreissigjaehriger-krieg/westfalen.jpg",
      alt: "Westfälischer Friede 1648 in Münster und Osnabrück mit Anerkennung der Reformierten",
      width: 1200,
      height: 675,
      caption: "1648 – Münster und Osnabrück.",
      credit: "Illustration · Deutsche Eroberung",
    },
    {
      type: "p",
      text: "Der **Westfälische Friede** von **Münster und Osnabrück 1648** beendete den Krieg. Die Verhandlungen liefen **1643–1648** in beiden Städten.",
    },
    {
      type: "p",
      text: "Quiz: Wo geschlossen? → **Münster und Osnabrück** – nicht Augsburg, nicht Köln und Bonn.",
    },
    {
      type: "p",
      text: "Er **stärkte die Reichsstände** und bestätigte die **Gleichberechtigung der Konfessionen inklusive der Reformierten**. Was Augsburg 1555 ausgelassen hatte, wurde hier nachgezogen.",
    },
    {
      type: "p",
      text: "Quiz: Reformierte reichsrechtlich? → Erst **1648** – beim [Augsburger Religionsfrieden](/spiel/epoche/epoche-04/artikel/augsburg) waren sie noch ausgeschlossen.",
    },
    {
      type: "callout",
      title: "Friedensschluss",
      text: "**Westfälischer Friede** endet den **Dreißigjährigen Krieg** – nicht den Schmalkaldischen Krieg (16. Jh.).",
    },
    { type: "h2", id: "weiter", text: "Bilanz der Saison" },
    {
      type: "p",
      text: "Von Luthers Thesen 1517 über Augsburg 1555 bis Westfalen 1648: Konfession und Macht bleiben verschränkt. Die Quest „Thesen & Kriege“ prüft genau diese Stationen.",
    },
    {
      type: "p",
      text: "Kritischer Anhang: [Luthers Judenschriften](/spiel/epoche/epoche-04/artikel/luther-juden) – Erinnerung und Verantwortung neben dem Reformationsnarrativ.",
    },
    {
      type: "p",
      text: "Drei Punkte: **1618 Auslöser** – **Europa und Verwüstung** – **1648 Westfalen**. Dann: Wissen beweisen.",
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
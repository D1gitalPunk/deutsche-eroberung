import { q } from "@/data/helpers";

/** SEO long-form article: Die ersten Universitäten (Saison 03 / Folge 5) */
export const ARTICLE_UNIVERSITAETEN = {
  id: "universitaeten",
  episode: "e03-5",
  parent: null,
  title: "Die ersten Universitäten",
  headline: "Universitäten: Prag, Wien, Heidelberg 1386 und Latein",
  summary:
    "Nach Prag (1348) und Wien (1365) wurde 1386 in Heidelberg die älteste Universität im heutigen Deutschland gegründet. Es folgten Köln, Erfurt und Leipzig. Studiert wurden zuerst die freien Künste – auf Latein.",
  seo: {
    title: "Erste Universitäten: Heidelberg 1386 | Deutsche Eroberung",
    description:
      "Universitätsgründungen: Prag 1348, Wien 1365, Heidelberg 1386, Köln, Erfurt, Leipzig 1409 – freie Künste und Latein als Gelehrtensprache.",
    image: "/articles/universitaeten/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Welche ist die älteste Universität im heutigen Deutschland?",
    text:
      "Heidelberg, gegründet 1386. Zuvor entstanden Prag (1348) und Wien (1365); danach Köln (1388), Erfurt (eröffnet 1392) und Leipzig (1409). Das Grundstudium waren die freien Künste auf Latein.",
  },
  takeaways: [
    "Heidelberg 1386 = älteste Universität im heutigen Deutschland.",
    "Davor: Prag 1348, Wien 1365.",
    "Danach: Köln 1388, Erfurt (eröffnet 1392), Leipzig 1409.",
    "Zuerst studierte man die freien Künste (artes liberales).",
    "Gelehrtensprache war Latein.",
  ],
  glossary: [
    { term: "Freie Künste", text: "Artes liberales – Grundstudium vor Theologie, Recht oder Medizin." },
    { term: "Heidelberg 1386", text: "Älteste Universität im heutigen Deutschland." },
    { term: "Leipzig 1409", text: "Gründung nach einem Auszug deutscher Studenten aus Prag." },
    { term: "Latein", text: "Gelehrtensprache der mittelalterlichen Universität." },
  ],
  promo: {
    products: ["chronistin-tee", "reichskarte-hoodie", "banner-poster", "kaiser-tasse"],
  },
  blocks: [
    {
      type: "p",
      text: "Neben Residenz und Handel wächst eine neue Institution: die **Universität**. Von Prag aus entsteht ein Netz von Hochschulen – auch im heutigen Deutschland.",
    },
    {
      type: "p",
      text: "Folge 5 der [Saison Spätmittelalter & Goldene Bulle](/spiel/epoche/epoche-03). Kirche und Reform: [Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz).",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: Frühe Universitäten" },
    {
      type: "table",
      caption: "Quiz-Fakten auf einen Blick",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Prag", "1348"],
        ["Wien", "1365"],
        ["Heidelberg", "1386 (älteste im heutigen Deutschland)"],
        ["Köln", "1388"],
        ["Erfurt", "Eröffnet 1392"],
        ["Leipzig", "1409"],
      ],
    },
    { type: "h2", id: "heidelberg", text: "Heidelberg 1386" },
    {
      type: "p",
      text: "**1386** wird in **Heidelberg** die älteste Universität im **heutigen Deutschland** gegründet. Prag und Wien sind älter, liegen aber nicht in den heutigen deutschen Grenzen – deshalb der Merksatz „älteste im heutigen Deutschland“.",
    },
    {
      type: "p",
      text: "Quellenpflege: Universität Heidelberg, Universitätsarchiv. Überblick: **Rüegg, W. (Hg.): Geschichte der Universität in Europa, Bd. 1 (1993)**.",
    },
    { type: "h2", id: "weitere", text: "Köln, Erfurt, Leipzig" },
    {
      type: "p",
      text: "Es folgen **Köln (1388)**, **Erfurt** (eröffnet **1392**) und **Leipzig (1409)**. Leipzig entsteht nach einem **Auszug deutscher Studenten aus Prag**.",
    },
    {
      type: "p",
      text: "Quiz: Leipzig = **1409**, nicht 1348 oder 1386. Die Reihe nach Heidelberg merken.",
    },
    { type: "h2", id: "studium", text: "Freie Künste und Latein" },
    {
      type: "p",
      text: "Studiert werden zunächst die **„freien Künste“**, danach Theologie, Recht oder Medizin – auf **Latein**. Deutsch ist nicht die Hörsaalsprache der gelehrten Welt.",
    },
    {
      type: "callout",
      title: "Reihenfolge im Studium",
      text: "Zuerst artes liberales, dann die höheren Fakultäten. Latein bleibt die gemeinsame Gelehrtensprache Europas.",
    },
    { type: "h2", id: "quellen", text: "Wie wir das wissen" },
    {
      type: "p",
      text: "Gründungsurkunden, Matrikeln und Statuten belegen Daten und Studienordnung. Die Stub-Zahlen zu Heidelberg, Köln, Erfurt und Leipzig sind die Quiz-Basis.",
    },
    { type: "h2", id: "weiter", text: "Was als Nächstes kommt" },
    {
      type: "p",
      text: "Während Universitäten lehren, ringt die Kirche um Einheit: [Das Konzil von Konstanz](/spiel/epoche/epoche-03/artikel/konstanz). Karls Prager Gründung bleibt unter [Karl IV.](/spiel/epoche/epoche-03/artikel/karl-iv).",
    },
    {
      type: "p",
      text: "Drei Punkte: Heidelberg 1386; Leipzig 1409; Latein und freie Künste. Dann: Wissen beweisen.",
    },
  ],
  faq: [
    { q: "Welche ist die älteste Universität im heutigen Deutschland?", a: "Heidelberg, gegründet 1386." },
    { q: "Wann wurde die Universität Leipzig gegründet?", a: "1409, nach einem Auszug deutscher Studenten aus Prag." },
    { q: "In welcher Sprache wurde gelehrt?", a: "Auf Latein." },
    { q: "Was studierte man zuerst?", a: "Die freien Künste." },
  ],
  sources: [
    "Universität Heidelberg, Universitätsarchiv",
    "Rüegg, W. (Hg.): Geschichte der Universität in Europa, Bd. 1, 1993",
    "Deutsche Eroberung Lexikon: Saison 03 / Folge 5",
  ],
  questions: [
    q("Welche ist die älteste Universität im heutigen Deutschland?", ["Köln", "Leipzig", "Heidelberg", "Erfurt"], 2, "Gegründet 1386."),
    q("Wann wurde die Universität Leipzig gegründet?", ["1348", "1386", "1409", "1502"], 2, "Nach einem Auszug deutscher Studenten aus Prag."),
    q("In welcher Sprache wurde an mittelalterlichen Universitäten gelehrt?", ["Deutsch", "Latein", "Griechisch", "Französisch"], 1, "Die Gelehrtensprache Europas."),
    q("Was studierte man zuerst?", ["Medizin", "Die freien Künste", "Jura", "Theologie"], 1, "Die artes liberales als Grundstudium."),
    q("Wann wurde Köln als Universität gegründet?", ["1348", "1388", "1409", "1450"], 1, "Nach Heidelberg."),
    q("Wann wurde Erfurt eröffnet?", ["1386", "1392", "1409", "1348"], 1, "Eröffnet 1392."),
    q("Welche Universität gründete Karl IV. 1348?", ["Heidelberg", "Prag", "Leipzig", "Köln"], 1, "Erste in Mitteleuropa."),
    q("Was folgte auf die freien Künste?", ["Nur Handwerk", "Theologie, Recht oder Medizin", "Nur Schiffbau", "Nur Fehde"], 1, "Höhere Fakultäten."),
  ],
  body: [
    "Nach Prag (1348) und Wien (1365) wurde 1386 in Heidelberg die älteste Universität im heutigen Deutschland gegründet. Es folgten Köln (1388), Erfurt (eröffnet 1392) und Leipzig (1409).",
    "Studiert wurden zunächst die „freien Künste“, danach Theologie, Recht oder Medizin – auf Latein.",
  ],
};

import { q } from "@/data/helpers";

/** SEO long-form article: Luthers Judenschriften – kritischer Blick (Saison 04) */
export const ARTICLE_LUTHER_JUDEN = {
  id: "luther-juden",
  parent: "luther",
  title: "Luthers Judenschriften – ein kritischer Blick",
  headline: "Luthers Judenschriften 1543: Gewaltforderungen, Missbrauch, Distanzierung",
  summary:
    "In späten Schriften wie „Von den Juden und ihren Lügen“ (1543) forderte Luther schwere Gewalt gegen Juden. Diese Texte wurden später von Antisemiten, auch im Nationalsozialismus, instrumentalisiert. Die Evangelische Kirche in Deutschland hat sich ausdrücklich davon distanziert.",
  seo: {
    title: "Luthers Judenschriften – kritischer Blick | Deutsche Eroberung",
    description:
      "Luthers Schrift „Von den Juden und ihren Lügen“ (1543), spätere Instrumentalisierung und die EKD-Distanzierung 2015 – faktisch und kritisch eingeordnet.",
    image: "/articles/luther-juden/hero.svg",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  answer: {
    heading: "Warum gehört die kritische Distanz zu Luther?",
    text:
      "Luther ist nicht nur Reformator der Thesen von 1517. In späten Schriften wie „Von den Juden und ihren Lügen“ (1543) forderte er schwere Gewalt gegen Juden. Diese Texte wurden später von Antisemiten – auch im Nationalsozialismus – instrumentalisiert. Die EKD hat sich 2015 ausdrücklich davon distanziert.",
  },
  takeaways: [
    "In späten Schriften, darunter „Von den Juden und ihren Lügen“ (1543), forderte Luther schwere Gewalt gegen Juden.",
    "Diese Schriften gehören zur dunklen Seite des Reformators und dürfen nicht verschwiegen werden.",
    "Später instrumentalisierten Antisemiten die Texte – auch im Nationalsozialismus.",
    "Die Evangelische Kirche in Deutschland hat sich ausdrücklich von diesen Schriften distanziert (Erklärung 2015).",
    "Geschichtsunterricht hält beides fest: Reformimpuls 1517 und die Verantwortung für judenfeindliche Gewalttexte.",
  ],
  glossary: [
    { term: "Von den Juden und ihren Lügen", text: "Späte Schrift Luthers von 1543 mit Forderungen nach schwerer Gewalt gegen Juden." },
    { term: "Instrumentalisierung", text: "Spätere Nutzung dieser Texte durch Antisemiten, einschließlich des Nationalsozialismus." },
    { term: "EKD", text: "Evangelische Kirche in Deutschland; 2015 ausdrückliche Distanzierung von Luthers Judenschriften." },
    { term: "Distanzierung", text: "Klare Ablehnung der Gewaltforderungen und der judenfeindlichen Inhalte dieser Schriften." },
  ],
  promo: {
    products: ["chronistin-tee", "lexikon-tote", "banner-poster", "feldzug-cap"],
  },
  blocks: [
    {
      type: "p",
      text: "Wer [Martin Luther und die 95 Thesen](/spiel/epoche/epoche-04/artikel/luther) kennt, kennt den Anstoß von 1517. Dieser Vertiefungsartikel gehört dazu – und bricht den Heldenmythos: Luther hinterließ auch **judenfeindliche Gewalttexte**.",
    },
    {
      type: "p",
      text: "Ton und Ziel: **faktisch, kritisch, ohne Verharmlosung**. Keine Detailkataloge von Gewaltakten – aber keine Auslassung der Kernaussage der Quellenlage im Stub und in der EKD-Erklärung.",
    },
    { type: "h2", id: "steckbrief", text: "Steckbrief: kritische Einordnung" },
    {
      type: "table",
      caption: "Was festgehalten werden muss",
      headers: ["Feld", "Angabe"],
      rows: [
        ["Schlüsseltext", "„Von den Juden und ihren Lügen“ (1543)"],
        ["Inhalt (Kern)", "Forderungen nach schwerer Gewalt gegen Juden"],
        ["Spätere Nutzung", "Instrumentalisierung durch Antisemiten, auch NS"],
        ["Kirche heute", "EKD-Erklärung 2015: ausdrückliche Distanzierung"],
        ["Parent", "Martin Luther und die 95 Thesen"],
      ],
    },
    {
      type: "p",
      text: "Quiz und Saison bleiben bei Reformation und Religionskriegen – dieser Artikel sichert die **ethische und historische Gegenrechnung**.",
    },
    { type: "h2", id: "schriften-1543", text: "Späte Schriften und 1543" },
    {
      type: "p",
      text: "In **späten Schriften** wie **„Von den Juden und ihren Lügen“ (1543)** forderte Luther **schwere Gewalt gegen Juden**. Das steht im Widerspruch zu jedem Bild, das Reformation nur als Freiheitsgeschichte erzählt.",
    },
    {
      type: "p",
      text: "Für den Unterricht gilt: Die Thesen von 1517 erklären nicht diese Schriften – und die Schriften löschen nicht die historische Wirkung der Reformation. Beides gehört zur Person und zur Wirkungsgeschichte.",
    },
    { type: "h2", id: "instrumentalisierung", text: "Spätere Instrumentalisierung" },
    {
      type: "p",
      text: "Diese Texte wurden später von **Antisemiten** instrumentalisiert – **auch im Nationalsozialismus**. Das macht sie nicht „nur Zitat“, sondern Teil einer gefährlichen Wirkungskette.",
    },
    {
      type: "callout",
      title: "Sorgfaltspflicht",
      text: "Wir nennen die Instrumentalisierung, ohne NS-Propaganda nachzuerzählen. Ziel ist Erinnerung und Verantwortung – nicht Sensation.",
    },
    { type: "h2", id: "distanzierung", text: "Distanzierung der EKD" },
    {
      type: "p",
      text: "Die **Evangelische Kirche in Deutschland** hat sich **ausdrücklich** von diesen Schriften distanziert. Bezugspunkt im Spiel: die **EKD-Erklärung „Martin Luther und die Juden“ (2015)**.",
    },
    {
      type: "p",
      text: "Distanzierung heißt: Die Gewaltforderungen werden nicht als „zeitbedingt entschuldbar“ stehen gelassen, sondern als Unrecht benannt.",
    },
    { type: "h2", id: "weiter", text: "Zurück zur Saisonlinie" },
    {
      type: "p",
      text: "Weiter in der Epoche: [Augsburger Religionsfrieden](/spiel/epoche/epoche-04/artikel/augsburg) und [Dreißigjähriger Krieg](/spiel/epoche/epoche-04/artikel/dreissigjaehriger-krieg). Die kritische Luther-Lektüre bleibt Voraussetzung, nicht Fußnote.",
    },
  ],
  faq: [
    { q: "Welche Schrift Luthers von 1543 ist besonders belastend?", a: "„Von den Juden und ihren Lügen“ – mit Forderungen nach schwerer Gewalt gegen Juden." },
    { q: "Wie wurden die Schriften später genutzt?", a: "Antisemiten instrumentalisierten sie, auch im Nationalsozialismus." },
    { q: "Hat sich die evangelische Kirche distanziert?", a: "Ja – die EKD in der Erklärung „Martin Luther und die Juden“ (2015)." },
    { q: "Zu welchem Parent-Artikel gehört diese Vertiefung?", a: "Zu Martin Luther und den 95 Thesen." },
  ],
  sources: [
    "EKD-Erklärung „Martin Luther und die Juden“, 2015",
    "Deutsche Eroberung Lexikon: Saison 04 / Vertiefung Luther",
  ],
  questions: [
    q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
    q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
    q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
    q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
  ],
  body: [
    "In späten Schriften wie „Von den Juden und ihren Lügen“ (1543) forderte Luther schwere Gewalt gegen Juden. Diese Texte wurden später von Antisemiten, auch im Nationalsozialismus, instrumentalisiert.",
    "Die Evangelische Kirche in Deutschland hat sich ausdrücklich von diesen Schriften distanziert.",
  ],
};

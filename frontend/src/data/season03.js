import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season03-checkpoints";
import { ARTICLE_RUDOLF } from "@/data/articles/rudolf";
import { ARTICLE_SACHSENSPIEGEL } from "@/data/articles/sachsenspiegel";
import { ARTICLE_KARL_IV } from "@/data/articles/karl-iv";
import { ARTICLE_GOLDENE_BULLE } from "@/data/articles/goldene-bulle";
import { ARTICLE_HANSE } from "@/data/articles/hanse";
import { ARTICLE_STRALSUND } from "@/data/articles/stralsund";
import { ARTICLE_PEST } from "@/data/articles/pest";
import { ARTICLE_POGROME } from "@/data/articles/pogrome";
import { ARTICLE_UNIVERSITAETEN } from "@/data/articles/universitaeten";
import { ARTICLE_KONSTANZ } from "@/data/articles/konstanz";
import { ARTICLE_GUTENBERG } from "@/data/articles/gutenberg";
import { ARTICLE_MAXIMILIAN } from "@/data/articles/maximilian";

const SEO_ARTICLES = [
  ARTICLE_RUDOLF,
  ARTICLE_SACHSENSPIEGEL,
  ARTICLE_KARL_IV,
  ARTICLE_GOLDENE_BULLE,
  ARTICLE_HANSE,
  ARTICLE_STRALSUND,
  ARTICLE_PEST,
  ARTICLE_POGROME,
  ARTICLE_UNIVERSITAETEN,
  ARTICLE_KONSTANZ,
  ARTICLE_GUTENBERG,
  ARTICLE_MAXIMILIAN,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_03 = {
  id: "epoche-03", num: "03", title: "Spätmittelalter & Goldene Bulle", period: "ca. 1250 – 1500", image: IMG.library,
  focus: "Habsburger, Goldene Bulle, Hanse, Pest, Universitäten, Buchdruck",
  overview: "Nach dem Ende der Staufer zersplitterte das Reich in viele Territorien. Die Goldene Bulle von 1356 regelte die Königswahl durch sieben Kurfürsten, die Hanse beherrschte den Handel im Norden, und die Pest veränderte die Gesellschaft tief. Universitäten, Konzilien und Gutenbergs Buchdruck führten an die Schwelle der Neuzeit.",
  episodes: [
    ep("e03-1", 1, "Rudolf von Habsburg", "1273 – 1291", "Ein Graf wird König – und gewinnt Österreich."),
    ep("e03-2", 2, "Karl IV. und die Goldene Bulle", "1346 – 1378", "Prag als Hauptstadt, sieben Kurfürsten als Wähler."),
    ep("e03-3", 3, "Die Hanse", "12. – 17. Jh.", "Kaufleute, Koggen und Kontore von London bis Nowgorod."),
    ep("e03-4", 4, "Pest und Pogrome", "1347 – 1351", "Der Schwarze Tod und die Verfolgung jüdischer Gemeinden."),
    ep("e03-5", 5, "Universitäten und Konzil von Konstanz", "1348 – 1418", "Hörsäle, Kirchenspaltung und der Tod des Jan Hus."),
    ep("e03-6", 6, "Gutenberg und Maximilian", "1450 – 1500", "Buchdruck, „letzter Ritter“ und eine Reichsreform."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Die Hanse – Macht der Kaufleute", status: "geplant" }, { title: "Gutenberg in 3 Minuten", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q03-1", episode: "e03-1", title: "Quest: Der Habsburger", status: "aktiv", questions: [
      q("Wann wurde Rudolf von Habsburg zum König gewählt?", ["1250", "1273", "1291", "1356"], 1, "Das Interregnum war damit beendet."),
      q("Woher stammten die Habsburger ursprünglich?", ["Aus Österreich", "Aus dem Südwesten des Reiches (Aargau/Schwaben)", "Aus Böhmen", "Aus Sachsen"], 1, "Die Habsburg liegt im heutigen Schweizer Kanton Aargau."),
      q("Gegen wen kämpfte Rudolf 1278 auf dem Marchfeld?", ["Ottokar II. von Böhmen", "Den Papst", "Die Hanse", "Den König von Frankreich"], 0, "Ottokar fiel in der Schlacht."),
      q("Welches Gebiet gewannen die Habsburger danach?", ["Bayern", "Österreich", "Sachsen", "Brandenburg"], 1, "Mit der Steiermark – Grundlage ihrer Macht."),
      q("Warum wählten die Fürsten Rudolf wohl?", ["Er war sehr reich", "Er schien ihnen nicht zu mächtig", "Er war Papst", "Er war Staufer"], 1, "Die Fürsten wollten ihre Rechte wahren."),
      q("Wer schrieb den Sachsenspiegel?", ["Walther von der Vogelweide", "Eike von Repgow", "Widukind", "Einhard"], 1, "Um 1220–1235."),
      q("Was war am Sachsenspiegel neu?", ["Er war auf Deutsch geschrieben", "Er war gedruckt", "Er galt in ganz Europa", "Er stammte vom Papst"], 0, "Rechtsbücher waren sonst meist lateinisch."),
      q("Was zeigen die bebilderten Handschriften des Sachsenspiegels?", ["Landkarten", "Rechtsvorstellungen der Zeit", "Kochrezepte", "Sternbilder"], 1, "Bilder erklärten das Recht."),
    ] },
    { id: "q03-2", episode: "e03-2", title: "Quest: Sieben Kurfürsten", status: "aktiv", questions: [
      q("Aus welchem Haus stammte Karl IV.?", ["Habsburg", "Luxemburg", "Wittelsbach", "Staufer"], 1, "Er war auch König von Böhmen."),
      q("Welche Universität gründete Karl IV. 1348?", ["Heidelberg", "Wien", "Prag", "Köln"], 2, "Die erste Universität Mitteleuropas."),
      q("Wann wurde die Goldene Bulle erlassen?", ["1273", "1356", "1415", "1495"], 1, "In Nürnberg und Metz."),
      q("Wie viele Kurfürsten wählten den König?", ["Drei", "Fünf", "Sieben", "Zwölf"], 2, "Drei geistliche und vier weltliche."),
      q("Welcher war ein geistlicher Kurfürst?", ["Der Erzbischof von Mainz", "Der Bischof von Bamberg", "Der Abt von Fulda", "Der Bischof von Speyer"], 0, "Dazu Köln und Trier."),
      q("Welcher Fürst gehörte NICHT zu den Kurfürsten von 1356?", ["Markgraf von Brandenburg", "Herzog von Bayern", "Pfalzgraf bei Rhein", "König von Böhmen"], 1, "Bayern erhielt erst 1623 eine Kurwürde."),
      q("Wo sollte der König gewählt werden?", ["Aachen", "Rom", "Frankfurt", "Prag"], 2, "Gekrönt wurde in Aachen."),
      q("Woher hat die Goldene Bulle ihren Namen?", ["Vom goldenen Papier", "Vom goldenen Siegel", "Vom Preis", "Vom Kaiser Gold"], 1, "Lateinisch bulla = Siegel."),
    ] },
    { id: "q03-3", episode: "e03-3", title: "Quest: Koggen & Kontore", status: "aktiv", questions: [
      q("Welche Stadt galt als „Königin der Hanse“?", ["Hamburg", "Lübeck", "Bremen", "Danzig"], 1, "Hier tagte der Hansetag."),
      q("Wann fand der erste allgemeine Hansetag statt?", ["1159", "1356", "1370", "1669"], 1, "In Lübeck."),
      q("Wie hieß das typische Schiff der Hanse?", ["Galeere", "Kogge", "Karavelle", "Drachenboot"], 1, "Ein bauchiges Segelschiff."),
      q("Wie hieß das Hansekontor in London?", ["Stalhof", "Peterhof", "Bryggen", "Fondaco"], 0, "Englisch „Steelyard“."),
      q("In welcher Stadt lag das Kontor Bryggen?", ["Brügge", "Bergen", "Riga", "Stockholm"], 1, "Heute UNESCO-Welterbe in Norwegen."),
      q("Welcher Frieden von 1370 markiert den Höhepunkt der Hanse?", ["Stralsunder Frieden", "Westfälischer Frieden", "Lübecker Frieden", "Wormser Konkordat"], 0, "Gegen König Waldemar IV. von Dänemark."),
      q("Wer war der bekannteste Anführer der Vitalienbrüder?", ["Klaus Störtebeker", "Henning Wulf", "Gödeke Michels", "Jürgen Wullenwever"], 0, "Laut Überlieferung um 1401 in Hamburg hingerichtet."),
      q("Wann fand der letzte Hansetag statt?", ["1500", "1618", "1669", "1806"], 2, "Die Hanse löste sich langsam auf."),
    ] },
    { id: "q03-4", episode: "e03-4", title: "Quest: Der Schwarze Tod", status: "aktiv", questions: [
      q("Wann erreichte die Pest das Reich?", ["1215", "1348/49", "1415", "1517"], 1, "Aus dem Mittelmeerraum kommend."),
      q("Wie viele Menschen in Europa starben etwa?", ["Ein Zehntel", "Ein Drittel", "Neun Zehntel", "Fast niemand"], 1, "Regional sehr unterschiedlich."),
      q("Was taten die Geißler?", ["Sie heilten Kranke", "Sie geißelten sich öffentlich als Buße", "Sie bauten Krankenhäuser", "Sie flohen ins Ausland"], 1, "Sie deuteten die Pest als Strafe Gottes."),
      q("Welche wirtschaftliche Folge hatte die Pest?", ["Löhne sanken stark", "Löhne stiegen, Arbeitskräfte fehlten", "Geld wurde abgeschafft", "Keine Folgen"], 1, "Viele Dörfer verödeten."),
      q("Welche Lüge wurde gegen Juden verbreitet?", ["Sie hätten die Ernte verbrannt", "Sie hätten Brunnen vergiftet", "Sie hätten Ratten gezüchtet", "Sie hätten den Papst entführt"], 1, "Eine antijüdische Verschwörungserzählung."),
      q("Was geschah in vielen Städten 1348–1350?", ["Jüdische Gemeinden wurden ermordet oder vertrieben", "Synagogen wurden neu gebaut", "Juden wurden Bürgermeister", "Es gab Friedensfeste"], 0, "Oft schon bevor die Pest die Stadt erreichte."),
      q("Was ist der Erfurter Schatz?", ["Ein Kirchenschatz", "Ein 1349 versteckter Schatz eines jüdischen Kaufmanns", "Der Schatz der Hanse", "Die Reichskleinodien"], 1, "Entdeckt 1998."),
      q("Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", ["1978", "2001", "2023", "Noch gar nicht"], 2, "Als Teil des jüdisch-mittelalterlichen Erbes Erfurts."),
    ] },
    { id: "q03-5", episode: "e03-5", title: "Quest: Hörsaal & Konzil", status: "aktiv", questions: [
      q("Welche ist die älteste Universität im heutigen Deutschland?", ["Köln", "Leipzig", "Heidelberg", "Erfurt"], 2, "Gegründet 1386."),
      q("Wann wurde die Universität Leipzig gegründet?", ["1348", "1386", "1409", "1502"], 2, "Nach einem Auszug deutscher Studenten aus Prag."),
      q("In welcher Sprache wurde an mittelalterlichen Universitäten gelehrt?", ["Deutsch", "Latein", "Griechisch", "Französisch"], 1, "Die Gelehrtensprache Europas."),
      q("Was studierte man zuerst?", ["Medizin", "Die freien Künste", "Jura", "Theologie"], 1, "Die artes liberales als Grundstudium."),
      q("Wann tagte das Konzil von Konstanz?", ["1348–1351", "1414–1418", "1517–1521", "1545–1563"], 1, "Auf Betreiben König Sigismunds."),
      q("Welches Problem löste das Konzil?", ["Den Investiturstreit", "Die Kirchenspaltung mit mehreren Päpsten", "Die Pest", "Den Hundertjährigen Krieg"], 1, "1417 wurde Martin V. gewählt."),
      q("Welcher Reformer wurde 1415 in Konstanz verbrannt?", ["Martin Luther", "Jan Hus", "John Wyclif", "Thomas Müntzer"], 1, "Trotz zugesichertem freien Geleit."),
      q("Welche Kriege folgten in Böhmen?", ["Bauernkriege", "Hussitenkriege", "Schmalkaldischer Krieg", "Rosenkriege"], 1, "Sie dauerten bis in die 1430er Jahre."),
    ] },
    { id: "q03-6", episode: "e03-6", title: "Quest: Lettern & letzter Ritter", status: "aktiv", questions: [
      q("In welcher Stadt wirkte Gutenberg?", ["Straßburg allein", "Mainz", "Nürnberg", "Köln"], 1, "Er arbeitete zeitweise auch in Straßburg."),
      q("Was erfand Gutenberg im Kern?", ["Das Papier", "Den Druck mit beweglichen Metalllettern", "Den Holzschnitt", "Die Tinte"], 1, "Dazu eine Gießtechnik für die Lettern."),
      q("Wie viele Zeilen hat eine Seite der Gutenberg-Bibel?", ["24", "36", "42", "50"], 2, "Deshalb „B42“."),
      q("In wie vielen Exemplaren wurde sie etwa gedruckt?", ["Etwa 20", "Etwa 180", "Etwa 2000", "Etwa 20.000"], 1, "Auf Papier und Pergament."),
      q("Wen heiratete Maximilian 1477?", ["Maria von Burgund", "Anna von Bretagne", "Isabella von Kastilien", "Bianca Sforza"], 0, "Er gewann reiche Gebiete in den Niederlanden."),
      q("Welchen Beinamen trägt Maximilian I.?", ["Der letzte Ritter", "Der Große", "Der Fromme", "Der Weise"], 0, "Trotz moderner Reformen."),
      q("Was verbot der Ewige Landfriede von 1495?", ["Den Buchdruck", "Die Fehde", "Den Fernhandel", "Die Königswahl"], 1, "Konflikte sollten vor Gericht gelöst werden."),
      q("Welches Gericht schuf der Wormser Reichstag 1495?", ["Reichskammergericht", "Bundesverfassungsgericht", "Femegericht", "Reichshofrat"], 0, "Später mit Sitz in Speyer, dann Wetzlar."),
    ] },
  ],
};

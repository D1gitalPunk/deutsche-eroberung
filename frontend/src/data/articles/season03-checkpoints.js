import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-03 long article. Questions reuse the article's existing eight. */
export const SEASON_03_CHECKPOINTS = {
  rudolf: [
    step("steckbrief", "Steckbrief und Wahl", ["steckbrief", "wahl-1273"], [
      q("Wann wurde Rudolf von Habsburg zum König gewählt?", ["1250", "1273", "1291", "1356"], 1, "Das Interregnum war damit beendet."),
      q("Woher stammten die Habsburger ursprünglich?", ["Aus Österreich", "Aus dem Südwesten des Reiches (Aargau/Schwaben)", "Aus Böhmen", "Aus Sachsen"], 1, "Die Habsburg liegt im heutigen Schweizer Kanton Aargau."),
      q("Warum wählten die Fürsten Rudolf wohl?", ["Er war sehr reich", "Er schien ihnen nicht zu mächtig", "Er war Papst", "Er war Staufer"], 1, "Die Fürsten wollten ihre Rechte wahren."),
    ]),
    step("marchfeld", "Marchfeld", ["marchfeld"], [
      q("Gegen wen kämpfte Rudolf 1278 auf dem Marchfeld?", ["Ottokar II. von Böhmen", "Den Papst", "Die Hanse", "Den König von Frankreich"], 0, "Ottokar fiel in der Schlacht."),
      q("Wo lag das Marchfeld?", ["Bei Dürnkrut", "Bei Aachen", "Bei Lübeck", "Bei Speyer"], 0, "Schlachtort 1278."),
    ]),
    step("oesterreich", "Österreich und Quellen", ["oesterreich", "quellen"], [
      q("Welches Gebiet gewannen die Habsburger danach?", ["Bayern", "Österreich", "Sachsen", "Brandenburg"], 1, "Mit der Steiermark – Grundlage ihrer Macht."),
      q("Was beendete die Königswahl von 1273?", ["Die Hanse", "Das Interregnum", "Die Pest", "Den Investiturstreit"], 1, "Die Zeit ohne allgemein anerkannten König."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Bis wann war Rudolf König?", ["1273", "1278", "1291", "1356"], 2, "Regierungszeit 1273–1291."),
    ]),
  ],
  sachsenspiegel: [
    step("steckbrief", "Steckbrief und Eike", ["steckbrief", "eike"], [
      q("Wer schrieb den Sachsenspiegel?", ["Walther von der Vogelweide", "Eike von Repgow", "Widukind", "Einhard"], 1, "Um 1220–1235."),
      q("Wann entstand der Sachsenspiegel etwa?", ["Um 800", "Um 1220–1235", "Um 1450", "Um 1517"], 1, "Im 13. Jahrhundert."),
    ]),
    step("deutsch", "Deutsche Sprache", ["deutsch"], [
      q("Was war am Sachsenspiegel neu?", ["Er war auf Deutsch geschrieben", "Er war gedruckt", "Er galt in ganz Europa", "Er stammte vom Papst"], 0, "Rechtsbücher waren sonst meist lateinisch."),
      q("In welcher Sprache waren Rechtsbücher sonst meist verfasst?", ["Deutsch", "Latein", "Griechisch", "Französisch"], 1, "Der Sachsenspiegel weicht davon ab."),
    ]),
    step("handschriften", "Handschriften und Nachwirkung", ["handschriften", "nachwirkung"], [
      q("Was zeigen die bebilderten Handschriften des Sachsenspiegels?", ["Landkarten", "Rechtsvorstellungen der Zeit", "Kochrezepte", "Sternbilder"], 1, "Bilder erklärten das Recht."),
      q("Was zeichnete Eike von Repgow auf?", ["Kirchenrecht aus Rom", "Sächsisches Gewohnheitsrecht", "Hanseordnungen", "Die Goldene Bulle"], 1, "Geltendes Recht in Sachsen."),
      q("Wie lange wirkte der Sachsenspiegel in Teilen nach?", ["Nur ein Jahr", "Bis ins 19. Jahrhundert", "Nur bis 1273", "Gar nicht"], 1, "Lange Rechtsnachwirkung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Karl IV.", "Rudolf I. von Habsburg", "Gutenberg", "Die Hanse"], 1, "Vertiefung von Folge 1."),
    ]),
  ],
  "karl-iv": [
    step("steckbrief", "Steckbrief und Prag", ["steckbrief", "prag"], [
      q("Aus welchem Haus stammte Karl IV.?", ["Habsburg", "Luxemburg", "Wittelsbach", "Staufer"], 1, "Er war auch König von Böhmen."),
      q("Was machte Karl IV. aus Prag?", ["Nur eine Festung", "Seine Residenz", "Ein Hansekontor", "Den Sitz des Papstes"], 1, "Zentrum seiner Herrschaft."),
    ]),
    step("universitaet", "Universität 1348", ["universitaet"], [
      q("Welche Universität gründete Karl IV. 1348?", ["Heidelberg", "Wien", "Prag", "Köln"], 2, "Die erste Universität Mitteleuropas."),
      q("War Karl IV. auch König von Böhmen?", ["Nein", "Ja", "Nur von Frankreich", "Nur von Polen"], 1, "Doppelrolle Luxemburg/Böhmen."),
    ]),
    step("bauten", "Bauten und Quellen", ["bauten", "quellen"], [
      q("Wozu diente die Burg Karlštejn?", ["Als Universität", "Als Aufbewahrungsort der Reichskleinodien", "Als Hansetag", "Als Synagoge"], 1, "Herrschaftszeichen des Reiches."),
      q("Welche Brücke gehört zu Karls Prag?", ["Glienicker Brücke", "Karlsbrücke", "Kettenbrücke", "Rialto"], 1, "Unter ihm entstanden."),
      q("Was entstand unter Karl IV. in Prag zusätzlich?", ["Die Prager Neustadt", "Der Speyerer Dom", "Der Stalhof", "Das Reichskammergericht"], 0, "Stadtausbau unter Karl."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welches Gesetz von 1356 gehört in seine Zeit?", ["Wormser Konkordat", "Goldene Bulle", "Westfälischer Friede", "Augsburger Religionsfriede"], 1, "Vertiefung im Artikel Goldene Bulle."),
    ]),
  ],
  "goldene-bulle": [
    step("steckbrief", "Steckbrief und Kurfürsten", ["steckbrief", "kurfuersten"], [
      q("Wann wurde die Goldene Bulle erlassen?", ["1273", "1356", "1415", "1495"], 1, "In Nürnberg und Metz."),
      q("Wie viele Kurfürsten wählten den König?", ["Drei", "Fünf", "Sieben", "Zwölf"], 2, "Drei geistliche und vier weltliche."),
      q("Welcher war ein geistlicher Kurfürst?", ["Der Erzbischof von Mainz", "Der Bischof von Bamberg", "Der Abt von Fulda", "Der Bischof von Speyer"], 0, "Dazu Köln und Trier."),
    ]),
    step("wahl", "Wahl und Krönung", ["wahl-kroenung"], [
      q("Welcher Fürst gehörte NICHT zu den Kurfürsten von 1356?", ["Markgraf von Brandenburg", "Herzog von Bayern", "Pfalzgraf bei Rhein", "König von Böhmen"], 1, "Bayern erhielt erst 1623 eine Kurwürde."),
      q("Wo sollte der König gewählt werden?", ["Aachen", "Rom", "Frankfurt", "Prag"], 2, "Gekrönt wurde in Aachen."),
    ]),
    step("name", "Name und Quellen", ["name-unesco", "quellen"], [
      q("Woher hat die Goldene Bulle ihren Namen?", ["Vom goldenen Papier", "Vom goldenen Siegel", "Vom Preis", "Vom Kaiser Gold"], 1, "Lateinisch bulla = Siegel."),
      q("Wo wurde die Goldene Bulle 1356 erlassen?", ["Nur in Rom", "In Nürnberg und Metz", "Nur in Prag", "In Lübeck"], 1, "Zwei Erlassungsorte."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Seit wann gehört sie zum UNESCO-Weltdokumentenerbe?", ["1978", "2001", "2013", "2023"], 2, "Weltdokumentenerbe."),
    ]),
  ],
  hanse: [
    step("steckbrief", "Steckbrief und Lübeck", ["steckbrief", "luebeck"], [
      q("Welche Stadt galt als „Königin der Hanse“?", ["Hamburg", "Lübeck", "Bremen", "Danzig"], 1, "Hier tagte der Hansetag."),
      q("Wann fand der erste allgemeine Hansetag statt?", ["1159", "1356", "1370", "1669"], 1, "In Lübeck."),
      q("Was war die Hanse vor allem?", ["Ein Territorialstaat", "Ein Bund von Kaufleuten und Städten", "Ein Bistum", "Ein Ritterorden"], 1, "Zusammenschluss, kein Flächenreich."),
    ]),
    step("kontore", "Kontore", ["kontore"], [
      q("Wie hieß das Hansekontor in London?", ["Stalhof", "Peterhof", "Bryggen", "Fondaco"], 0, "Englisch „Steelyard“."),
      q("In welcher Stadt lag das Kontor Bryggen?", ["Brügge", "Bergen", "Riga", "Stockholm"], 1, "Heute UNESCO-Welterbe in Norwegen."),
      q("Wo lag der Peterhof?", ["London", "Nowgorod", "Aachen", "Prag"], 1, "Kontor im Osten."),
    ]),
    step("kogge", "Kogge und Quellen", ["kogge", "quellen"], [
      q("Wie hieß das typische Schiff der Hanse?", ["Galeere", "Kogge", "Karavelle", "Drachenboot"], 1, "Ein bauchiges Segelschiff."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wie viele Städte umfasste die Hanse später etwa?", ["Etwa 20", "Fast 200", "Etwa 2000", "Nur Lübeck"], 1, "Nord- und Ostseeraum."),
    ]),
  ],
  stralsund: [
    step("steckbrief", "Steckbrief und Frieden", ["steckbrief", "frieden-1370"], [
      q("Welcher Frieden von 1370 markiert den Höhepunkt der Hanse?", ["Stralsunder Frieden", "Westfälischer Frieden", "Lübecker Frieden", "Wormser Konkordat"], 0, "Gegen König Waldemar IV. von Dänemark."),
      q("Gegen welchen König kämpfte die Hanse vor 1370?", ["Waldemar IV. von Dänemark", "Karl IV.", "Rudolf von Habsburg", "Maximilian I."], 0, "Dänischer Gegner."),
      q("Was bedeutet der Stralsunder Frieden für die Hanse?", ["Ihren Untergang", "Den Höhepunkt ihrer Macht", "Den Beginn der Pest", "Die Goldene Bulle"], 1, "1370."),
    ]),
    step("stoertebeker", "Vitalienbrüder", ["stoertebeker"], [
      q("Wer war der bekannteste Anführer der Vitalienbrüder?", ["Klaus Störtebeker", "Henning Wulf", "Gödeke Michels", "Jürgen Wullenwever"], 0, "Laut Überlieferung um 1401 in Hamburg hingerichtet."),
      q("Was bedrohten die Vitalienbrüder?", ["Den Handel", "Nur Klöster", "Nur Universitäten", "Nur den Papst"], 0, "Seeräuberei."),
      q("Wo wurde Störtebeker der Überlieferung nach hingerichtet?", ["Lübeck", "Hamburg", "Bergen", "Nowgorod"], 1, "Um 1401."),
    ]),
    step("ende", "Ende und Quellen", ["ende-1669", "quellen"], [
      q("Wann fand der letzte Hansetag statt?", ["1500", "1618", "1669", "1806"], 2, "Die Hanse löste sich langsam auf."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Die Hanse", "Gutenberg", "Karl IV.", "Pest"], 0, "Vertiefung von Folge 3."),
    ]),
  ],
  pest: [
    step("steckbrief", "Steckbrief und Ankunft", ["steckbrief", "ankunft"], [
      q("Wann erreichte die Pest das Reich?", ["1215", "1348/49", "1415", "1517"], 1, "Aus dem Mittelmeerraum kommend."),
      q("Wie viele Menschen in Europa starben etwa?", ["Ein Zehntel", "Ein Drittel", "Neun Zehntel", "Fast niemand"], 1, "Regional sehr unterschiedlich."),
      q("Woher kam die Pest ins Reich?", ["Aus dem Mittelmeerraum", "Aus Amerika", "Aus Island allein", "Aus Japan"], 0, "Ausbreitungsweg."),
    ]),
    step("geissler", "Geißler", ["geissler"], [
      q("Was taten die Geißler?", ["Sie heilten Kranke", "Sie geißelten sich öffentlich als Buße", "Sie bauten Krankenhäuser", "Sie flohen ins Ausland"], 1, "Sie deuteten die Pest als Strafe Gottes."),
      q("Wie nennt man die große Pestwelle oft?", ["Schwarzer Tod", "Goldene Bulle", "Interregnum", "Hanse"], 0, "1347–1351."),
    ]),
    step("folgen", "Folgen und Quellen", ["folgen", "quellen"], [
      q("Welche wirtschaftliche Folge hatte die Pest?", ["Löhne sanken stark", "Löhne stiegen, Arbeitskräfte fehlten", "Geld wurde abgeschafft", "Keine Folgen"], 1, "Viele Dörfer verödeten."),
      q("Was geschah mit manchen Dörfern?", ["Sie wurden Hansestädte", "Sie verödeten", "Sie wurden Universitäten", "Sie wurden Kurfürstentümer"], 1, "Demographische Katastrophe."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welches Thema vertieft die Gewalt gegen Juden in der Pestzeit?", ["Gutenberg", "Pestpogrome", "Sachsenspiegel", "Karlštejn"], 1, "Folgeartikel."),
    ]),
  ],
  pogrome: [
    step("steckbrief", "Steckbrief und Brunnenlüge", ["steckbrief", "brunnenluege"], [
      q("Welche Lüge wurde gegen Juden verbreitet?", ["Sie hätten die Ernte verbrannt", "Sie hätten Brunnen vergiftet", "Sie hätten Ratten gezüchtet", "Sie hätten den Papst entführt"], 1, "Eine antijüdische Verschwörungserzählung."),
      q("Was geschah in vielen Städten 1348–1350?", ["Jüdische Gemeinden wurden ermordet oder vertrieben", "Synagogen wurden neu gebaut", "Juden wurden Bürgermeister", "Es gab Friedensfeste"], 0, "Oft schon bevor die Pest die Stadt erreichte."),
    ]),
    step("staedte", "Städte", ["staedte"], [
      q("Welche Städte waren u. a. Schauplatz der Pogrome?", ["Straßburg, Erfurt, Mainz, Köln", "Nur Rom", "Nur Lübeck", "Nur Wien"], 0, "Zahlreiche Städte."),
      q("Wann geschah die Gewalt oft relativ zur Pest?", ["Erst Jahre danach", "Oft bevor die Pest die Stadt erreichte", "Nur im 16. Jahrhundert", "Nie"], 1, "Hetze und Angst."),
    ]),
    step("erfurt", "Erfurt und Quellen", ["erfurt", "quellen"], [
      q("Was ist der Erfurter Schatz?", ["Ein Kirchenschatz", "Ein 1349 versteckter Schatz eines jüdischen Kaufmanns", "Der Schatz der Hanse", "Die Reichskleinodien"], 1, "Entdeckt 1998."),
      q("Seit wann ist die Alte Synagoge Erfurt UNESCO-Welterbe?", ["1978", "2001", "2023", "Noch gar nicht"], 2, "Als Teil des jüdisch-mittelalterlichen Erbes Erfurts."),
      q("Wann wurde der Erfurter Schatz entdeckt?", ["1349", "1998", "2023", "1450"], 1, "Archäologischer Fund."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Der Schwarze Tod", "Gutenberg", "Hanse", "Goldene Bulle"], 0, "Vertiefung von Folge 4."),
    ]),
  ],
  universitaeten: [
    step("steckbrief", "Steckbrief und Heidelberg", ["steckbrief", "heidelberg"], [
      q("Welche ist die älteste Universität im heutigen Deutschland?", ["Köln", "Leipzig", "Heidelberg", "Erfurt"], 2, "Gegründet 1386."),
      q("Welche Universität gründete Karl IV. 1348?", ["Heidelberg", "Prag", "Leipzig", "Köln"], 1, "Erste in Mitteleuropa."),
    ]),
    step("weitere", "Weitere Gründungen", ["weitere"], [
      q("Wann wurde die Universität Leipzig gegründet?", ["1348", "1386", "1409", "1502"], 2, "Nach einem Auszug deutscher Studenten aus Prag."),
      q("Wann wurde Köln als Universität gegründet?", ["1348", "1388", "1409", "1450"], 1, "Nach Heidelberg."),
      q("Wann wurde Erfurt eröffnet?", ["1386", "1392", "1409", "1348"], 1, "Eröffnet 1392."),
    ]),
    step("studium", "Studium und Quellen", ["studium", "quellen"], [
      q("In welcher Sprache wurde an mittelalterlichen Universitäten gelehrt?", ["Deutsch", "Latein", "Griechisch", "Französisch"], 1, "Die Gelehrtensprache Europas."),
      q("Was studierte man zuerst?", ["Medizin", "Die freien Künste", "Jura", "Theologie"], 1, "Die artes liberales als Grundstudium."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte auf die freien Künste?", ["Nur Handwerk", "Theologie, Recht oder Medizin", "Nur Schiffbau", "Nur Fehde"], 1, "Höhere Fakultäten."),
    ]),
  ],
  konstanz: [
    step("steckbrief", "Steckbrief und Krise", ["steckbrief", "drei-paepste"], [
      q("Wann tagte das Konzil von Konstanz?", ["1348–1351", "1414–1418", "1517–1521", "1545–1563"], 1, "Auf Betreiben König Sigismunds."),
      q("Welches Problem löste das Konzil?", ["Den Investiturstreit", "Die Kirchenspaltung mit mehreren Päpsten", "Die Pest", "Den Hundertjährigen Krieg"], 1, "1417 wurde Martin V. gewählt."),
      q("Auf wessen Betreiben trat das Konzil zusammen?", ["König Sigismund", "Karl IV.", "Rudolf von Habsburg", "Gutenberg"], 0, "Römisch-deutscher König."),
    ]),
    step("martin", "Martin V.", ["martin-v"], [
      q("Wer wurde 1417 zum allgemein anerkannten Papst gewählt?", ["Martin V.", "Leo X.", "Gregor VII.", "Johannes XII."], 0, "Ende der Spaltung."),
    ]),
    step("hus", "Hus und Quellen", ["hus", "quellen"], [
      q("Welcher Reformer wurde 1415 in Konstanz verbrannt?", ["Martin Luther", "Jan Hus", "John Wyclif", "Thomas Müntzer"], 1, "Trotz zugesichertem freien Geleit."),
      q("Welche Kriege folgten in Böhmen?", ["Bauernkriege", "Hussitenkriege", "Schmalkaldischer Krieg", "Rosenkriege"], 1, "Sie dauerten bis in die 1430er Jahre."),
      q("Was war Jan Hus trotz Geleit vorgeworfen worden?", ["Ketzerei", "Piraterie", "Brunnenvergiftung", "Fehde"], 0, "Als Ketzer verbrannt."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Bis wann dauerten die Hussitenkriege etwa?", ["Bis in die 1430er Jahre", "Bis 1356", "Bis 1273", "Bis 1495"], 0, "Nachwirkungen in Böhmen."),
    ]),
  ],
  gutenberg: [
    step("steckbrief", "Steckbrief und Lettern", ["steckbrief", "lettern"], [
      q("In welcher Stadt wirkte Gutenberg?", ["Straßburg allein", "Mainz", "Nürnberg", "Köln"], 1, "Er arbeitete zeitweise auch in Straßburg."),
      q("Was erfand Gutenberg im Kern?", ["Das Papier", "Den Druck mit beweglichen Metalllettern", "Den Holzschnitt", "Die Tinte"], 1, "Dazu eine Gießtechnik für die Lettern."),
    ]),
    step("bibel", "Die Gutenberg-Bibel", ["bibel"], [
      q("Wie viele Zeilen hat eine Seite der Gutenberg-Bibel?", ["24", "36", "42", "50"], 2, "Deshalb „B42“."),
      q("In wie vielen Exemplaren wurde sie etwa gedruckt?", ["Etwa 20", "Etwa 180", "Etwa 2000", "Etwa 20.000"], 1, "Auf Papier und Pergament."),
      q("Wann war die Gutenberg-Bibel etwa fertig?", ["Um 1356", "Um 1454", "Um 1517", "Um 1273"], 1, "Mitte des 15. Jahrhunderts."),
      q("Wie nennt man die Gutenberg-Bibel kurz?", ["B42", "B24", "GB1", "Vulgata-App"], 0, "42 Zeilen pro Seite."),
    ]),
    step("verbreitung", "Verbreitung und Quellen", ["verbreitung", "quellen"], [
      q("In wie vielen Städten gab es um 1500 Druckereien?", ["Etwa 25", "Rund 250", "Etwa 2500", "Nur in Mainz"], 1, "Schnelle Ausbreitung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wofür war der Buchdruck eine Voraussetzung?", ["Für die Hanse allein", "Für die schnelle Ausbreitung der Reformation", "Für die Pest", "Für die Goldene Bulle"], 1, "Medienrevolution."),
    ]),
  ],
  maximilian: [
    step("steckbrief", "Steckbrief und Burgund", ["steckbrief", "burgund"], [
      q("Wen heiratete Maximilian 1477?", ["Maria von Burgund", "Anna von Bretagne", "Isabella von Kastilien", "Bianca Sforza"], 0, "Er gewann reiche Gebiete in den Niederlanden."),
      q("Welchen Beinamen trägt Maximilian I.?", ["Der letzte Ritter", "Der Große", "Der Fromme", "Der Weise"], 0, "Trotz moderner Reformen."),
      q("Welche Gebiete gewann Maximilian durch die Burgunderheirat?", ["Reiche Gebiete in den Niederlanden", "Nur Sachsen", "Nur Böhmen", "Nur Brandenburg"], 0, "1477."),
    ]),
    step("landfriede", "Landfriede", ["landfriede"], [
      q("Was verbot der Ewige Landfriede von 1495?", ["Den Buchdruck", "Die Fehde", "Den Fernhandel", "Die Königswahl"], 1, "Konflikte sollten vor Gericht gelöst werden."),
      q("Wann tagte der Wormser Reichstag mit Landfriede und Gericht?", ["1356", "1415", "1495", "1517"], 2, "Reichsreform."),
    ]),
    step("gericht", "Gericht und Reichsname", ["gericht", "name-reich"], [
      q("Welches Gericht schuf der Wormser Reichstag 1495?", ["Reichskammergericht", "Bundesverfassungsgericht", "Femegericht", "Reichshofrat"], 0, "Später mit Sitz in Speyer, dann Wetzlar."),
      q("Welche Bezeichnung kam um diese Zeit auf?", ["Heiliges Römisches Reich Deutscher Nation", "Deutscher Bund", "Europäische Union", "Hansebund"], 0, "Selbstbeschreibung des Reiches."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was förderte Maximilian neben dem Ritterideal auch?", ["Moderne Kriegsführung und die Post", "Nur die Pest", "Nur die Geißler", "Nur die Vitalienbrüder"], 0, "Beiname trotz Reformen."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_03_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}

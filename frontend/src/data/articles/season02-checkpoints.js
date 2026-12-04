import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-02 long article. Questions reuse the article's existing eight. */
export const SEASON_02_CHECKPOINTS = {
  "heinrich-i": [
    step("steckbrief", "Steckbrief und Erhebung", ["steckbrief", "erhebung"], [
      q("Wo wurde Heinrich I. 919 zum König erhoben?", ["Aachen", "Fritzlar", "Magdeburg", "Mainz"], 1, "In Fritzlar in Nordhessen."),
      q("Worauf verzichtete Heinrich I. bei seiner Erhebung?", ["Auf die Krone", "Auf die kirchliche Salbung", "Auf das Herzogtum Sachsen", "Auf ein Heer"], 1, "Er wollte sich nicht an die Kirche binden."),
    ]),
    step("ungaren", "Ungarn und Burgen", ["ungaren", "riade"], [
      q("Wie band Heinrich I. die Herzöge an sich?", ["Nur durch Salbung", "Durch Freundschaftsbündnisse", "Durch die Hanse", "Durch byzantinische Titel"], 1, "Persönliche Absprachen statt nur kirchlicher Bindung."),
      q("Wo besiegte Heinrich I. 933 die Ungarn?", ["Lechfeld", "Riade", "Pressburg", "Merseburg"], 1, "Ein erster großer Erfolg gegen die Reiterheere."),
      q("Was baute Heinrich gegen die Ungarn aus?", ["Eine Flotte", "Burgen", "Die Hanse", "Den Limes"], 1, "Nach einem Waffenstillstand und zur Abwehr."),
    ]),
    step("quellen", "Quellen", ["quellen"], [
      q("Welchem Stamm entstammte Heinrich I.?", ["Franken", "Sachsen", "Bayern", "Schwaben"], 1, "Er war Sachsenherzog – der erste Sachse auf dem Thron."),
      q("Welche Quelle berichtet besonders über Heinrich I.?", ["Tacitus", "Widukind von Corvey", "Gregor von Tours", "Einhard"], 1, "Die Sachsengeschichte."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Welcher Ungarnsieg gehört zu Otto dem Großen – nicht zu Heinrich?", ["Riade 933", "Lechfeld 955", "Legnano 1176", "Bouvines 1214"], 1, "Riade = Heinrich; Lechfeld = Otto."),
    ]),
  ],
  "otto-grosse": [
    step("steckbrief", "Steckbrief und Aachen", ["steckbrief", "aachen"], [
      q("Wo wurde Otto I. 936 gekrönt?", ["Rom", "Aachen", "Frankfurt", "Quedlinburg"], 1, "In der Pfalzkapelle Karls des Großen."),
      q("Wann wurde Otto I. in Rom zum Kaiser gekrönt?", ["800", "936", "962", "1024"], 2, "Am 2. Februar 962 durch Papst Johannes XII."),
    ]),
    step("lechfeld", "Lechfeld", ["lechfeld"], [
      q("Welche Schlacht beendete 955 die ungarischen Streifzüge?", ["Lechfeld", "Riade", "Legnano", "Bouvines"], 0, "Bei Augsburg; die Ungarn wurden danach im Karpatenbecken sesshaft."),
      q("Was geschah nach dem Lechfeld mit den Ungarn?", ["Sie eroberten Rom", "Sie wurden im Karpatenbecken sesshaft", "Sie gründeten die Hanse", "Sie wurden Ottonen"], 1, "Die großen Streifzüge endeten."),
    ]),
    step("kaiser", "Kaiser und Magdeburg", ["kaiser", "magdeburg"], [
      q("Welcher Papst krönte Otto 962?", ["Leo III.", "Johannes XII.", "Gregor VII.", "Calixt II."], 1, "In Rom am 2. Februar 962."),
      q("Welches Erzbistum gründete Otto 968?", ["Hamburg", "Magdeburg", "Bamberg", "Prag"], 1, "Magdeburg wurde Zentrum der Ostmission."),
      q("Worauf stützten sich die Ottonen besonders?", ["Auf Städte", "Auf Bischöfe und Reichsäbte", "Auf Söldner", "Auf die Hanse"], 1, "Das sogenannte Reichskirchensystem."),
    ]),
    step("weiter", "Tod und Ausblick", ["weiter"], [
      q("Wo starb Otto I. 973?", ["Aachen", "Rom", "Memleben", "Magdeburg"], 2, "In Memleben."),
    ]),
  ],
  reichskirche: [
    step("steckbrief", "Steckbrief und Ausstattung", ["steckbrief", "ausstattung"], [
      q("Worauf stützten sich die Ottonen besonders?", ["Auf Städte", "Auf Bischöfe und Reichsäbte", "Auf Söldner", "Auf die Hanse"], 1, "Das sogenannte Reichskirchensystem."),
      q("Womit statteten die Ottonen Bischöfe und Reichsäbte aus?", ["Nur mit Titeln", "Mit Land und Rechten", "Nur mit Schiffen", "Nur mit Runen"], 1, "Politische und wirtschaftliche Ausstattung."),
    ]),
    step("nicht-vererbbar", "Nicht-Vererblichkeit", ["nicht-vererbbar"], [
      q("Warum blieben diese Güter dem König verbunden?", ["Weil Städte fehlten", "Weil geistliche Ämter nicht vererbt wurden", "Weil Rom sie kaufte", "Weil es keine Herzöge gab"], 1, "Im Gegensatz zu erblichen Herzogtümern."),
      q("Welche Ämter waren typische Stützen des Königs?", ["Nur Kaufleute", "Bischöfe und Reichsäbte", "Nur Wikinger", "Nur Konsuln"], 1, "Geistliche Reichsfürsten."),
    ]),
    step("begriff", "Begriff und Kritik", ["begriff", "warum"], [
      q("Wie nennt die Forschung dieses Modell oft?", ["Hansebund", "Ottonisch-salisches Reichskirchensystem", "Westfälischer Friede", "Goldene Bulle"], 1, "Ein Fachbegriff mit Diskussion."),
      q("Was wird am Begriff „System“ kritisiert?", ["Dass es keine Bischöfe gab", "Die Geschlossenheit des Modells", "Dass Otto kein König war", "Dass Magdeburg fehlt"], 1, "Schieffer und andere hinterfragen die Systematik."),
      q("Welcher Konflikt stellt später die Königseinsetzung von Bischöfen infrage?", ["Hansekrieg", "Investiturstreit", "Dreißigjähriger Krieg", "Bauernkrieg"], 1, "Canossa und Wormser Konkordat."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Theophanu", "Otto der Große", "Canossa", "Barbarossa"], 1, "Vertiefung von Folge 1."),
    ]),
  ],
  theophanu: [
    step("steckbrief", "Steckbrief und Hochzeit", ["steckbrief", "hochzeit"], [
      q("Woher stammte Theophanu?", ["Aus Byzanz", "Aus England", "Aus Ungarn", "Aus Burgund"], 0, "Sie heiratete 972 Otto II."),
      q("Wo fand die Hochzeit von Otto II. und Theophanu statt?", ["Aachen", "Konstantinopel", "Rom", "Magdeburg"], 2, "Die prachtvolle Heiratsurkunde ist erhalten."),
    ]),
    step("tod-983", "Krise 983", ["tod-983"], [
      q("Wann heirateten Otto II. und Theophanu?", ["962", "972", "983", "991"], 1, "In Rom."),
      q("Wie alt war Otto III. beim Tod seines Vaters 983?", ["Drei Jahre", "Zehn Jahre", "Sechzehn Jahre", "Zwanzig Jahre"], 0, "Seine Mutter übernahm die Regentschaft."),
    ]),
    step("regentschaft", "Regentschaft", ["regentschaft", "erbe"], [
      q("Bis wann regierte Theophanu für ihren Sohn?", ["985", "991", "1000", "1002"], 1, "Bis zu ihrem Tod 991."),
      q("Was sicherte Theophanu dem Kind?", ["Nur eine Flotte", "Den Thron", "Nur Byzanz", "Nur Bamberg"], 1, "Regentschaft in gefährlicher Zeit."),
      q("Was ist von der Ehe besonders erhalten?", ["Ein Schwert", "Die prachtvolle Heiratsurkunde", "Ein Schiff", "Ein Dom in Speyer"], 1, "Überliefert u. a. in Wolfenbüttel."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wen heiratete Theophanu?", ["Otto I.", "Otto II.", "Heinrich II.", "Konrad II."], 1, "Sohn Ottos des Großen."),
    ]),
  ],
  "otto-iii-heinrich-ii": [
    step("steckbrief", "Steckbrief und Otto III.", ["steckbrief", "otto-iii"], [
      q("Wovon träumte Otto III.?", ["Von der Hanse", "Von einer Erneuerung des Römischen Reiches", "Von Amerika", "Von der Reformation"], 1, "Rom-Idee der späten Ottonen."),
      q("Wann starb Otto III.?", ["991", "1000", "1002", "1024"], 2, "Mit nur 21 Jahren."),
    ]),
    step("gnesen", "Gnesen 1000", ["gnesen"], [
      q("Wohin reiste Otto III. im Jahr 1000?", ["Nach Gnesen", "Nach Jerusalem", "Nach Paris", "Nach London"], 0, "Er förderte die Gründung des Erzbistums Gnesen."),
    ]),
    step("heinrich", "Heinrich II. und Bamberg", ["heinrich-ii", "bamberg"], [
      q("Welches Bistum gründete Heinrich II. 1007?", ["Bamberg", "Würzburg", "Passau", "Speyer"], 0, "Bamberg wurde sein Lieblingsort."),
      q("Wie hieß die Frau Heinrichs II.?", ["Mathilde", "Kunigunde", "Adelheid", "Gisela"], 1, "Beide wurden später heiliggesprochen."),
      q("Was verbindet Heinrich II. und Kunigunde besonders?", ["Beide wurden heiliggesprochen", "Beide gründeten die Hanse", "Beide waren Salier", "Beide fielen bei Legnano"], 0, "Kaiserpaar mit Doppelheiligkeit."),
    ]),
    step("ende", "Dynastieende", ["ende", "weiter"], [
      q("Wann endete die Dynastie der Ottonen?", ["973", "1002", "1024", "1056"], 2, "Mit dem Tod Heinrichs II."),
      q("Wer folgte dynastisch nach dem Ende der Ottonen?", ["Die Merowinger", "Die Salier", "Die Staufer", "Die Habsburger"], 1, "Ab 1024 mit Konrad II."),
    ]),
  ],
  "salier-speyer": [
    step("steckbrief", "Konrad II.", ["steckbrief", "konrad"], [
      q("Wer war der erste salische König?", ["Heinrich III.", "Konrad II.", "Heinrich IV.", "Lothar III."], 1, "Gewählt 1024."),
      q("Welchem Stamm gehörten die Salier an?", ["Sachsen", "Franken", "Bayern", "Schwaben"], 1, "Ihr Machtzentrum lag am Mittelrhein."),
    ]),
    step("burgund", "Burgund 1033", ["burgund"], [
      q("Welches Königreich gewann Konrad II. 1033 hinzu?", ["Italien", "Burgund", "Böhmen", "Polen"], 1, "Das Reich bestand nun aus drei Königreichen."),
      q("Wann wurden die Salier Könige?", ["919", "962", "1024", "1138"], 2, "Mit Konrad II. nach dem Ende der Ottonen."),
    ]),
    step("speyer", "Dom zu Speyer", ["speyer", "unesco"], [
      q("Welcher Dom ist die Grablege der salischen Kaiser?", ["Kölner Dom", "Speyerer Dom", "Wormser Dom", "Bamberger Dom"], 1, "Begonnen um 1030."),
      q("Was gilt der Speyerer Dom?", ["Älteste Kirche der Welt", "Größte erhaltene romanische Kirche der Welt", "Höchster Kirchturm", "Erste gotische Kathedrale"], 1, "Seit 1981 UNESCO-Welterbe."),
      q("Seit wann ist der Speyerer Dom UNESCO-Welterbe?", ["1978", "1981", "1996", "2005"], 1, "Als zweites deutsches Denkmal nach Aachen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wann begann der Bau des Speyerer Doms ungefähr?", ["962", "um 1030", "1077", "1122"], 1, "Unter Konrad II."),
    ]),
  ],
  "heinrich-iii": [
    step("steckbrief", "Steckbrief und Sutri", ["steckbrief", "sutri"], [
      q("Was geschah 1046 auf der Synode von Sutri?", ["Heinrich III. ließ drei Päpste absetzen", "Ein Kreuzzug wurde ausgerufen", "Die Ostkirche trennte sich", "Speyer wurde Bistum"], 0, "Heinrich setzte Reformpäpste ein."),
      q("In welchem Jahr fand die Synode von Sutri statt?", ["1024", "1046", "1077", "1122"], 1, "Unter Heinrich III."),
    ]),
    step("reform", "Reformpäpste", ["reform"], [
      q("Wen unterstützte Heinrich III. nach Sutri?", ["Nur Wikinger", "Reformorientierte Päpste aus dem Reich", "Nur die Hanse", "Nur Byzanz"], 1, "Reform aus dem Reich."),
      q("Welcher Kaiser ließ 1046 Päpste absetzen?", ["Otto I.", "Heinrich III.", "Friedrich I.", "Heinrich IV."], 1, "Salier."),
    ]),
    step("laien", "Gegen Laieneinfluss", ["laien", "folgen"], [
      q("Wogegen richtete sich die Kirchenreform bald?", ["Gegen Klöster", "Gegen den Einfluss von Laien auf die Kirche", "Gegen das Latein", "Gegen den Papst"], 1, "Auch gegen den Einfluss des Kaisers."),
      q("Warum ist Sutri eine Vorstufe zu Canossa?", ["Weil dort die Hanse gegründet wurde", "Weil die Reform später den Kaisereinfluss angriff", "Weil Speyer fiel", "Weil Burgund verloren ging"], 1, "Reform gegen Laieninvestitur."),
      q("Welchem Haus gehörte Heinrich III. an?", ["Ottonen", "Salier", "Staufer", "Welfen"], 1, "Nachfolger Konrads II."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Otto der Große", "Die Salier und Speyer", "Barbarossa", "Friedrich II."], 1, "Vertiefung von Folge 3."),
    ]),
  ],
  canossa: [
    step("steckbrief", "Investiturstreit", ["steckbrief", "investitur"], [
      q("Worum ging es im Investiturstreit?", ["Um Steuern", "Um die Einsetzung von Bischöfen", "Um Kreuzzüge", "Um die Königswahl"], 1, "Investitur = Einsetzung in ein Kirchenamt."),
      q("Was ist Investitur?", ["Nur eine Steuer", "Die Einsetzung in ein Kirchenamt", "Nur ein Kreuzzug", "Nur eine Krönung in Aachen"], 1, "Kern des Streits."),
    ]),
    step("bann", "Bann 1076", ["bann"], [
      q("Welcher Papst stritt mit Heinrich IV.?", ["Leo III.", "Gregor VII.", "Innozenz III.", "Calixt II."], 1, "Ein entschiedener Kirchenreformer."),
      q("Was tat der Papst 1076 gegen Heinrich IV.?", ["Er krönte ihn", "Er bannte ihn", "Er floh nach Deutschland", "Er schenkte ihm Land"], 1, "Der Bann löste die Untertanen von ihrem Treueid."),
    ]),
    step("canossa", "Canossa 1077", ["canossa", "sprichwort"], [
      q("Wann ging Heinrich IV. nach Canossa?", ["1066", "1077", "1095", "1122"], 1, "Im Januar 1077."),
      q("Wem gehörte die Burg Canossa?", ["Dem Papst", "Markgräfin Mathilde von Tuszien", "Heinrich dem Löwen", "Dem König von Frankreich"], 1, "Sie war eine Verbündete Gregors VII."),
      q("Was bedeutet „nach Canossa gehen“?", ["Eine Pilgerreise", "Sich demütigend unterwerfen", "Einen Krieg beginnen", "Eine Burg erobern"], 1, "Bis heute ein Sprichwort."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wer erschien 1077 als Büßer vor Canossa?", ["Otto I.", "Heinrich IV.", "Friedrich I.", "Konrad II."], 1, "Salierkönig im Investiturstreit."),
    ]),
  ],
  "wormser-konkordat": [
    step("steckbrief", "Kompromiss 1122", ["steckbrief", "kompromiss"], [
      q("Welcher Vertrag beendete 1122 den Investiturstreit?", ["Vertrag von Verdun", "Wormser Konkordat", "Goldene Bulle", "Westfälischer Friede"], 1, "Zwischen Heinrich V. und Calixt II."),
      q("In welchem Ort wurde 1122 der Kompromiss geschlossen?", ["Canossa", "Worms", "Speyer", "Rom"], 1, "Wormser Konkordat."),
    ]),
    step("ring-stab", "Ring und Stab", ["ring-stab"], [
      q("Worauf verzichtete der Kaiser 1122?", ["Auf die Krone", "Auf die Investitur mit Ring und Stab", "Auf Italien", "Auf Speyer"], 1, "Geistliche Symbole der Kirche."),
      q("Was blieb Ring und Stab nach 1122?", ["Nur dem Kaiser", "Der Kirche vorbehalten", "Nur den Welfen", "Nur Byzanz"], 1, "Geistliche Investitur."),
    ]),
    step("zepter", "Zepter", ["zepter"], [
      q("Womit durfte der Kaiser Bischöfe nach 1122 in ihre weltlichen Rechte einsetzen?", ["Ring und Stab", "Zepter", "Schwert", "Krone"], 1, "Ring und Stab blieben der Kirche vorbehalten."),
      q("Welcher Papst schloss 1122 den Kompromiss?", ["Gregor VII.", "Calixt II.", "Leo III.", "Johannes XII."], 1, "Mit Heinrich V. in Worms."),
      q("Wer war der kaiserliche Partner des Konkordats?", ["Heinrich IV.", "Heinrich V.", "Friedrich I.", "Otto I."], 1, "Letzter Salierkaiser."),
    ]),
    step("salier-ende", "Ende der Salier", ["salier-ende", "weiter"], [
      q("Wann starben die Salier aus?", ["1077", "1122", "1125", "1152"], 2, "Mit Heinrich V."),
    ]),
  ],
  barbarossa: [
    step("steckbrief", "Stauferbeginn", ["steckbrief", "staufer"], [
      q("Wer war der erste Stauferkönig?", ["Friedrich I.", "Konrad III.", "Heinrich VI.", "Philipp von Schwaben"], 1, "Gewählt 1138."),
      q("Was bedeutet „Barbarossa“?", ["Roter Bart", "Großer Krieger", "Schwarzer Ritter", "Kahler Kopf"], 0, "Italienisch für „roter Bart“."),
    ]),
    step("italien", "Legnano", ["italien"], [
      q("Wann wurde Barbarossa Kaiser?", ["1152", "1155", "1176", "1190"], 1, "König war er seit 1152."),
      q("Gegen wen unterlag Barbarossa 1176 bei Legnano?", ["Die Ungarn", "Den Lombardischen Städtebund", "Den Papst allein", "Die Normannen"], 1, "Die oberitalienischen Städte verteidigten ihre Freiheiten."),
    ]),
    step("saleph", "Tod und Sage", ["saleph", "sage"], [
      q("Wie starb Barbarossa 1190?", ["In einer Schlacht", "Er ertrank im Fluss Saleph", "An der Pest", "Durch Gift"], 1, "Auf dem Dritten Kreuzzug in Kleinasien."),
      q("In welchem Berg schläft Barbarossa laut Sage?", ["Brocken", "Kyffhäuser", "Zugspitze", "Untersberg"], 1, "Das Kyffhäuserdenkmal entstand 1890–1896."),
      q("Auf welchem Kreuzzug starb Barbarossa?", ["Ersten", "Zweiten", "Dritten", "Vierten"], 2, "1190 im Saleph."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wann wurde Friedrich I. König?", ["1138", "1152", "1155", "1176"], 1, "Kaiser folgte 1155."),
    ]),
  ],
  "heinrich-loewe": [
    step("steckbrief", "Herzog und Städte", ["steckbrief", "herzog"], [
      q("Welche Herzogtümer hatte Heinrich der Löwe?", ["Nur Franken", "Sachsen und Bayern", "Nur Burgund", "Nur Schwaben"], 1, "Deshalb war er so mächtig."),
      q("Welchem Haus gehörte Heinrich der Löwe an?", ["Salier", "Staufer", "Welfen", "Ottonen"], 2, "Rivalen und Partner der Staufer."),
    ]),
    step("staedte", "München und Lübeck", ["staedte"], [
      q("Welche Stadt wird 1158 erstmals erwähnt?", ["Lübeck", "München", "Braunschweig", "Berlin"], 1, "Im Zusammenhang mit Heinrich dem Löwen."),
      q("Wann gründete Heinrich der Löwe Lübeck neu?", ["1152", "1158", "1159", "1180"], 2, "Ein Jahr nach der Ersterwähnung Münchens."),
    ]),
    step("sturz", "Sturz 1180", ["sturz", "denkmal"], [
      q("Was geschah 1180 mit Heinrich dem Löwen?", ["Er wurde Kaiser", "Ihm wurden seine Herzogtümer aberkannt", "Er gründete Hamburg", "Er zog nach Jerusalem"], 1, "Er hatte Barbarossa die Gefolgschaft verweigert."),
      q("Warum verlor er 1180 die Herzogtümer?", ["Weil er Papst wurde", "Weil er Barbarossa die Gefolgschaft verweigert hatte", "Weil Speyer brannte", "Weil er Byzanz angriff"], 1, "Konflikt mit dem Kaiser."),
      q("Wo steht sein Löwendenkmal?", ["München", "Braunschweig", "Lübeck", "Kyffhäuser"], 1, "Bei der Burg Dankwarderode."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Canossa", "Barbarossa", "Friedrich II.", "Theophanu"], 1, "Vertiefung von Folge 5."),
    ]),
  ],
  "friedrich-ii": [
    step("steckbrief", "Palermo", ["steckbrief", "palermo"], [
      q("Wo wuchs Friedrich II. auf?", ["In Aachen", "In Palermo", "In Wien", "In Prag"], 1, "In Sizilien."),
      q("Welchen Beinamen erhielt Friedrich II.?", ["Der Fromme", "Staunen der Welt", "Der Eiserne", "Der Kahle"], 1, "Lateinisch „stupor mundi“."),
    ]),
    step("falke", "Falkenbuch", ["falke"], [
      q("Worüber schrieb Friedrich II. ein Buch?", ["Über die Falkenjagd", "Über Weinbau", "Über Kriegskunst", "Über Astronomie"], 0, "„De arte venandi cum avibus“."),
      q("Wie heißt Friedrichs Falkenbuch lateinisch?", ["Lex Salica", "De arte venandi cum avibus", "MGH Constitutiones", "Sachsengeschichte"], 1, "Über die Kunst, mit Vögeln zu jagen."),
    ]),
    step("jerusalem", "Jerusalem und Fürsten", ["jerusalem", "fuersten"], [
      q("Wie gewann Friedrich II. 1229 Jerusalem?", ["Durch eine Schlacht", "Durch Verhandlungen", "Durch Heirat", "Durch Kauf von Venedig"], 1, "Ein Vertrag mit Sultan al-Kamil."),
      q("Wen stärkten Friedrichs Gesetze von 1220 und 1231/32?", ["Die Bauern", "Die Landesfürsten", "Die Städte", "Den Papst"], 1, "Ein Schritt zur Landesherrschaft."),
      q("Mit wem schloss Friedrich den Jerusalem-Vertrag?", ["Mit dem Papst allein", "Mit Sultan al-Kamil", "Mit Heinrich dem Löwen", "Mit Byzanz"], 1, "1229."),
    ]),
    step("weiter", "Tod und Ausblick", ["weiter"], [
      q("Wann starb Friedrich II.?", ["1197", "1250", "1268", "1273"], 1, "In Apulien."),
    ]),
  ],
  "ende-staufer": [
    step("steckbrief", "Zerfall", ["steckbrief", "zerfall"], [
      q("Wann starb Friedrich II. – Beginn des Zerfalls?", ["1197", "1250", "1268", "1273"], 1, "Danach zerfiel die staufische Macht."),
      q("Wer war der letzte Staufer?", ["Manfred", "Konradin", "Heinrich VII.", "Konrad IV."], 1, "1268 in Neapel hingerichtet."),
    ]),
    step("konradin", "Konradin 1268", ["konradin"], [
      q("In welchem Jahr wurde Konradin hingerichtet?", ["1250", "1268", "1273", "1190"], 1, "Mit 16 Jahren in Neapel."),
      q("Wo wurde Konradin hingerichtet?", ["Rom", "Neapel", "Aachen", "Palermo"], 1, "Letzter Staufer."),
      q("Wie alt war Konradin bei seiner Hinrichtung?", ["10", "16", "21", "30"], 1, "1268."),
    ]),
    step("interregnum", "Interregnum", ["interregnum", "bilanz"], [
      q("Wie nennt man die königslose Zeit bis 1273?", ["Interregnum", "Reconquista", "Reformation", "Renaissance"], 0, "„Zwischenherrschaft“."),
      q("Was bedeutet „Interregnum“?", ["Zwischenherrschaft", "Kaiserkrönung", "Kirchenstaat", "Herzogtum"], 0, "Zeit ohne allgemein anerkannten König."),
    ]),
    step("weiter", "Schluss", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Barbarossa", "Friedrich II.", "Canossa", "Heinrich I."], 1, "Vertiefung von Folge 6."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_02_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}

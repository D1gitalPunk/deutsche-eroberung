import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season02-checkpoints";
import { ARTICLE_HEINRICH_I } from "@/data/articles/heinrich-i";
import { ARTICLE_OTTO_GROSSE } from "@/data/articles/otto-grosse";
import { ARTICLE_REICHSKIRCHE } from "@/data/articles/reichskirche";
import { ARTICLE_THEOPHANU } from "@/data/articles/theophanu";
import { ARTICLE_OTTO_III_HEINRICH_II } from "@/data/articles/otto-iii-heinrich-ii";
import { ARTICLE_SALIER_SPEYER } from "@/data/articles/salier-speyer";
import { ARTICLE_HEINRICH_III } from "@/data/articles/heinrich-iii";
import { ARTICLE_CANOSSA } from "@/data/articles/canossa";
import { ARTICLE_WORMSER_KONKORDAT } from "@/data/articles/wormser-konkordat";
import { ARTICLE_BARBAROSSA } from "@/data/articles/barbarossa";
import { ARTICLE_HEINRICH_LOEWE } from "@/data/articles/heinrich-loewe";
import { ARTICLE_FRIEDRICH_II } from "@/data/articles/friedrich-ii";
import { ARTICLE_ENDE_STAUFER } from "@/data/articles/ende-staufer";

const SEO_ARTICLES = [
  ARTICLE_HEINRICH_I,
  ARTICLE_OTTO_GROSSE,
  ARTICLE_REICHSKIRCHE,
  ARTICLE_THEOPHANU,
  ARTICLE_OTTO_III_HEINRICH_II,
  ARTICLE_SALIER_SPEYER,
  ARTICLE_HEINRICH_III,
  ARTICLE_CANOSSA,
  ARTICLE_WORMSER_KONKORDAT,
  ARTICLE_BARBAROSSA,
  ARTICLE_HEINRICH_LOEWE,
  ARTICLE_FRIEDRICH_II,
  ARTICLE_ENDE_STAUFER,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_02 = {
  id: "epoche-02", num: "02", title: "Heiliges Römisches Reich (Frühphase)", period: "919 – ca. 1268", image: IMG.castle2,
  focus: "Ottonen, Salier, Staufer, Investiturstreit",
  overview: "Mit Heinrich I. und Otto dem Großen begann eine neue Ordnung im ostfränkischen Reich. Ottos Kaiserkrönung 962 begründete das spätere Heilige Römische Reich. Ottonen, Salier und Staufer rangen mit Fürsten und Papsttum um die Macht – vom Lechfeld über Canossa bis zum Untergang der Staufer.",
  episodes: [
    ep("e02-1", 1, "Heinrich I. und Otto der Große", "919 – 973", "Vom Sachsenherzog zum Kaiser in Rom."),
    ep("e02-2", 2, "Die Ottonen und Theophanu", "973 – 1024", "Eine byzantinische Kaiserin und ein Kaiser mit drei Jahren."),
    ep("e02-3", 3, "Die Salier und der Dom zu Speyer", "1024 – 1075", "Eine neue Dynastie baut ihr Monument."),
    ep("e02-4", 4, "Investiturstreit und Canossa", "1075 – 1122", "Kaiser gegen Papst – der Gang im Schnee."),
    ep("e02-5", 5, "Barbarossa und Heinrich der Löwe", "1138 – 1190", "Staufer, Welfen und der Rotbart-Mythos."),
    ep("e02-6", 6, "Friedrich II. und das Ende der Staufer", "1194 – 1268", "Das „Staunen der Welt“ und ein jähes Ende."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Canossa – der Gang im Schnee", status: "geplant" }, { title: "Barbarossa und der Kyffhäuser", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q02-1", episode: "e02-1", title: "Quest: Ein Sachse wird Kaiser", status: "aktiv", questions: [
      q("Wo wurde Heinrich I. 919 zum König erhoben?", ["Aachen", "Fritzlar", "Magdeburg", "Mainz"], 1, "In Fritzlar in Nordhessen."),
      q("Worauf verzichtete Heinrich I. bei seiner Erhebung?", ["Auf die Krone", "Auf die kirchliche Salbung", "Auf das Herzogtum Sachsen", "Auf ein Heer"], 1, "Er wollte sich nicht an die Kirche binden."),
      q("Wo besiegte Heinrich I. 933 die Ungarn?", ["Lechfeld", "Riade", "Pressburg", "Merseburg"], 1, "Ein erster großer Erfolg gegen die Reiterheere."),
      q("Wo wurde Otto I. 936 gekrönt?", ["Rom", "Aachen", "Frankfurt", "Quedlinburg"], 1, "In der Pfalzkapelle Karls des Großen."),
      q("Welche Schlacht beendete 955 die ungarischen Streifzüge?", ["Lechfeld", "Riade", "Legnano", "Bouvines"], 0, "Bei Augsburg; die Ungarn wurden danach im Karpatenbecken sesshaft."),
      q("Wann wurde Otto I. in Rom zum Kaiser gekrönt?", ["800", "936", "962", "1024"], 2, "Am 2. Februar 962 durch Papst Johannes XII."),
      q("Welches Erzbistum gründete Otto 968?", ["Hamburg", "Magdeburg", "Bamberg", "Prag"], 1, "Magdeburg wurde Zentrum der Ostmission."),
      q("Worauf stützten sich die Ottonen besonders?", ["Auf Städte", "Auf Bischöfe und Reichsäbte", "Auf Söldner", "Auf die Hanse"], 1, "Das sogenannte Reichskirchensystem."),
    ] },
    { id: "q02-2", episode: "e02-2", title: "Quest: Kaiserin aus Byzanz", status: "aktiv", questions: [
      q("Woher stammte Theophanu?", ["Aus Byzanz", "Aus England", "Aus Ungarn", "Aus Burgund"], 0, "Sie heiratete 972 Otto II."),
      q("Wo fand die Hochzeit von Otto II. und Theophanu statt?", ["Aachen", "Konstantinopel", "Rom", "Magdeburg"], 2, "Die prachtvolle Heiratsurkunde ist erhalten."),
      q("Wie alt war Otto III. beim Tod seines Vaters 983?", ["Drei Jahre", "Zehn Jahre", "Sechzehn Jahre", "Zwanzig Jahre"], 0, "Seine Mutter übernahm die Regentschaft."),
      q("Bis wann regierte Theophanu für ihren Sohn?", ["985", "991", "1000", "1002"], 1, "Bis zu ihrem Tod 991."),
      q("Wohin reiste Otto III. im Jahr 1000?", ["Nach Gnesen", "Nach Jerusalem", "Nach Paris", "Nach London"], 0, "Er förderte die Gründung des Erzbistums Gnesen."),
      q("Welches Bistum gründete Heinrich II. 1007?", ["Bamberg", "Würzburg", "Passau", "Speyer"], 0, "Bamberg wurde sein Lieblingsort."),
      q("Wie hieß die Frau Heinrichs II.?", ["Mathilde", "Kunigunde", "Adelheid", "Gisela"], 1, "Beide wurden später heiliggesprochen."),
      q("Wann endete die Dynastie der Ottonen?", ["973", "1002", "1024", "1056"], 2, "Mit dem Tod Heinrichs II."),
    ] },
    { id: "q02-3", episode: "e02-3", title: "Quest: Der Dom der Salier", status: "aktiv", questions: [
      q("Wer war der erste salische König?", ["Heinrich III.", "Konrad II.", "Heinrich IV.", "Lothar III."], 1, "Gewählt 1024."),
      q("Welches Königreich gewann Konrad II. 1033 hinzu?", ["Italien", "Burgund", "Böhmen", "Polen"], 1, "Das Reich bestand nun aus drei Königreichen."),
      q("Welcher Dom ist die Grablege der salischen Kaiser?", ["Kölner Dom", "Speyerer Dom", "Wormser Dom", "Bamberger Dom"], 1, "Begonnen um 1030."),
      q("Was gilt der Speyerer Dom?", ["Älteste Kirche der Welt", "Größte erhaltene romanische Kirche der Welt", "Höchster Kirchturm", "Erste gotische Kathedrale"], 1, "Seit 1981 UNESCO-Welterbe."),
      q("Seit wann ist der Speyerer Dom UNESCO-Welterbe?", ["1978", "1981", "1996", "2005"], 1, "Als zweites deutsches Denkmal nach Aachen."),
      q("Was geschah 1046 auf der Synode von Sutri?", ["Heinrich III. ließ drei Päpste absetzen", "Ein Kreuzzug wurde ausgerufen", "Die Ostkirche trennte sich", "Speyer wurde Bistum"], 0, "Heinrich setzte Reformpäpste ein."),
      q("Wogegen richtete sich die Kirchenreform bald?", ["Gegen Klöster", "Gegen den Einfluss von Laien auf die Kirche", "Gegen das Latein", "Gegen den Papst"], 1, "Auch gegen den Einfluss des Kaisers."),
      q("Welchem Stamm gehörten die Salier an?", ["Sachsen", "Franken", "Bayern", "Schwaben"], 1, "Ihr Machtzentrum lag am Mittelrhein."),
    ] },
    { id: "q02-4", episode: "e02-4", title: "Quest: Kaiser gegen Papst", status: "aktiv", questions: [
      q("Worum ging es im Investiturstreit?", ["Um Steuern", "Um die Einsetzung von Bischöfen", "Um Kreuzzüge", "Um die Königswahl"], 1, "Investitur = Einsetzung in ein Kirchenamt."),
      q("Welcher Papst stritt mit Heinrich IV.?", ["Leo III.", "Gregor VII.", "Innozenz III.", "Calixt II."], 1, "Ein entschiedener Kirchenreformer."),
      q("Was tat der Papst 1076 gegen Heinrich IV.?", ["Er krönte ihn", "Er bannte ihn", "Er floh nach Deutschland", "Er schenkte ihm Land"], 1, "Der Bann löste die Untertanen von ihrem Treueid."),
      q("Wann ging Heinrich IV. nach Canossa?", ["1066", "1077", "1095", "1122"], 1, "Im Januar 1077."),
      q("Wem gehörte die Burg Canossa?", ["Dem Papst", "Markgräfin Mathilde von Tuszien", "Heinrich dem Löwen", "Dem König von Frankreich"], 1, "Sie war eine Verbündete Gregors VII."),
      q("Was bedeutet „nach Canossa gehen“?", ["Eine Pilgerreise", "Sich demütigend unterwerfen", "Einen Krieg beginnen", "Eine Burg erobern"], 1, "Bis heute ein Sprichwort."),
      q("Welcher Vertrag beendete 1122 den Investiturstreit?", ["Vertrag von Verdun", "Wormser Konkordat", "Goldene Bulle", "Westfälischer Friede"], 1, "Zwischen Heinrich V. und Calixt II."),
      q("Womit durfte der Kaiser Bischöfe nach 1122 in ihre weltlichen Rechte einsetzen?", ["Ring und Stab", "Zepter", "Schwert", "Krone"], 1, "Ring und Stab blieben der Kirche vorbehalten."),
    ] },
    { id: "q02-5", episode: "e02-5", title: "Quest: Rotbart und Löwe", status: "aktiv", questions: [
      q("Wer war der erste Stauferkönig?", ["Friedrich I.", "Konrad III.", "Heinrich VI.", "Philipp von Schwaben"], 1, "Gewählt 1138."),
      q("Was bedeutet „Barbarossa“?", ["Roter Bart", "Großer Krieger", "Schwarzer Ritter", "Kahler Kopf"], 0, "Italienisch für „roter Bart“."),
      q("Wann wurde Barbarossa Kaiser?", ["1152", "1155", "1176", "1190"], 1, "König war er seit 1152."),
      q("Gegen wen unterlag Barbarossa 1176 bei Legnano?", ["Die Ungarn", "Den Lombardischen Städtebund", "Den Papst allein", "Die Normannen"], 1, "Die oberitalienischen Städte verteidigten ihre Freiheiten."),
      q("Wie starb Barbarossa 1190?", ["In einer Schlacht", "Er ertrank im Fluss Saleph", "An der Pest", "Durch Gift"], 1, "Auf dem Dritten Kreuzzug in Kleinasien."),
      q("In welchem Berg schläft Barbarossa laut Sage?", ["Brocken", "Kyffhäuser", "Zugspitze", "Untersberg"], 1, "Das Kyffhäuserdenkmal entstand 1890–1896."),
      q("Welche Stadt wird 1158 erstmals erwähnt?", ["Lübeck", "München", "Braunschweig", "Berlin"], 1, "Im Zusammenhang mit Heinrich dem Löwen."),
      q("Was geschah 1180 mit Heinrich dem Löwen?", ["Er wurde Kaiser", "Ihm wurden seine Herzogtümer aberkannt", "Er gründete Hamburg", "Er zog nach Jerusalem"], 1, "Er hatte Barbarossa die Gefolgschaft verweigert."),
    ] },
    { id: "q02-6", episode: "e02-6", title: "Quest: Staunen der Welt", status: "aktiv", questions: [
      q("Wo wuchs Friedrich II. auf?", ["In Aachen", "In Palermo", "In Wien", "In Prag"], 1, "In Sizilien."),
      q("Welchen Beinamen erhielt Friedrich II.?", ["Der Fromme", "Staunen der Welt", "Der Eiserne", "Der Kahle"], 1, "Lateinisch „stupor mundi“."),
      q("Worüber schrieb Friedrich II. ein Buch?", ["Über die Falkenjagd", "Über Weinbau", "Über Kriegskunst", "Über Astronomie"], 0, "„De arte venandi cum avibus“."),
      q("Wie gewann Friedrich II. 1229 Jerusalem?", ["Durch eine Schlacht", "Durch Verhandlungen", "Durch Heirat", "Durch Kauf von Venedig"], 1, "Ein Vertrag mit Sultan al-Kamil."),
      q("Wen stärkten Friedrichs Gesetze von 1220 und 1231/32?", ["Die Bauern", "Die Landesfürsten", "Die Städte", "Den Papst"], 1, "Ein Schritt zur Landesherrschaft."),
      q("Wann starb Friedrich II.?", ["1197", "1250", "1268", "1273"], 1, "In Apulien."),
      q("Wer war der letzte Staufer?", ["Manfred", "Konradin", "Heinrich VII.", "Konrad IV."], 1, "1268 in Neapel hingerichtet."),
      q("Wie nennt man die königslose Zeit bis 1273?", ["Interregnum", "Reconquista", "Reformation", "Renaissance"], 0, "„Zwischenherrschaft“."),
    ] },
  ],
};

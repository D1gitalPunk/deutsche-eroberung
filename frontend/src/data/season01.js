import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { ARTICLE_CHLODWIG } from "@/data/articles/chlodwig";
import { ARTICLE_LEX_SALICA } from "@/data/articles/lex-salica";
import { ARTICLE_HAUSMEIER } from "@/data/articles/hausmeier";
import { ARTICLE_BONIFATIUS } from "@/data/articles/bonifatius";
import { ARTICLE_PIPPIN } from "@/data/articles/pippin";
import { ARTICLE_KARL_FELDZUEGE } from "@/data/articles/karl-feldzuege";
import { ARTICLE_SACHSENKRIEGE } from "@/data/articles/sachsenkriege";

const SEO_ARTICLES = [
  ARTICLE_CHLODWIG,
  ARTICLE_LEX_SALICA,
  ARTICLE_HAUSMEIER,
  ARTICLE_BONIFATIUS,
  ARTICLE_PIPPIN,
  ARTICLE_KARL_FELDZUEGE,
  ARTICLE_SACHSENKRIEGE,
];

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_01 = {
  id: "epoche-01", num: "01", title: "Frankenreich & Karolinger", period: "ca. 500 – 919", image: IMG.doc,
  focus: "Chlodwig, Karl Martell, Karl der Große, Vertrag von Verdun",
  overview: "Aus den Trümmern Westroms erhob sich das Frankenreich. Chlodwig I. einte die Franken und trat zum Christentum über, die karolingischen Hausmeier übernahmen die Macht, und Karl der Große schuf ein Reich vom Ebro bis zur Elbe. Mit dem Vertrag von Verdun 843 begann die Teilung, aus der langfristig Frankreich und das ostfränkische Reich hervorgingen.",
  episodes: [
    ep("e01-1", 1, "Chlodwig und die Merowinger", "481 – 639", "Ein fränkischer Kleinkönig erobert Gallien."),
    ep("e01-2", 2, "Hausmeier, Mission und neue Könige", "639 – 768", "Karl Martell, Bonifatius und Pippins Königssalbung."),
    ep("e01-3", 3, "Karl der Große: Feldzüge", "768 – 804", "Langobarden, Sachsen, Awaren – ein Reich wächst."),
    ep("e01-4", 4, "Kaiserkrönung & karolingische Renaissance", "800 – 814", "Kaiser in Rom, Bildung in Aachen."),
    ep("e01-5", 5, "Ludwig der Fromme & der Bruderkrieg", "814 – 843", "Ein Erbe zerbricht: von Fontenoy nach Verdun."),
    ep("e01-6", 6, "Das Ostfrankenreich", "843 – 919", "Normannen, Ungarn und das Ende der Karolinger."),
  ],
  articles: [
    ...SEO_ARTICLES,
    { id: "karl-der-grosse", episode: "e01-4", parent: null, title: "Die Kaiserkrönung 800", summary: "Weihnachten in Rom.", body: ["Am 25. Dezember 800 krönte Papst Leo III. Karl in der Peterskirche zum Kaiser. Damit beanspruchte der Westen erstmals seit 476 wieder ein Kaisertum – zum Missfallen von Byzanz.", "Karl regierte über Grafen und kontrollierte sie durch Königsboten (missi dominici). Er starb 814 in Aachen."], sources: ["Fried, J.: Karl der Große, 2013"] },
    { id: "aachen", episode: "e01-4", parent: "karl-der-grosse", title: "Aachen – Residenz des Kaisers", summary: "Pfalzkapelle und Machtzentrum.", body: ["Aachen wurde zur bevorzugten Pfalz Karls. Die Pfalzkapelle, heute Kern des Aachener Doms, ist seit 1978 UNESCO-Welterbe – als erstes deutsches Denkmal überhaupt.", "Bis 1531 wurden hier rund 30 deutsche Könige gekrönt."], sources: ["Domkapitel Aachen"] },
    { id: "renaissance", episode: "e01-4", parent: null, title: "Die karolingische Renaissance", summary: "Schrift, Schulen und Gelehrte.", body: ["Mit der Admonitio generalis (789) forderte Karl Schulen an Klöstern und Bischofssitzen. An seinen Hof holte er Gelehrte wie Alkuin von York und Paulus Diaconus.", "Die neue karolingische Minuskel machte Texte besser lesbar – sie ist ein Vorläufer unserer heutigen Kleinbuchstaben. Viele antike Texte sind nur durch karolingische Abschriften erhalten."], sources: ["McKitterick, R.: Charlemagne, 2008"] },
    { id: "ludwig-fromme", episode: "e01-5", parent: null, title: "Ludwig der Fromme", summary: "Ein Kaiser und seine streitenden Söhne.", body: ["Karls Sohn Ludwig regierte 814–840. Mit der Ordinatio imperii (817) wollte er die Reichseinheit unter seinem ältesten Sohn Lothar sichern.", "Als er seinem jüngsten Sohn Karl (dem Kahlen) ein Erbe verschaffen wollte, erhoben sich die älteren Söhne mehrfach gegen den Vater."], sources: ["Boshof, E.: Ludwig der Fromme, 1996"] },
    { id: "verdun", episode: "e01-5", parent: null, title: "Straßburger Eide und Vertrag von Verdun", summary: "Die Dreiteilung des Karolingerreichs.", body: ["Nach der blutigen Schlacht von Fontenoy (841) verbündeten sich Ludwig der Deutsche und Karl der Kahle 842 mit den Straßburger Eiden – überliefert in Altfranzösisch und Althochdeutsch, frühe Zeugnisse beider Sprachen.", "843 teilten die Brüder das Reich in Verdun: Karl erhielt den Westen, Ludwig den Osten, Lothar I. das Mittelreich mit der Kaiserwürde."], sources: ["Nithard, Historiae", "Schieffer, R.: Die Karolinger, 2014"] },
    { id: "ostfranken", episode: "e01-6", parent: null, title: "Das Ostfrankenreich", summary: "Von Ludwig dem Deutschen bis Heinrich I.", body: ["Ludwig der Deutsche herrschte bis 876. Mit den Verträgen von Meersen (870) und Ribemont (880) kam Lothringen weitgehend zum Osten.", "911 starb mit Ludwig dem Kind der letzte ostfränkische Karolinger. Die Großen wählten den Franken Konrad I.; 919 folgte der Sachsenherzog Heinrich I. – Beginn der Ottonen."], sources: ["Hartmann, W.: Ludwig der Deutsche, 2002"] },
    { id: "normannen-ungarn", episode: "e01-6", parent: "ostfranken", title: "Normannen und Ungarn", summary: "Bedrohungen von außen.", body: ["845 plünderten Wikinger Hamburg, das Erzbistum wurde nach Bremen verlegt. Normannische Flotten fuhren Rhein und Seine hinauf.", "Ab 899 unternahmen ungarische Reiterkrieger Streifzüge bis nach Bayern, Sachsen und Burgund; 907 unterlag ein bayerisches Heer bei Pressburg. Die Abwehr dieser Gefahren stärkte die regionalen Herzogtümer."], sources: ["Bowlus, C.: The Battle of Lechfeld and its Aftermath, 2006"] },
  ],
  films: [{ title: "Karl der Große in 5 Minuten", status: "in Produktion" }, { title: "Verdun 843 – ein Reich zerfällt", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q01-1", episode: "e01-1", title: "Quest: Der erste Frankenkönig", status: "aktiv", questions: [
      q("Welcher Herrscher einte die Franken und trat zum Christentum über?", ["Pippin der Jüngere", "Chlodwig I.", "Karl Martell", "Ludwig der Fromme"], 1, "Chlodwig I. aus dem Haus der Merowinger ließ sich um 496/498 taufen."),
      q("Wen besiegte Chlodwig 486/487 bei Soissons?", ["Attila", "Syagrius", "Odoaker", "Theoderich"], 1, "Syagrius war der letzte römische Machthaber in Gallien."),
      q("Welcher Bischof taufte Chlodwig?", ["Bonifatius", "Remigius von Reims", "Gregor von Tours", "Martin von Tours"], 1, "Die Taufe fand in Reims statt."),
      q("Welche Stadt wurde Chlodwigs Hauptsitz?", ["Aachen", "Paris", "Trier", "Köln"], 1, "Chlodwig wurde in Paris begraben."),
      q("Wie heißt das unter Chlodwig aufgezeichnete Volksrecht?", ["Sachsenspiegel", "Lex Salica", "Codex Justinianus", "Goldene Bulle"], 1, "Das Recht der salischen Franken."),
      q("Wer ist die wichtigste Quelle zu Chlodwigs Leben?", ["Einhard", "Gregor von Tours", "Tacitus", "Widukind von Corvey"], 1, "Seine „Zehn Bücher Geschichten“ entstanden im 6. Jh."),
      q("Was geschah nach fränkischem Brauch beim Tod eines Königs?", ["Der älteste Sohn erbte alles", "Das Reich wurde unter den Söhnen geteilt", "Der Papst bestimmte den Nachfolger", "Die Bischöfe wählten einen König"], 1, "Daraus entstanden Teilreiche wie Austrasien und Neustrien."),
      q("Wie hieß die Dynastie Chlodwigs?", ["Karolinger", "Merowinger", "Ottonen", "Salier"], 1, "Benannt nach dem sagenhaften Ahnherrn Merowech."),
    ] },
    { id: "q01-2", episode: "e01-2", title: "Quest: Hammer, Eiche, Salbung", status: "aktiv", questions: [
      q("Welches Amt nutzten die Karolinger zum Aufstieg?", ["Bischof", "Hausmeier", "Herzog von Bayern", "Kanzler"], 1, "Die Hausmeier leiteten den Königshof."),
      q("Welche Schlacht 732 machte Karl Martell berühmt?", ["Tours und Poitiers", "Lechfeld", "Fontenoy", "Riade"], 0, "Er besiegte ein arabisch-berberisches Heer."),
      q("Was bedeutet der Beiname „Martell“?", ["Der Fromme", "Der Hammer", "Der Große", "Der Kahle"], 1, "Abgeleitet vom lateinischen martellus."),
      q("Welchen Beinamen trägt Bonifatius?", ["Apostel der Deutschen", "Hammer Gottes", "Vater Europas", "Löwe von Fulda"], 0, "Er organisierte die Kirche in weiten Teilen Germaniens."),
      q("Was ließ Bonifatius 723 bei Geismar fällen?", ["Eine Linde", "Die Donareiche", "Die Irminsul", "Einen Maibaum"], 1, "Ein symbolischer Akt gegen den alten Glauben."),
      q("Welches Kloster wurde 744 gegründet und birgt sein Grab?", ["Lorsch", "Fulda", "Reichenau", "St. Gallen"], 1, "Fulda wurde zu einem geistigen Zentrum."),
      q("Wann ließ sich Pippin der Jüngere zum König erheben?", ["714", "732", "751", "768"], 2, "Der letzte Merowinger Childerich III. kam ins Kloster."),
      q("Was entstand aus der „Pippinschen Schenkung“?", ["Das Herzogtum Bayern", "Der Kirchenstaat", "Die Mark Brandenburg", "Das Bistum Mainz"], 1, "Pippin übertrug dem Papst Gebiete in Mittelitalien."),
    ] },
    { id: "q01-3", episode: "e01-3", title: "Quest: Karls Feldzüge", status: "aktiv", questions: [
      q("Wann wurde Karl König der Franken?", ["751", "768", "774", "800"], 1, "Zunächst gemeinsam mit seinem Bruder Karlmann."),
      q("Welches Reich eroberte Karl 774 in Italien?", ["Ostgoten", "Langobarden", "Byzanz", "Vandalen"], 1, "Nach der Belagerung von Pavia."),
      q("Welches Volk bekämpfte Karl über mehr als 30 Jahre?", ["Sachsen", "Normannen", "Ungarn", "Bretonen"], 0, "Die Sachsenkriege dauerten von 772 bis 804."),
      q("Welches sächsische Heiligtum zerstörten die Franken 772?", ["Die Externsteine", "Die Irminsul", "Den Donnersberg", "Die Donareiche"], 1, "Ihr genauer Standort ist unbekannt."),
      q("Welcher Sachsenführer ließ sich 785 taufen?", ["Arminius", "Widukind", "Liudolf", "Hermann Billung"], 1, "Karl selbst soll Taufpate gewesen sein."),
      q("Was ist am „Verdener Blutgericht“ 782 umstritten?", ["Ob Karl beteiligt war", "Zahl und Ablauf der Hinrichtungen", "Ob es in Bayern stattfand", "Ob es Sachsen betraf"], 1, "Die Reichsannalen nennen 4500 Opfer."),
      q("Welches Reich im Donauraum zerschlugen die Franken in den 790ern?", ["Das Awarenreich", "Das Bulgarenreich", "Das Großmährische Reich", "Das Ungarnreich"], 0, "Sie erbeuteten den Awarenschatz."),
      q("Welches Epos geht auf die Niederlage 778 bei Roncesvalles zurück?", ["Nibelungenlied", "Rolandslied", "Parzival", "Hildebrandslied"], 1, "Der Markgraf Roland fiel in den Pyrenäen."),
    ] },
    { id: "q01-4", episode: "e01-4", title: "Quest: Kaiser und Gelehrte", status: "aktiv", questions: [
      q("In welchem Jahr wurde Karl der Große zum Kaiser gekrönt?", ["768", "774", "800", "814"], 2, "Am 25. Dezember 800 in Rom."),
      q("Welcher Papst krönte Karl?", ["Gregor I.", "Leo III.", "Hadrian I.", "Johannes XII."], 1, "Leo III. war auf Karls Schutz angewiesen."),
      q("Welche Stadt war die bevorzugte Pfalz Karls?", ["Paderborn", "Aachen", "Worms", "Regensburg"], 1, "In Aachen ließ Karl die Pfalzkapelle errichten."),
      q("Seit wann ist der Aachener Dom UNESCO-Welterbe?", ["1950", "1978", "1990", "2005"], 1, "Als erstes Denkmal in Deutschland."),
      q("Wie hießen Karls Kontrolleure im Reich?", ["Hausmeier", "Missi dominici", "Kurfürsten", "Landvögte"], 1, "Die „Königsboten“ reisten meist zu zweit."),
      q("Welcher Gelehrte aus England prägte Karls Hof?", ["Beda", "Alkuin von York", "Bonifatius", "Thomas Becket"], 1, "Alkuin leitete die Hofschule."),
      q("Welche Schrift entstand im Zuge der Bildungsreform?", ["Fraktur", "Runenschrift", "Karolingische Minuskel", "Unziale"], 2, "Ein Vorläufer unserer Kleinbuchstaben."),
      q("Wer schrieb die bekannteste Biografie Karls?", ["Gregor von Tours", "Einhard", "Alkuin", "Widukind von Corvey"], 1, "Einhards „Vita Karoli Magni“ entstand um 830."),
    ] },
    { id: "q01-5", episode: "e01-5", title: "Quest: Brüder im Krieg", status: "aktiv", questions: [
      q("Wer folgte Karl dem Großen 814 als Kaiser?", ["Lothar I.", "Ludwig der Fromme", "Pippin von Italien", "Karl der Kahle"], 1, "Er regierte bis 840."),
      q("Was sollte die Ordinatio imperii (817) sichern?", ["Die Reichseinheit", "Die Teilung", "Die Kaiserkrone für Byzanz", "Frieden mit den Sachsen"], 0, "Lothar sollte das Reich als Kaiser führen."),
      q("Welche Schlacht 841 gilt als besonders blutig?", ["Fontenoy", "Lechfeld", "Poitiers", "Andernach"], 0, "Brüder kämpften gegeneinander."),
      q("In welchen Sprachen sind die Straßburger Eide überliefert?", ["Latein und Griechisch", "Altfranzösisch und Althochdeutsch", "Altsächsisch und Latein", "Gotisch und Fränkisch"], 1, "Frühe Zeugnisse beider Sprachen."),
      q("Was regelte der Vertrag von Verdun 843?", ["Die Kaiserkrönung", "Die Teilung des Frankenreichs", "Frieden mit Byzanz", "Die Christianisierung Sachsens"], 1, "Die Enkel Karls teilten das Reich in drei Teile."),
      q("Welcher Enkel Karls erhielt das Ostfrankenreich?", ["Lothar I.", "Karl der Kahle", "Ludwig der Deutsche", "Pippin II."], 2, "Ludwig der Deutsche herrschte bis 876."),
      q("Wer erhielt das Mittelreich und die Kaiserwürde?", ["Lothar I.", "Ludwig der Deutsche", "Karl der Kahle", "Arnulf"], 0, "Nach ihm ist Lothringen benannt."),
      q("Welche Region ist nach Lothar benannt?", ["Lausitz", "Lothringen", "Lombardei", "Limburg"], 1, "Lotharii regnum – Lothringen."),
    ] },
    { id: "q01-6", episode: "e01-6", title: "Quest: Reiter und Drachenboote", status: "aktiv", questions: [
      q("Welche Stadt plünderten Wikinger 845?", ["Köln", "Hamburg", "Lübeck", "Trier"], 1, "Der Erzbischofssitz wurde danach nach Bremen verlegt."),
      q("Ab wann unternahmen Ungarn Streifzüge ins Frankenreich?", ["um 750", "ab 899", "ab 1050", "ab 1241"], 1, "Die ungarischen Reiterheere waren sehr beweglich."),
      q("Wo unterlag 907 ein bayerisches Heer den Ungarn?", ["Pressburg", "Augsburg", "Wien", "Passau"], 0, "Heute Bratislava."),
      q("Durch welche Verträge kam Lothringen weitgehend an den Osten?", ["Verdun und Aachen", "Meersen und Ribemont", "Worms und Speyer", "Prüm und Fulda"], 1, "870 und 880."),
      q("Wer war der letzte ostfränkische Karolinger?", ["Arnulf von Kärnten", "Karl III. der Dicke", "Ludwig das Kind", "Konrad I."], 2, "Er starb 911 mit 18 Jahren."),
      q("Wen wählten die Großen 911 zum König?", ["Heinrich I.", "Konrad I.", "Otto I.", "Arnulf"], 1, "Konrad stammte aus Franken."),
      q("Wer wurde 919 erster König aus sächsischem Haus?", ["Otto I.", "Konrad I.", "Heinrich I.", "Liudolf"], 2, "Heinrich I. begründete die Dynastie der Ottonen."),
      q("Was stärkte die Abwehr äußerer Bedrohungen im Ostfrankenreich?", ["Die Städte", "Die regionalen Herzogtümer", "Den Papst", "Die Hanse"], 1, "Sachsen, Bayern, Schwaben, Franken und Lothringen."),
    ] },
  ],
};

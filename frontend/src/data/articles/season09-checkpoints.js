import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-09 long article. Questions reuse the article's existing eight. */
export const SEASON_09_CHECKPOINTS = {
  "machtuebertragung-1933": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde Hitler Reichskanzler?", ["9. November 1918", "30. Januar 1933", "8. Mai 1945", "23. Mai 1949"], 1, "Machtübertragung."),
      q("Wer ernannte Hitler zum Reichskanzler?", ["Nur der Reichstag allein", "Paul von Hindenburg", "Nur Stresemann", "Nur Ebert"], 1, "Reichspräsident."),
    ]),
    step("januar-maerz", "Von Januar bis März 1933", ["januar-maerz"], [
      q("Was setzte die Reichstagsbrandverordnung u. a. außer Kraft?", ["Nur Schulferien", "Zentrale Grundrechte", "Nur die Hanse", "Nur den Euro"], 1, "28. Februar 1933."),
      q("Wie bezeichnet man den 30. Januar 1933 sachlich oft?", ["Nur als Schulreform", "Als Machtübertragung", "Nur als Wirtschaftswunder", "Nur als Wiener Kongress"], 1, "Beginn der NS-Herrschaft."),
    ]),
    step("gleichschaltung", "Ermächtigungsgesetz und Gleichschaltung", ["gleichschaltung"], [
      q("Wann wurde das Ermächtigungsgesetz beschlossen?", ["1919", "23. März 1933", "1939", "1945"], 1, "Gesetzgebungsvollmacht der Regierung."),
      q("Was meint Gleichschaltung hier?", ["Nur Agrarreform", "Unterwerfung von Ländern, Parteien und Verbänden unter die NS-Herrschaft", "Nur Flottenbau", "Nur die Goldene Bulle"], 1, "Herrschaftsdurchdringung."),
      q("Was konnte die Regierung nach dem Ermächtigungsgesetz?", ["Nur Kirchen bauen", "Gesetze ohne Parlament erlassen", "Nur die Hanse gründen", "Nur den Euro einführen"], 1, "Aushebelung der Gewaltenteilung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte politisch auf Januar/März 1933?", ["Sofortige stabile Demokratie", "Der Aufbau der NS-Diktatur", "Nur Rückkehr Wilhelms II.", "Nur die EU"], 1, "Zerstörung der Weimarer Ordnung."),
    ]),
  ],
  ermaechtigungsgesetz: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurde das Ermächtigungsgesetz beschlossen?", ["1919", "23. März 1933", "1939", "1945"], 1, "Schlüsselgesetz der Machtübernahme."),
      q("Was erlaubte das Ermächtigungsgesetz der Regierung?", ["Nur Schulferien", "Gesetze ohne Reichstag zu erlassen", "Nur die Hanse", "Nur den Euro"], 1, "Aushebelung des Parlaments."),
    ]),
    step("inhalt", "Inhalt und Wirkung", ["inhalt"], [
      q("Was wurde durch das Gesetz faktisch beendet?", ["Nur der Kirchenbau", "Die parlamentarische Gewaltenteilung", "Nur der Wiener Kongress", "Nur 1848"], 1, "Demokratiezerstörung."),
      q("Wie ist das Gesetz historisch einzuordnen?", ["Als neutrales Wetterphänomen", "Als zentralen Schritt zur NS-Diktatur", "Als Schulgesetz ohne Politik", "Als Hanseprivileg"], 1, "Kritische Bewertung."),
    ]),
    step("abstimmung", "Abstimmung unter Druck", ["abstimmung"], [
      q("Wo tagte der Reichstag bei der Abstimmung?", ["Nur in Weimar", "In der Krolloper (Berlin)", "Nur in Versailles", "Nur in London"], 1, "Nach dem Reichstagsbrand."),
      q("Welche Fraktion stimmte geschlossen dagegen?", ["Nur die NSDAP", "Die SPD", "Nur die DNVP allein ohne Druck", "Nur der Adel ohne Partei"], 1, "Demokratische Opposition."),
      q("Was war mit den KPD-Abgeordneten?", ["Sie regierten mit", "Sie waren bereits verfolgt bzw. ausgeschaltet", "Sie gründeten nur die Hanse", "Sie führten den Euro ein"], 1, "Nach Reichstagsbrandverordnung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Machtübertragung 1933", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 1."),
    ]),
  ],
  "diktatur-terror": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Ab wann gab es frühe Konzentrationslager?", ["1945", "Ab 1933", "1871", "1918"], 1, "Herrschaftsinstrument der Diktatur."),
      q("Was war die Gestapo?", ["Nur ein Sportverein", "Die Geheime Staatspolizei", "Nur der Reichstag 1848", "Nur die Hanse"], 1, "Politische Verfolgung."),
    ]),
    step("lager-gestapo", "Frühe Lager und Gestapo", ["lager-gestapo"], [
      q("Wen inhaftierte das Regime 1933 zuerst vor allem?", ["Nur Touristen", "Politische Gegner", "Nur Hansekaufleute", "Nur Schulkinder"], 1, "Opposition und Linke."),
      q("Wozu dienten frühe Lager vor allem?", ["Nur Tourismus", "Zur Internierung und Einschüchterung von Gegnern", "Nur zum Kirchenbau", "Nur zur Flottenparade"], 1, "Terror als Herrschaftsmittel."),
      q("Was erzeugte Gestapo und Denunziation?", ["Nur Schulferien", "Ein Klima der Angst", "Nur die Goldene Bulle", "Nur den Wiener Kongress"], 1, "Kontrolle der Gesellschaft."),
    ]),
    step("opposition", "Ausschaltung der Opposition", ["opposition"], [
      q("Was geschah mit den Gewerkschaften 1933?", ["Sie wurden gestärkt", "Sie wurden zerschlagen", "Sie gründeten die EU", "Sie führten den Euro ein"], 1, "Mai 1933."),
      q("Was blieb als Einheitspartei übrig?", ["Nur die SPD allein", "Die NSDAP", "Nur die KPD allein", "Nur der Adel"], 1, "Einparteienstaat."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte thematisch als nächste Stufe der Verfolgung?", ["Nur Agrarreform", "Judenverfolgung bis 1939", "Nur die Hanse", "Nur 1848"], 1, "Nächste Folge."),
    ]),
  ],
  "konzentrationslager-frueh": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Ab wann gab es Konzentrationslager im NS-Staat?", ["1945", "Ab 1933", "1871", "1990"], 1, "Frühjahr 1933."),
      q("Welches Lager gilt als Modelllager?", ["Nur Versailles", "Dachau", "Nur die Hanse", "Nur Speyer 1030"], 1, "März 1933."),
    ]),
    step("dachau", "Dachau und das Modell", ["dachau"], [
      q("Wen inhaftierten die frühen Lager zuerst vor allem?", ["Nur Touristen", "Politische Gegner", "Nur Kaufleute der Hanse", "Nur Schulkinder"], 1, "Opposition."),
      q("Was ermöglichte die sogenannte Schutzhaft?", ["Nur Urlaub", "Haft ohne ordentliches Gerichtsverfahren", "Nur Kirchenbau", "Nur den Euro"], 1, "Willkür der Diktatur."),
      q("Wer übernahm die Kontrolle über Dachau?", ["Nur der Reichstag 1848", "Die SS", "Nur der Wiener Kongress", "Nur die Hanse"], 1, "Lagerorganisation."),
    ]),
    step("funktion", "Funktion in der Diktatur", ["funktion"], [
      q("Wozu dienten die frühen Lager politisch?", ["Nur Tourismuswerbung", "Einschüchterung und Ausschaltung der Opposition", "Nur Flottenbau", "Nur Agrarreform"], 1, "Terror als Herrschaftsmittel."),
      q("Wie verhalten sich frühe Lager zum späteren Holocaust?", ["Identisch in jedem Detail", "Sie sind Vorlauf derselben Diktatur, aber nicht dasselbe System", "Ohne jeden Zusammenhang", "Nur Schulstoff ohne Geschichte"], 1, "Historische Differenzierung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Diktatur & Terror", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 2."),
    ]),
  ],
  "judenverfolgung-bis-1939": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurden die Nürnberger Gesetze erlassen?", ["1919", "1935", "1945", "1871"], 1, "Rassegesetze zur Entrechtung."),
      q("Wann war der Novemberpogrom?", ["30. Januar 1933", "9./10. November 1938", "8. Mai 1945", "1918"], 1, "Eskalation der Verfolgung."),
    ]),
    step("entrechtung", "Entrechtung ab 1933", ["entrechtung"], [
      q("Was entzogen die Nürnberger Gesetze u. a.?", ["Nur Schulferien", "Volle Staatsbürgerrechte", "Nur die Hanseprivilegien", "Nur den Euro"], 1, "Rassistische Entrechtung."),
      q("Was begann bereits ab 1933 gegen jüdische Menschen?", ["Nur Agrarreform", "Boykott, Ausgrenzung und Entrechtung", "Nur Flottenbau", "Nur Kirchenbau"], 1, "Stufen der Verfolgung."),
    ]),
    step("pogrom", "Novemberpogrom 1938", ["pogrom"], [
      q("Was wurde beim Novemberpogrom u. a. zerstört?", ["Nur Burgen des Mittelalters", "Synagogen und jüdische Geschäfte", "Nur der Limes", "Nur die Goldene Bulle"], 1, "Organisierte Gewalt."),
      q("Wie war der Novemberpogrom organisiert?", ["Rein spontan ohne Staat", "Staatlich gelenkt", "Nur durch die Hanse", "Nur durch den Wiener Kongress"], 1, "Keine „Volkswut“."),
      q("Wohin wurden Tausende nach dem Pogrom verschleppt?", ["Nur in Urlaub", "In Konzentrationslager", "Nur nach Versailles zur Feier", "Nur zur Hanseversammlung"], 1, "Massenverhaftungen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgte später im Krieg auf die Entrechtung?", ["Sofortige Demokratie", "Der systematische Völkermord (Holocaust)", "Nur die Rückkehr zur Hanse", "Nur 1848"], 1, "Nächste Stufen."),
    ]),
  ],
  "nuernberger-gesetze": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann wurden die Nürnberger Gesetze erlassen?", ["1919", "1935", "1945", "1871"], 1, "September 1935."),
      q("Wo wurden sie verkündet?", ["Nur in Versailles", "In Nürnberg", "Nur in London", "Nur in der Hanse"], 1, "Reichsparteitag."),
    ]),
    step("inhalt", "Inhalt der Gesetze", ["inhalt"], [
      q("Was entzog das Reichsbürgergesetz?", ["Nur Schulferien", "Die volle Staatsbürgerschaft", "Nur Hanseprivilegien", "Nur den Euro"], 1, "Politische Entrechtung."),
      q("Was verbot das Blutschutzgesetz?", ["Nur Kirchenbau", "Ehen und Beziehungen zwischen Juden und Nichtjuden", "Nur Flottenbau", "Nur den Wiener Kongress"], 1, "Rassengesetz."),
      q("Was wurde damit zum Staatsrecht?", ["Nur Agrarreform", "Rassistischer Antisemitismus", "Nur die Goldene Bulle", "Nur 1848"], 1, "Unrechtsordnung."),
    ]),
    step("wirkung", "Wirkung und Einordnung", ["wirkung"], [
      q("Zwischen welchen Phasen stehen die Gesetze historisch?", ["Nur Mittelalter und Hanse", "Früher Entrechtung und späterer Eskalation/Holocaust", "Nur 1871 und EU", "Nur 1848 und 1990"], 1, "Stufenmodell der Verfolgung."),
      q("Wie sind die Nürnberger Gesetze zu bewerten?", ["Als neutrales Sportgesetz", "Als zentrales Dokument der NS-Unrechtsordnung", "Als Hanseprivileg", "Als Schulferienordnung"], 1, "Kritische Einordnung."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Zu welchem Parent-Thema gehört dieser Artikel?", ["Nur Goldene Zwanziger", "Judenverfolgung bis 1939", "Nur Bandkeramik", "Nur 1815"], 1, "Vertiefung Folge 3."),
    ]),
  ],
  "zweiter-weltkrieg": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann überfiel Deutschland Polen?", ["30. Januar 1933", "1. September 1939", "8. Mai 1945", "1918"], 1, "Kriegsbeginn in Europa."),
      q("Was begann damit in Europa?", ["Nur die Hanse", "Der Zweite Weltkrieg", "Nur der Wiener Kongress", "Nur 1848"], 1, "1939."),
    ]),
    step("beginn", "Überfall auf Polen und Kriegsbeginn", ["beginn"], [
      q("Wer erklärte Deutschland darauf den Krieg?", ["Nur die Schweiz allein", "Großbritannien und Frankreich", "Nur der Adel", "Nur die Hanse"], 1, "Alliierte Reaktion."),
      q("Wie ist der Angriff auf Polen einzuordnen?", ["Als Verteidigungskrieg", "Als Angriffskrieg", "Als Schulausflug", "Als Hanseprivileg"], 1, "Kritische Bewertung."),
    ]),
    step("verlauf", "Verlauf in Europa (Überblick)", ["verlauf"], [
      q("Wann überfiel Deutschland die Sowjetunion?", ["1918", "Juni 1941", "1871", "1990"], 1, "Ostkrieg."),
      q("Ab wann wendete sich die Kriegslage grob?", ["Sofort 1939 unbegrenzt", "Ab 1942/43", "Nur 1815", "Nur 1871"], 1, "Wendejahre."),
      q("Wann kapitulierte Deutschland?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Kriegsende in Europa."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was gehört in denselben historischen Zusammenhang?", ["Nur Agrarreform", "Der Holocaust", "Nur die Goldene Bulle", "Nur den Euro"], 1, "Nächste Folge."),
    ]),
  ],
  holocaust: [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Was war der Holocaust?", ["Nur ein Wirtschaftsabkommen", "Der systematische Völkermord an europäischen Jüdinnen und Juden", "Nur die Hanse", "Nur 1848"], 1, "Shoah."),
      q("Wie viele jüdische Opfer werden etwa genannt?", ["Etwa 600", "Etwa sechs Millionen", "Genau 50", "Null"], 1, "Historischer Konsens."),
    ]),
    step("voelkermord", "Systematischer Völkermord", ["voelkermord"], [
      q("Was dokumentiert die Wannsee-Konferenz 1942?", ["Nur Schulpläne", "Die Organisation von Deportation und Völkermord", "Nur Flottenbau", "Nur den Euro"], 1, "Bürokratie des Verbrechens."),
      q("War der Holocaust ein Zufall?", ["Ja, rein zufällig", "Nein; er war staatlich geplant und systematisch", "Nur ein Wetterereignis", "Nur ein Hanseprivileg"], 1, "Kritische Einordnung."),
      q("Was ist Leugnung des Holocausts?", ["Neutrale Meinung", "Geschichtsfälschung und Unrecht", "Nur Schulstoff ohne Wertung", "Nur Agrarreform"], 1, "Erinnerungspflicht."),
    ]),
    step("weitere-opfer", "Weitere Opfergruppen", ["weitere-opfer"], [
      q("Welche Minderheit wurde ebenfalls Opfer von Völkermord?", ["Nur Hansekaufleute", "Sinti und Roma", "Nur der Wiener Kongress", "Nur Schulkinder 1871"], 1, "Porajmos."),
      q("Welche weiteren Gruppen wurden u. a. verfolgt?", ["Nur Touristen", "Menschen mit Behinderung, politische Gegner, Homosexuelle u. a.", "Nur der Adel ohne Politik", "Nur die Hanse allein"], 1, "Weitere Opfergruppen."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Wozu dient die Bildungsarbeit hier?", ["Nur zur Kriegsverherrlichung", "Erinnerung, Aufklärung und Verantwortung", "Nur zur Flottenparade", "Nur zur Hansegründung"], 1, "Nächste Folge."),
    ]),
  ],
  "kriegsende-verantwortung": [
    step("steckbrief", "Steckbrief", ["steckbrief"], [
      q("Wann kapitulierte Deutschland bedingungslos?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Ende des Krieges in Europa."),
      q("Was endete damit politisch?", ["Nur die Hanse", "Die NS-Herrschaft", "Nur der Wiener Kongress", "Nur 1848"], 1, "Diktatur vorbei."),
    ]),
    step("kapitulation", "Kapitulation und Befreiung", ["kapitulation"], [
      q("Wer befreite die Lager?", ["Nur die NSDAP", "Alliierte Truppen", "Nur der Adel", "Nur die Hanse"], 1, "Befreiung 1944/45."),
      q("Was begannen 1945/46 in Nürnberg?", ["Nur Schulferien", "Prozesse gegen Hauptkriegsverbrecher", "Nur Flottenbau", "Nur den Euro"], 1, "Juristische Aufarbeitung."),
    ]),
    step("erinnerung", "Aufarbeitung und Erinnerungspflicht", ["erinnerung"], [
      q("Was meint Erinnerungspflicht?", ["Vergessen ohne Lernen", "Erinnern, Aufklären und Verantwortung", "Nur Kriegsverherrlichung", "Nur Agrarreform"], 1, "Demokratische Pflicht."),
      q("Was ist mit Verantwortung hier gemeint?", ["Nur Kollektivschuld jedes Kindes", "Politische und moralische Pflicht zu erinnern und Menschenwürde zu schützen", "Nur Hanseprivilegien", "Nur Kirchenbau"], 1, "Kritische Differenzierung."),
      q("Wie endet Saison 09 zeitlich?", ["1871", "Mit 1945", "Mit 1815", "Mit der Bandkeramik"], 1, "Kapitulation und Neubeginn."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Was folgt historisch als nächste Epoche?", ["Nur das Mittelalter", "Teilung und Wiedervereinigung", "Nur die Hanse erneut", "Nur 1848 allein"], 1, "Saison 10."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_09_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}

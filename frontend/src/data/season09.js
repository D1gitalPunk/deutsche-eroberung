import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season09-checkpoints";
import { ARTICLE_MACHTUEBERTRAGUNG_1933 } from "@/data/articles/machtuebertragung-1933";
import { ARTICLE_ERMAECHTIGUNGSGESETZ } from "@/data/articles/ermaechtigungsgesetz";
import { ARTICLE_DIKTATUR_TERROR } from "@/data/articles/diktatur-terror";
import { ARTICLE_KONZENTRATIONSLAGER_FRUEH } from "@/data/articles/konzentrationslager-frueh";
import { ARTICLE_JUDENVERFOLGUNG_BIS_1939 } from "@/data/articles/judenverfolgung-bis-1939";
import { ARTICLE_NUERNBERGER_GESETZE } from "@/data/articles/nuernberger-gesetze";
import { ARTICLE_ZWEITER_WELTKRIEG } from "@/data/articles/zweiter-weltkrieg";
import { ARTICLE_HOLOCAUST } from "@/data/articles/holocaust";
import { ARTICLE_KRIEGSENDE_VERANTWORTUNG } from "@/data/articles/kriegsende-verantwortung";

const SEO_ARTICLES = [
  ARTICLE_MACHTUEBERTRAGUNG_1933,
  ARTICLE_ERMAECHTIGUNGSGESETZ,
  ARTICLE_DIKTATUR_TERROR,
  ARTICLE_KONZENTRATIONSLAGER_FRUEH,
  ARTICLE_JUDENVERFOLGUNG_BIS_1939,
  ARTICLE_NUERNBERGER_GESETZE,
  ARTICLE_ZWEITER_WELTKRIEG,
  ARTICLE_HOLOCAUST,
  ARTICLE_KRIEGSENDE_VERANTWORTUNG,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_09 = {
  id: "epoche-09",
  num: "09",
  title: "NS-Zeit & Zweiter Weltkrieg",
  period: "1933 – 1945",
  image: IMG.library,
  sensitive: true,
  focus: "Machtübernahme, Holocaust, Zweiter Weltkrieg – faktisch und kritisch",
  overview:
    "Diese Epoche wird faktisch, quellenbasiert und kritisch behandelt. Die nationalsozialistische Diktatur verfolgte politische Gegner, entrechtete und ermordete sechs Millionen europäische Jüdinnen und Juden sowie Sinti und Roma und weitere Opfergruppen und entfesselte den verheerendsten Krieg der Geschichte. Ziel ist Erinnerung, Aufklärung und Verantwortung.",
  episodes: [
    ep("e09-1", 1, "Machtübertragung 1933", "1933", "30. Januar, Ermächtigungsgesetz, Gleichschaltung."),
    ep("e09-2", 2, "Diktatur & Terror", "1933 ff.", "Frühe Konzentrationslager, Gestapo, Ausschaltung der Opposition."),
    ep("e09-3", 3, "Judenverfolgung bis 1939", "1933 – 1939", "Nürnberger Gesetze, Novemberpogrom 1938."),
    ep("e09-4", 4, "Zweiter Weltkrieg", "1939 – 1945", "Überfall auf Polen; Kriegsverlauf in Europa."),
    ep("e09-5", 5, "Holocaust", "1941 – 1945", "Systematischer Völkermord; Sinti/Roma und weitere Opfer."),
    ep("e09-6", 6, "Kriegsende & Verantwortung", "1945", "Kapitulation, Befreiung, Erinnerungspflicht."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [
    { title: "30. Januar 1933", status: "geplant" },
    { title: "Erinnern & Verstehen", status: "geplant" },
  ],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q09-1", episode: "e09-1", title: "Quest: Machtübertragung 1933", status: "aktiv", questions: [
      q("Wann wurde Hitler Reichskanzler?", ["9. November 1918", "30. Januar 1933", "8. Mai 1945", "23. Mai 1949"], 1, "Machtübertragung."),
      q("Wer ernannte Hitler zum Reichskanzler?", ["Nur der Reichstag allein", "Paul von Hindenburg", "Nur Stresemann", "Nur Ebert"], 1, "Reichspräsident."),
      q("Wann wurde das Ermächtigungsgesetz beschlossen?", ["1919", "23. März 1933", "1939", "1945"], 1, "Gesetzgebungsvollmacht der Regierung."),
      q("Was setzte die Reichstagsbrandverordnung u. a. außer Kraft?", ["Nur Schulferien", "Zentrale Grundrechte", "Nur die Hanse", "Nur den Euro"], 1, "28. Februar 1933."),
      q("Was meint Gleichschaltung hier?", ["Nur Agrarreform", "Unterwerfung von Ländern, Parteien und Verbänden unter die NS-Herrschaft", "Nur Flottenbau", "Nur die Goldene Bulle"], 1, "Herrschaftsdurchdringung."),
      q("Wie bezeichnet man den 30. Januar 1933 sachlich oft?", ["Nur als Schulreform", "Als Machtübertragung", "Nur als Wirtschaftswunder", "Nur als Wiener Kongress"], 1, "Beginn der NS-Herrschaft."),
      q("Was konnte die Regierung nach dem Ermächtigungsgesetz?", ["Nur Kirchen bauen", "Gesetze ohne Parlament erlassen", "Nur die Hanse gründen", "Nur den Euro einführen"], 1, "Aushebelung der Gewaltenteilung."),
      q("Was folgte politisch auf Januar/März 1933?", ["Sofortige stabile Demokratie", "Der Aufbau der NS-Diktatur", "Nur Rückkehr Wilhelms II.", "Nur die EU"], 1, "Zerstörung der Weimarer Ordnung."),
    ] },
    { id: "q09-2", episode: "e09-2", title: "Quest: Diktatur & Terror", status: "aktiv", questions: [
      q("Ab wann gab es frühe Konzentrationslager?", ["1945", "Ab 1933", "1871", "1918"], 1, "Herrschaftsinstrument der Diktatur."),
      q("Wen inhaftierte das Regime 1933 zuerst vor allem?", ["Nur Touristen", "Politische Gegner", "Nur Hansekaufleute", "Nur Schulkinder"], 1, "Opposition und Linke."),
      q("Was war die Gestapo?", ["Nur ein Sportverein", "Die Geheime Staatspolizei", "Nur der Reichstag 1848", "Nur die Hanse"], 1, "Politische Verfolgung."),
      q("Was geschah mit den Gewerkschaften 1933?", ["Sie wurden gestärkt", "Sie wurden zerschlagen", "Sie gründeten die EU", "Sie führten den Euro ein"], 1, "Mai 1933."),
      q("Was blieb als Einheitspartei übrig?", ["Nur die SPD allein", "Die NSDAP", "Nur die KPD allein", "Nur der Adel"], 1, "Einparteienstaat."),
      q("Welches Lager gilt als Modelllager?", ["Nur Versailles", "Dachau", "Nur die Hanse", "Nur Speyer 1030"], 1, "März 1933."),
      q("Was ermöglichte die sogenannte Schutzhaft?", ["Nur Urlaub", "Haft ohne ordentliches Gerichtsverfahren", "Nur Kirchenbau", "Nur den Euro"], 1, "Willkür der Diktatur."),
      q("Was erzeugte Gestapo und Denunziation?", ["Nur Schulferien", "Ein Klima der Angst", "Nur die Goldene Bulle", "Nur den Wiener Kongress"], 1, "Kontrolle der Gesellschaft."),
    ] },
    { id: "q09-3", episode: "e09-3", title: "Quest: Judenverfolgung bis 1939", status: "aktiv", questions: [
      q("Wann wurden die Nürnberger Gesetze erlassen?", ["1919", "1935", "1945", "1871"], 1, "Rassegesetze zur Entrechtung."),
      q("Wann war der Novemberpogrom?", ["30. Januar 1933", "9./10. November 1938", "8. Mai 1945", "1918"], 1, "Eskalation der Verfolgung."),
      q("Was entzogen die Nürnberger Gesetze u. a.?", ["Nur Schulferien", "Volle Staatsbürgerrechte", "Nur die Hanseprivilegien", "Nur den Euro"], 1, "Rassistische Entrechtung."),
      q("Was wurde beim Novemberpogrom u. a. zerstört?", ["Nur Burgen des Mittelalters", "Synagogen und jüdische Geschäfte", "Nur der Limes", "Nur die Goldene Bulle"], 1, "Organisierte Gewalt."),
      q("Wie war der Novemberpogrom organisiert?", ["Rein spontan ohne Staat", "Staatlich gelenkt", "Nur durch die Hanse", "Nur durch den Wiener Kongress"], 1, "Keine „Volkswut“."),
      q("Was begann bereits ab 1933 gegen jüdische Menschen?", ["Nur Agrarreform", "Boykott, Ausgrenzung und Entrechtung", "Nur Flottenbau", "Nur Kirchenbau"], 1, "Stufen der Verfolgung."),
      q("Was entzog das Reichsbürgergesetz?", ["Nur Schulferien", "Die volle Staatsbürgerschaft", "Nur Hanseprivilegien", "Nur den Euro"], 1, "Politische Entrechtung."),
      q("Was verbot das Blutschutzgesetz?", ["Nur Kirchenbau", "Ehen und Beziehungen zwischen Juden und Nichtjuden", "Nur Flottenbau", "Nur den Wiener Kongress"], 1, "Rassengesetz."),
    ] },
    { id: "q09-4", episode: "e09-4", title: "Quest: Zweiter Weltkrieg", status: "aktiv", questions: [
      q("Wann überfiel Deutschland Polen?", ["30. Januar 1933", "1. September 1939", "8. Mai 1945", "1918"], 1, "Kriegsbeginn in Europa."),
      q("Was begann damit in Europa?", ["Nur die Hanse", "Der Zweite Weltkrieg", "Nur der Wiener Kongress", "Nur 1848"], 1, "1939."),
      q("Wer erklärte Deutschland darauf den Krieg?", ["Nur die Schweiz allein", "Großbritannien und Frankreich", "Nur der Adel", "Nur die Hanse"], 1, "Alliierte Reaktion."),
      q("Wann überfiel Deutschland die Sowjetunion?", ["1918", "Juni 1941", "1871", "1990"], 1, "Ostkrieg."),
      q("Ab wann wendete sich die Kriegslage grob?", ["Sofort 1939 unbegrenzt", "Ab 1942/43", "Nur 1815", "Nur 1871"], 1, "Wendejahre."),
      q("Wann kapitulierte Deutschland?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Kriegsende in Europa."),
      q("Wie ist der Angriff auf Polen einzuordnen?", ["Als Verteidigungskrieg", "Als Angriffskrieg", "Als Schulausflug", "Als Hanseprivileg"], 1, "Kritische Bewertung."),
      q("Was gehört in denselben historischen Zusammenhang?", ["Nur Agrarreform", "Der Holocaust", "Nur die Goldene Bulle", "Nur den Euro"], 1, "Nächste Folge."),
    ] },
    { id: "q09-5", episode: "e09-5", title: "Quest: Holocaust", status: "aktiv", questions: [
      q("Was war der Holocaust?", ["Nur ein Wirtschaftsabkommen", "Der systematische Völkermord an europäischen Jüdinnen und Juden", "Nur die Hanse", "Nur 1848"], 1, "Shoah."),
      q("Wie viele jüdische Opfer werden etwa genannt?", ["Etwa 600", "Etwa sechs Millionen", "Genau 50", "Null"], 1, "Historischer Konsens."),
      q("Welche Minderheit wurde ebenfalls Opfer von Völkermord?", ["Nur Hansekaufleute", "Sinti und Roma", "Nur der Wiener Kongress", "Nur Schulkinder 1871"], 1, "Porajmos."),
      q("Was dokumentiert die Wannsee-Konferenz 1942?", ["Nur Schulpläne", "Die Organisation von Deportation und Völkermord", "Nur Flottenbau", "Nur den Euro"], 1, "Bürokratie des Verbrechens."),
      q("War der Holocaust ein Zufall?", ["Ja, rein zufällig", "Nein; er war staatlich geplant und systematisch", "Nur ein Wetterereignis", "Nur ein Hanseprivileg"], 1, "Kritische Einordnung."),
      q("Welche weiteren Gruppen wurden u. a. verfolgt?", ["Nur Touristen", "Menschen mit Behinderung, politische Gegner, Homosexuelle u. a.", "Nur der Adel ohne Politik", "Nur die Hanse allein"], 1, "Weitere Opfergruppen."),
      q("Was ist Leugnung des Holocausts?", ["Neutrale Meinung", "Geschichtsfälschung und Unrecht", "Nur Schulstoff ohne Wertung", "Nur Agrarreform"], 1, "Erinnerungspflicht."),
      q("Wozu dient die Bildungsarbeit hier?", ["Nur zur Kriegsverherrlichung", "Erinnerung, Aufklärung und Verantwortung", "Nur zur Flottenparade", "Nur zur Hansegründung"], 1, "Aufklärung."),
    ] },
    { id: "q09-6", episode: "e09-6", title: "Quest: Kriegsende & Verantwortung", status: "aktiv", questions: [
      q("Wann kapitulierte Deutschland bedingungslos?", ["1933", "Mai 1945", "1918 erneut", "1871"], 1, "Ende des Krieges in Europa."),
      q("Was endete damit politisch?", ["Nur die Hanse", "Die NS-Herrschaft", "Nur der Wiener Kongress", "Nur 1848"], 1, "Diktatur vorbei."),
      q("Wer befreite die Lager?", ["Nur die NSDAP", "Alliierte Truppen", "Nur der Adel", "Nur die Hanse"], 1, "Befreiung 1944/45."),
      q("Was begannen 1945/46 in Nürnberg?", ["Nur Schulferien", "Prozesse gegen Hauptkriegsverbrecher", "Nur Flottenbau", "Nur den Euro"], 1, "Juristische Aufarbeitung."),
      q("Was meint Erinnerungspflicht?", ["Vergessen ohne Lernen", "Erinnern, Aufklären und Verantwortung", "Nur Kriegsverherrlichung", "Nur Agrarreform"], 1, "Demokratische Pflicht."),
      q("Was ist mit Verantwortung hier gemeint?", ["Nur Kollektivschuld jedes Kindes", "Politische und moralische Pflicht zu erinnern und Menschenwürde zu schützen", "Nur Hanseprivilegien", "Nur Kirchenbau"], 1, "Kritische Differenzierung."),
      q("Wie endet Saison 09 zeitlich?", ["1871", "Mit 1945", "Mit 1815", "Mit der Bandkeramik"], 1, "Kapitulation und Neubeginn."),
      q("Was folgt historisch als nächste Epoche?", ["Nur das Mittelalter", "Teilung und Wiedervereinigung", "Nur die Hanse erneut", "Nur 1848 allein"], 1, "Saison 10."),
    ] },
  ],
};

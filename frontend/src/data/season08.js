import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season08-checkpoints";
import { ARTICLE_NOVEMBERREVOLUTION } from "@/data/articles/novemberrevolution";
import { ARTICLE_WEIMARER_VERFASSUNG } from "@/data/articles/weimarer-verfassung";
import { ARTICLE_VERSAILLES } from "@/data/articles/versailles";
import { ARTICLE_DOLCHSTOSSLEGENDE } from "@/data/articles/dolchstosslegende";
import { ARTICLE_KRISENJAHRE_WEIMAR } from "@/data/articles/krisenjahre-weimar";
import { ARTICLE_HYPERINFLATION_1923 } from "@/data/articles/hyperinflation-1923";
import { ARTICLE_GOLDENE_ZWANZIGER } from "@/data/articles/goldene-zwanziger";
import { ARTICLE_WELTWIRTSCHAFTSKRISE } from "@/data/articles/weltwirtschaftskrise";
import { ARTICLE_ZERSTOERUNG_DEMOKRATIE } from "@/data/articles/zerstoerung-demokratie";

const SEO_ARTICLES = [
  ARTICLE_NOVEMBERREVOLUTION,
  ARTICLE_WEIMARER_VERFASSUNG,
  ARTICLE_VERSAILLES,
  ARTICLE_DOLCHSTOSSLEGENDE,
  ARTICLE_KRISENJAHRE_WEIMAR,
  ARTICLE_HYPERINFLATION_1923,
  ARTICLE_GOLDENE_ZWANZIGER,
  ARTICLE_WELTWIRTSCHAFTSKRISE,
  ARTICLE_ZERSTOERUNG_DEMOKRATIE,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_08 = {
  id: "epoche-08", num: "08", title: "Weimarer Republik", period: "1918 – 1933", image: IMG.doc,
  focus: "Revolution, Hyperinflation, Krise der Demokratie",
  overview: "Die erste deutsche Demokratie kämpfte mit Versailler Vertrag, Putschversuchen, Hyperinflation 1923 und Weltwirtschaftskrise – und erlebte zugleich eine kulturelle Blüte.",
  episodes: [
    ep("e08-1", 1, "Novemberrevolution & Republik", "1918/19", "Abdankung, Räte, Weimarer Verfassung."),
    ep("e08-2", 2, "Versailles & Nachkrieg", "1919 ff.", "Versailler Vertrag; Dolchstoßlegende kritisch einordnen."),
    ep("e08-3", 3, "Krisenjahre", "1919 – 1923", "Kapp-Putsch, Hitlerputsch 1923, Hyperinflation."),
    ep("e08-4", 4, "Goldene Zwanziger", "1924 – 1929", "Relative Stabilisierung, Kultur, Stresemann."),
    ep("e08-5", 5, "Weltwirtschaftskrise", "1929 ff.", "Massenarbeitslosigkeit, politische Radikalisierung."),
    ep("e08-6", 6, "Zerstörung der Demokratie", "1930 – 1933", "Präsidialkabinette; Machtübertragung 30. Januar 1933."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Novemberrevolution", status: "geplant" }, { title: "30. Januar 1933", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q08-1", episode: "e08-1", title: "Quest: Novemberrevolution & Republik", status: "aktiv", questions: [
      q("Wann wurde in Berlin die Republik ausgerufen?", ["1871", "9. November 1918", "30. Januar 1933", "1949"], 1, "Höhepunkt der Novemberrevolution."),
      q("Wer verlor 1918 den deutschen Kaiserthron?", ["Wilhelm I.", "Wilhelm II.", "Friedrich III. erneut", "Franz II."], 1, "Ende der Monarchie."),
      q("Was entstanden vielerorts 1918/19?", ["Nur Fürstenhöfe neu", "Arbeiter- und Soldatenräte", "Nur die Hanse", "Nur der Rheinbund"], 1, "Übergangsorgane der Revolution."),
      q("Wie hieß die provisorische Reichsregierung?", ["Nur der Bundesrat 1871", "Rat der Volksbeauftragten", "Nur der Wiener Kongress", "Nur der Reichstag 1848"], 1, "Nach dem 10. November 1918."),
      q("Wann wurde die Nationalversammlung gewählt?", ["1914", "Januar 1919", "1933", "1945"], 1, "Verfassunggebende Versammlung."),
      q("Wo tagte die Nationalversammlung 1919?", ["Nur in Königsberg", "In Weimar", "Nur in Versailles", "Nur in London"], 1, "Name der Republik."),
      q("Wann trat die Weimarer Verfassung in Kraft?", ["1871", "11. August 1919", "30. Januar 1933", "1949"], 1, "Weimarer Reichsverfassung."),
      q("Was erlaubte Artikel 48?", ["Nur Schulferien", "Notverordnungen des Reichspräsidenten", "Nur die Hanse", "Nur Königswahl"], 1, "Notstandsartikel."),
    ] },
    { id: "q08-2", episode: "e08-2", title: "Quest: Versailles & Nachkrieg", status: "aktiv", questions: [
      q("Wann wurde der Versailler Vertrag unterzeichnet?", ["11. November 1918", "28. Juni 1919", "30. Januar 1933", "1871"], 1, "Friedensvertrag mit Deutschland."),
      q("Was verlor Deutschland u. a.?", ["Nur den Euro", "Gebiete und alle Kolonien", "Nur die Hanseprivilegien", "Nur das Wahlrecht der Männer"], 1, "Territoriale und koloniale Verluste."),
      q("Was geschah mit dem Militär?", ["Unbegrenzte Aufrüstung", "Starke Abrüstung und Begrenzung der Reichswehr", "Nur Bau neuer Schlachtflotten", "Sofortige NATO-Mitgliedschaft"], 1, "Vertragsbestimmungen."),
      q("Was sind Reparationen hier?", ["Nur Schulferien", "Zahlungs- und Sachleistungen nach dem Krieg", "Nur Kirchensteuern", "Nur Agrarzölle ohne Krieg"], 1, "Lasten des Friedensvertrags."),
      q("Was regelte Artikel 231?", ["Nur Schulpläne", "Die Verantwortung für den Krieg", "Nur den Rheinbund", "Nur die Goldene Bulle"], 1, "Umstrittene Klausel."),
      q("Was behauptete die Dolchstoßlegende?", ["Sofortiger Sieg 1918", "Das Heer sei unbesiegt und von der Heimat verraten worden", "Nur Agrarreform", "Nur Hanseprivilegien"], 1, "Propagandaerzählung."),
      q("Wie bewerten Historiker die Dolchstoßlegende?", ["Als korrekte Kriegserklärung", "Als falsch / widerlegt", "Als neutrales Wetterphänomen", "Als Schulgesetz"], 1, "Geschichtsfälschung."),
      q("Wozu diente die Dolchstoßlegende politisch?", ["Nur zur Schulreform", "Zur Delegitimierung der Weimarer Republik", "Nur zur Flottenbau-Feier", "Nur zur Hansegründung"], 1, "Hetze gegen die Demokratie."),
    ] },
    { id: "q08-3", episode: "e08-3", title: "Quest: Krisenjahre", status: "aktiv", questions: [
      q("Wann fand der Kapp-Putsch statt?", ["1914", "März 1920", "1933", "1945"], 1, "Rechtsputsch gegen die Republik."),
      q("Wann war der Hitlerputsch?", ["März 1920", "8./9. November 1923", "1918", "1929"], 1, "In München."),
      q("Wo versuchte Hitler 1923 den Putsch?", ["Berlin allein", "München", "Nur Versailles", "Nur Kiel"], 1, "Bayern."),
      q("Was half 1920 gegen den Kapp-Putsch mit?", ["Nur der Wiener Kongress", "Ein Generalstreik", "Nur die Hanse", "Nur 1848"], 1, "Breite Ablehnung."),
      q("Wann war die Hyperinflation besonders extrem?", ["1871", "1923", "1949", "1990"], 1, "Währungskollaps."),
      q("Wer besetzte 1923 das Ruhrgebiet?", ["Nur die USA allein", "Frankreich und Belgien", "Nur die Schweiz", "Nur Polen allein ohne Anlass"], 1, "Reparationskonflikt."),
      q("Welche Währung half bei der Stabilisierung 1923?", ["Nur der Euro 1999", "Die Rentenmark", "Nur der Taler 1519", "Nur Bitcoin"], 1, "November 1923."),
      q("Wie endeten Kapp- und Hitlerputsch?", ["Sofortige Diktatur", "Sie scheiterten", "Sofortige EU", "Nur Kolonialreich"], 1, "Republik überlebte die Putsche."),
    ] },
    { id: "q08-4", episode: "e08-4", title: "Quest: Goldene Zwanziger", status: "aktiv", questions: [
      q("Was meint „Goldene Zwanziger“ hier?", ["Nur das Kaiserreich 1871", "Relative Stabilisierung und Kulturblüte in den mittleren 1920ern", "Nur 1933–1945", "Nur die Hyperinflation"], 1, "Mittlere Weimarer Phase."),
      q("Wer prägte die Außenpolitik dieser Phase besonders?", ["Nur Wilhelm II.", "Gustav Stresemann", "Nur Hitler als Außenminister 1924", "Nur Metternich"], 1, "Verständigungspolitik."),
      q("Wann war Locarno?", ["1918", "1925", "1933", "1945"], 1, "Westverträge."),
      q("Wann trat Deutschland dem Völkerbund bei?", ["1919 sofort ohne Krise", "1926", "1933", "1871"], 1, "Unter Stresemann."),
      q("Was erleichterte 1924 die wirtschaftliche Erholung mit?", ["Nur der Rheinbund", "Der Dawes-Plan", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Reparationen und Kredite."),
      q("Welche Stadt galt als Kulturmetropole der Zeit?", ["Nur Versailles allein", "Berlin", "Nur das mittelalterliche Aachen allein", "Nur Speyer 1030"], 1, "Moderne und Experimente."),
      q("Was blieb trotz Erholung riskant?", ["Nur Klosterbau", "Abhängigkeit von Auslandskrediten", "Nur die Hanseflotte", "Nur der Limes"], 1, "Anfälligkeit für Schocks."),
      q("Womit endete die relative Stabilität weitgehend?", ["Nur 1848", "Mit der Weltwirtschaftskrise ab 1929", "Nur mit 1871", "Nur mit dem Wiener Kongress"], 1, "Nächste Folge."),
    ] },
    { id: "q08-5", episode: "e08-5", title: "Quest: Weltwirtschaftskrise", status: "aktiv", questions: [
      q("Wann begann die Weltwirtschaftskrise international?", ["1918", "1929", "1871", "1945"], 1, "Börsencrash in den USA."),
      q("Wie hoch lag die Arbeitslosigkeit Anfang der 1930er ungefähr?", ["Unter 100.000", "Über 6 Millionen", "Genau 500", "Null"], 1, "Massenarbeitslosigkeit."),
      q("Welche Partei wuchs nach 1930 besonders stark?", ["Nur das Zentrum 1871", "Die NSDAP", "Nur die Hansepartei", "Nur die SPD ohne Wandel"], 1, "Rechtsextreme Radikalisierung."),
      q("Welche linksextreme Partei gewann ebenfalls?", ["Nur die DNVP allein", "Die KPD", "Nur der Adel ohne Partei", "Nur die Flottenliga"], 1, "Politische Extreme."),
      q("Warum war Deutschland besonders verwundbar?", ["Nur wegen Klosterbau", "Exportabhängigkeit und Auslandskredite", "Nur wegen der Hanse 1367", "Nur wegen 1848"], 1, "Wirtschaftsstruktur."),
      q("Was geschah mit der politischen Mitte?", ["Sie wuchs unbegrenzt", "Sie geriet unter Druck / schrumpfte relativ", "Sie gründete nur den Rheinbund", "Sie verschwand 1815"], 1, "Radikalisierung."),
      q("Was wurde parlamentarisch schwieriger?", ["Nur Schulferien", "Stabile Mehrheiten", "Nur Kirchenbau", "Nur Kolonialämter"], 1, "Krise der Demokratie."),
      q("Wohin führte die Entwicklung politisch weiter?", ["Sofort zur EU 1929", "Zu Präsidialkabinetten und 1933", "Nur zum Wiener Kongress", "Nur zur Reichsgründung 1871"], 1, "Nächste Folge."),
    ] },
    { id: "q08-6", episode: "e08-6", title: "Quest: Zerstörung der Demokratie", status: "aktiv", questions: [
      q("Ab wann regierten vor allem Präsidialkabinette?", ["1919 sofort ohne Krise", "Ab 1930", "1871", "1949"], 1, "Krise der parlamentarischen Mehrheit."),
      q("Welcher Verfassungsartikel ermöglichte Notverordnungen?", ["Nur Artikel 1 GG 1949", "Artikel 48", "Nur die Goldene Bulle", "Nur Karlsbad 1819"], 1, "Weimarer Notstand."),
      q("Wer war Reichspräsident 1933?", ["Ebert erneut", "Paul von Hindenburg", "Nur Wilhelm II.", "Adenauer"], 1, "Ernannte Hitler."),
      q("Wann wurde Hitler Reichskanzler?", ["9. November 1918", "30. Januar 1933", "28. Juni 1919", "11. August 1919"], 1, "Machtübertragung."),
      q("Wer ernannte Hitler zum Reichskanzler?", ["Nur der Reichstag allein ohne Präsident", "Hindenburg", "Nur Stresemann 1926", "Nur Ebert 1919"], 1, "Reichspräsident."),
      q("Wie bezeichnet man den 30. Januar 1933 sachlich oft?", ["Nur als Schulreform", "Als Machtübertragung", "Nur als Hanseprivileg", "Nur als Wiener Kongress"], 1, "Beginn der NS-Herrschaft."),
      q("Was geschah mit dem Parlament in der Präsidialphase?", ["Es wurde gestärkt unbegrenzt", "Es wurde faktisch entmachtet", "Es gründete nur den Rheinbund", "Es verschwand 1815"], 1, "Notverordnungsregime."),
      q("Was folgte auf den 30. Januar 1933?", ["Sofortige stabile Demokratie", "Der Aufbau der NS-Diktatur", "Nur die Rückkehr Wilhelms II.", "Nur die Hanse"], 1, "Zerstörung der Weimarer Ordnung."),
    ] },
  ],
};

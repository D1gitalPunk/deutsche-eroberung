import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season05-checkpoints";
import { ARTICLE_WESTFAELISCHER_FRIEDE } from "@/data/articles/westfaelischer-friede";
import { ARTICLE_GROSSER_KURFUERST } from "@/data/articles/grosser-kurfuerst";
import { ARTICLE_KOENIG_IN_PREUSSEN } from "@/data/articles/koenig-in-preussen";
import { ARTICLE_SOLDATENKOENIG } from "@/data/articles/soldatenkoenig";
import { ARTICLE_FRIEDRICH_II_SCHLESIEN } from "@/data/articles/friedrich-ii-schlesien";
import { ARTICLE_SANSSOUCI } from "@/data/articles/sanssouci";
import { ARTICLE_SIEBENJAEHRIGER_KRIEG } from "@/data/articles/siebenjaehriger-krieg";
import { ARTICLE_AUFKLAERUNG_DEUTSCHLAND } from "@/data/articles/aufklaerung-deutschland";
import { ARTICLE_KANT } from "@/data/articles/kant";

const SEO_ARTICLES = [
  ARTICLE_WESTFAELISCHER_FRIEDE,
  ARTICLE_GROSSER_KURFUERST,
  ARTICLE_KOENIG_IN_PREUSSEN,
  ARTICLE_SOLDATENKOENIG,
  ARTICLE_FRIEDRICH_II_SCHLESIEN,
  ARTICLE_SANSSOUCI,
  ARTICLE_SIEBENJAEHRIGER_KRIEG,
  ARTICLE_AUFKLAERUNG_DEUTSCHLAND,
  ARTICLE_KANT,
].map(withCheckpoints);

const ep = (id, num, title, period, summary) => ({ id, num, title, period, summary });

export const SEASON_05 = {
  id: "epoche-05", num: "05", title: "Absolutismus & Aufstieg Preußens", period: "1648 – 1806", image: IMG.castle,
  focus: "Aufstieg Preußens, Friedrich der Große, Aufklärung",
  overview: "Nach 1648 bauten Fürsten ihre Macht aus. Brandenburg-Preußen stieg zur Großmacht auf, Friedrich II. führte Kriege um Schlesien und gab sich als aufgeklärter Herrscher. Kant, Lessing und Mendelssohn prägten die Aufklärung.",
  episodes: [
    ep("e05-1", 1, "Westfälischer Friede", "1648", "Souveränität der Fürsten und Ende des Dreißigjährigen Kriegs."),
    ep("e05-2", 2, "Der Große Kurfürst", "1640 – 1688", "Heer, Peuplierung und die Basis Brandenburg-Preußens."),
    ep("e05-3", 3, "König in Preußen", "1701 – 1740", "Krönung 1701 und der Soldatenkönig."),
    ep("e05-4", 4, "Friedrich II. und Schlesien", "1740 – 1756", "Schlesische Kriege, Sanssouci, aufgeklärter Absolutismus."),
    ep("e05-5", 5, "Siebenjähriger Krieg", "1756 – 1763", "Großmachtstatus und Frieden von Hubertusburg."),
    ep("e05-6", 6, "Deutsche Aufklärung", "18. Jh.", "Kant, Lessing, Mendelssohn – Vernunft und Toleranz."),
  ],
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Sanssouci – König ohne Sorge", status: "geplant" }, { title: "Hubertusburg 1763", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    { id: "q05-1", episode: "e05-1", title: "Quest: Westfalen 1648", status: "aktiv", questions: [
      q("In welchem Jahr wurde der Westfälische Friede geschlossen?", ["1555", "1618", "1648", "1701"], 2, "Er beendete den Dreißigjährigen Krieg."),
      q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Verhandlungen ab 1643 in beiden Städten."),
      q("Was stärkte der Westfälische Friede besonders?", ["Nur den Papst", "Die Landeshoheit der Reichsstände", "Nur die Hanse", "Nur Frankreichs König"], 1, "Grundlage für Absolutismus in den Territorien."),
      q("Welche Konfession wurde 1648 reichsrechtlich anerkannt?", ["Nur Lutheraner", "Nur Katholiken", "Reformierte (Calvinisten)", "Nur Täufer"], 2, "1555 noch ausgeschlossen."),
      q("Wann begannen die Verhandlungen etwa?", ["1618", "1643", "1685", "1740"], 1, "Ab 1643 in Münster und Osnabrück."),
      q("Welches Normaljahr galt für den Konfessionsbesitz?", ["1555", "1618", "1624", "1648"], 2, "Besitzstand in Religionssachen."),
      q("Wofür legte Westfalen den Rahmen?", ["Für die Hanse", "Für Absolutismus in den Territorien", "Für den Bauernkrieg", "Für die Goldene Bulle"], 1, "Fürsten bauten Heer und Verwaltung aus."),
      q("Welchen Krieg beendete der Westfälische Friede?", ["Siebenjährigen Krieg", "Dreißigjährigen Krieg", "Ersten Schlesischen Krieg", "Bauernkrieg"], 1, "1618–1648."),
    ] },
    { id: "q05-2", episode: "e05-2", title: "Quest: Großer Kurfürst", status: "aktiv", questions: [
      q("Wie hieß der „Große Kurfürst“ mit Vornamen?", ["Friedrich Wilhelm", "Friedrich II.", "Wilhelm I.", "August der Starke"], 0, "Kurfürst von Brandenburg 1640–1688."),
      q("Wann regierte der Große Kurfürst?", ["1517–1546", "1640–1688", "1701–1713", "1740–1786"], 1, "Nach und während des Dreißigjährigen Kriegs."),
      q("Was baute er dauerhaft auf?", ["Nur eine Flotte", "Ein stehendes Heer", "Nur Universitäten", "Nur die Hanse"], 1, "Kern späterer preußischer Militärmacht."),
      q("Was bedeutet Peuplierung?", ["Nur Steuererhöhung", "Ansiedlung von Siedlern zur Bevölkerungsförderung", "Abschaffung der Armee", "Papstwahl"], 1, "Nach der Kriegsverwüstung."),
      q("Wann wurde das Edikt von Potsdam erlassen?", ["1648", "1675", "1685", "1701"], 2, "Aufnahme französischer Hugenotten."),
      q("Wen nahm das Edikt von Potsdam besonders auf?", ["Nur Osmanen", "Französische Hugenotten", "Nur Schweden", "Nur Habsburger"], 1, "Nach Aufhebung des Edikts von Nantes."),
      q("Wo siegte Brandenburg 1675?", ["Bei Lützen", "Bei Fehrbellin", "Bei Rossbach", "Bei Leuthen"], 1, "Gegen schwedische Truppen."),
      q("Welches Territorium prägte er entscheidend?", ["Bayern allein", "Brandenburg-Preußen", "Nur die Schweiz", "Nur Sachsen"], 1, "Basis für den späteren Aufstieg."),
    ] },
    { id: "q05-3", episode: "e05-3", title: "Quest: Königskrone & Drill", status: "aktiv", questions: [
      q("Wann wurde Friedrich I. zum König in Preußen gekrönt?", ["1648", "1685", "1701", "1740"], 2, "Am 18. Januar 1701."),
      q("Wo fand die Krönung statt?", ["Berlin", "Königsberg", "Potsdam", "Breslau"], 1, "Im Herzogtum Preußen."),
      q("Wie lautete der Titel von 1701?", ["Kaiser von Deutschland", "König in Preußen", "König von Brandenburg", "Herzog von Österreich"], 1, "Bezug auf Preußen außerhalb des Reichs."),
      q("Wer folgte 1713 auf dem Thron?", ["Friedrich II.", "Friedrich Wilhelm I.", "Leopold I.", "Maria Theresia"], 1, "Der Soldatenkönig."),
      q("Welchen Beinamen trägt Friedrich Wilhelm I.?", ["Großer Kurfürst", "Soldatenkönig", "Alter Fritz", "Barbarossa"], 1, "Wegen Heerespolitik und Disziplin."),
      q("Was ist das Kantonsystem?", ["Nur ein Steuersystem", "Rekrutierung nach Landeskantonen", "Eine Universität", "Ein Friedensvertrag"], 1, "Regimenter wurden Kantonen zugeordnet."),
      q("Wen sammelte der König als „Lange Kerls“?", ["Nur Gelehrte", "Besonders große Soldaten", "Nur Kaufleute", "Nur Bauern"], 1, "Potsdamer Riesengarde."),
      q("Was prägte die Herrschaft Friedrich Wilhelms I. innen?", ["Nur Anarchie", "Einen strengen Beamtenstaat", "Nur Demokratie", "Nur die Hanse"], 1, "Zentrale Verwaltung und Disziplin."),
    ] },
    { id: "q05-4", episode: "e05-4", title: "Quest: Schlesien & Sanssouci", status: "aktiv", questions: [
      q("Wann wurde Friedrich II. König?", ["1701", "1713", "1740", "1756"], 2, "Tod des Soldatenkönigs."),
      q("Wann fand der Erste Schlesische Krieg statt?", ["1648–1650", "1740–1742", "1756–1763", "1813–1815"], 1, "Eroberung Schlesiens."),
      q("Wann war der Zweite Schlesische Krieg?", ["1740–1742", "1744–1745", "1756–1763", "1701–1713"], 1, "Verteidigung gegen Maria Theresia."),
      q("Welcher Frieden bestätigte 1745 Schlesien für Preußen?", ["Westfälischer Friede", "Frieden von Dresden", "Hubertusburg", "Augsburger Religionsfriede"], 1, "Vorläufige Sicherung des Besitzes."),
      q("Gegen wen kämpfte Friedrich um Schlesien?", ["Nur gegen Frankreich", "Gegen Maria Theresia / Österreich", "Nur gegen Schweden", "Nur gegen die Hanse"], 1, "Habsburgisches Erbe."),
      q("Wo liegt Schloss Sanssouci?", ["Königsberg", "Potsdam", "Breslau", "Wien"], 1, "Sommerresidenz Friedrichs II."),
      q("Was bedeutet „Sanssouci“?", ["Große Festung", "Ohne Sorge", "König von Preußen", "Stehendes Heer"], 1, "Aus dem Französischen."),
      q("Was kennzeichnet aufgeklärten Absolutismus?", ["Abschaffung der Monarchie", "Reformen von oben bei bleibender Alleinherrschaft", "Nur Demokratie", "Nur Kirchenstaat"], 1, "König als „erster Diener des Staates“."),
    ] },
    { id: "q05-5", episode: "e05-5", title: "Quest: Hubertusburg", status: "aktiv", questions: [
      q("Wann fand der Siebenjährige Krieg statt?", ["1648–1655", "1740–1745", "1756–1763", "1813–1815"], 2, "Europäischer Großkonflikt."),
      q("Welcher Frieden beendete den Krieg in Mitteleuropa?", ["Westfälischer Friede", "Frieden von Dresden", "Hubertusburg", "Versailles 1919"], 2, "15. Februar 1763."),
      q("Was blieb nach Hubertusburg bei Preußen?", ["Nur Bayern", "Schlesien", "Nur Elsass", "Nur die Schweiz"], 1, "Status quo ante."),
      q("Gegen wen kämpfte Preußen unter anderem?", ["Nur gegen die Hanse", "Gegen Österreich, Frankreich und Russland", "Nur gegen England", "Nur gegen die Osmanen"], 1, "Große Koalition."),
      q("Welches politische Ergebnis hatte der Krieg für Preußen?", ["Untergang", "Anerkennung als Großmacht", "Verlust aller Provinzen", "Ende der Monarchie"], 1, "Neben den anderen Großmächten."),
      q("Wer war preußischer König im Krieg?", ["Friedrich Wilhelm I.", "Friedrich II.", "Friedrich I.", "Wilhelm I."], 1, "Seit 1740."),
      q("Wohin marschierte Friedrich 1756 zuerst ein?", ["Nach Frankreich", "Nach Sachsen", "Nach Spanien", "Nach Rom"], 1, "Präventivschlag."),
      q("In welchem Jahr wurde Hubertusburg geschlossen?", ["1745", "1756", "1763", "1786"], 2, "Ende des Krieges in Mitteleuropa."),
    ] },
    { id: "q05-6", episode: "e05-6", title: "Quest: Vernunft & Toleranz", status: "aktiv", questions: [
      q("Wo wirkte Immanuel Kant?", ["Weimar", "Königsberg", "Wien", "Paris"], 1, "Ostpreußen."),
      q("Was bedeutet „Sapere aude“?", ["Gehorche dem König", "Wage es, dich deines eigenen Verstandes zu bedienen", "Nur Krieg führen", "Nur Latein lernen"], 1, "Motto der Aufklärung bei Kant 1784."),
      q("Welches Drama Lessings thematisiert Toleranz?", ["Faust", "Nathan der Weise", "Die Räuber", "Wilhelm Tell"], 1, "1779; Ringparabel."),
      q("Wann erschien „Nathan der Weise“?", ["1648", "1701", "1779", "1848"], 2, "Lessing."),
      q("Wer war Moses Mendelssohn?", ["Nur ein General", "Philosoph der Haskala / jüdischen Aufklärung", "Nur ein Kurfürst", "Nur ein Papst"], 1, "Freund Lessings."),
      q("Wann erschien die Kritik der reinen Vernunft?", ["1648", "1740", "1781", "1848"], 2, "Hauptwerk Kants."),
      q("Was betonte die Aufklärung besonders?", ["Nur Aberglaube", "Vernunft, Kritik und Bildung", "Nur Feudalrecht", "Nur Kreuzzüge"], 1, "Europäische Bewegung des 18. Jh."),
      q("In welchem Jahr erschien Kants Aufklärungsaufsatz mit „Sapere aude“?", ["1740", "1756", "1784", "1815"], 2, "Beantwortung der Frage: Was ist Aufklärung?"),
    ] },
  ],
};

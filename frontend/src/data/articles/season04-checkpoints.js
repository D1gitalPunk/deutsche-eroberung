import { q } from "@/data/helpers";

const step = (id, title, sections, questions) => ({ id, title, sections, questions });

/** Four lesson steps per Saison-04 long article. Questions reuse the quest pool. */
export const SEASON_04_CHECKPOINTS = {
  luther: [
    step("steckbrief", "Steckbrief und Thesen", ["steckbrief", "thesen"], [
      q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
      q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
    ]),
    step("worms", "Worms und Wartburg", ["worms-wartburg"], [
      q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
    ]),
    step("bauernkrieg", "Bauernkrieg", ["bauernkrieg"], [
      q("Wann fand der Deutsche Bauernkrieg statt?", ["1476", "1524/25", "1555", "1618"], 1, "Er endete 1525 u. a. mit der Niederlage bei Frankenhausen."),
    ]),
    step("schmalkalden", "Schmalkalden und Ausblick", ["schmalkalden", "weiter"], [
      q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
    ]),
  ],
  "luther-juden": [
    step("steckbrief", "Kritische Einordnung", ["steckbrief"], [
      q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
    ]),
    step("schriften", "Späte Schriften 1543", ["schriften-1543"], [
      q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
    ]),
    step("instrumentalisierung", "Instrumentalisierung", ["instrumentalisierung"], [
      q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
    ]),
    step("distanzierung", "EKD-Distanzierung und Ausblick", ["distanzierung", "weiter"], [
      q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
    ]),
  ],
  augsburg: [
    step("steckbrief", "Steckbrief 1555", ["steckbrief"], [
      q("Welcher Grundsatz wird mit dem Augsburger Religionsfrieden verbunden?", ["Pacta sunt servanda", "Cuius regio, eius religio", "Divide et impera", "Sola scriptura"], 1, "Der Landesherr bestimmte die Konfession."),
    ]),
    step("cuius", "Cuius regio, eius religio", ["cuius-regio"], [
      q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
    ]),
    step("calvinisten", "Reformierte ausgeschlossen", ["calvinisten"], [
      q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
    ]),
    step("weiter", "Ausblick", ["weiter"], [
      q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
    ]),
  ],
  "dreissigjaehriger-krieg": [
    step("steckbrief", "Steckbrief und Fenstersturz", ["steckbrief", "prager-fenstersturz"], [
      q("Welches Ereignis löste 1618 den Dreißigjährigen Krieg aus?", ["Prager Fenstersturz", "Bauernkrieg", "Reichstag zu Speyer", "Tod Luthers"], 0, "Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg."),
    ]),
    step("europa", "Schweden und Europa", ["europa-schweden"], [
      q("Welcher schwedische König griff 1630 in den Krieg ein?", ["Karl XII.", "Gustav II. Adolf", "Christian IV.", "Erik XIV."], 1, "Gustav II. Adolf fiel 1632 in der Schlacht bei Lützen."),
    ]),
    step("westfalen", "Westfälischer Friede", ["westfalen"], [
      q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Die Verhandlungen fanden 1643–1648 in beiden Städten statt."),
      q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
    ]),
    step("weiter", "Bilanz", ["weiter"], [
      q("Wann fand der Deutsche Bauernkrieg statt?", ["1476", "1524/25", "1555", "1618"], 1, "Er endete 1525 u. a. mit der Niederlage bei Frankenhausen."),
    ]),
  ],
};

export function withCheckpoints(article) {
  const checkpoints = article.checkpoints?.length ? article.checkpoints : SEASON_04_CHECKPOINTS[article.id];
  if (!checkpoints?.length) return article;
  return {
    ...article,
    checkpoints,
    questions: checkpoints.flatMap((item) => item.questions),
  };
}

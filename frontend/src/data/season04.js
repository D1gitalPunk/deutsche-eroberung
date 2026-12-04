import { IMG, q, articleQuestsFrom } from "@/data/helpers";
import { withCheckpoints } from "@/data/articles/season04-checkpoints";
import { ARTICLE_LUTHER } from "@/data/articles/luther";
import { ARTICLE_LUTHER_JUDEN } from "@/data/articles/luther-juden";
import { ARTICLE_AUGSBURG } from "@/data/articles/augsburg";
import { ARTICLE_DREISSIGJAEHRIGER_KRIEG } from "@/data/articles/dreissigjaehriger-krieg";

const SEO_ARTICLES = [
  ARTICLE_LUTHER,
  ARTICLE_LUTHER_JUDEN,
  ARTICLE_AUGSBURG,
  ARTICLE_DREISSIGJAEHRIGER_KRIEG,
].map(withCheckpoints);

export const SEASON_04 = {
  id: "epoche-04", num: "04", title: "Reformation & Religionskriege", period: "1517 – 1648", image: IMG.books,
  focus: "Luther, Schmalkaldischer Krieg, Dreißigjähriger Krieg, Westfälischer Friede",
  overview: "Martin Luthers Thesen von 1517 lösten eine Bewegung aus, die die Christenheit spaltete. Bauernkrieg, Schmalkaldischer Krieg und der Augsburger Religionsfrieden prägten das 16. Jahrhundert. Der Dreißigjährige Krieg (1618–1648) verwüstete weite Teile des Reiches, bevor der Westfälische Friede eine neue Ordnung schuf.",
  articles: [
    ...SEO_ARTICLES,
  ],
  films: [{ title: "Worms 1521 – Hier stehe ich", status: "geplant" }],
  quests: [
    ...articleQuestsFrom(SEO_ARTICLES),
    {
      id: "q04-1", title: "Quest: Thesen & Kriege", status: "aktiv", questions: [
        q("In welchem Jahr veröffentlichte Luther seine 95 Thesen?", ["1505", "1517", "1521", "1530"], 1, "Am 31. Oktober 1517 – heute Reformationstag."),
        q("Wogegen richteten sich die 95 Thesen vor allem?", ["Zölibat", "Ablasshandel", "Kreuzzüge", "Kaiserwahl"], 1, "Luther kritisierte den Verkauf von Ablassbriefen."),
        q("Wo übersetzte Luther das Neue Testament?", ["Wittenberg", "Erfurt", "Wartburg", "Worms"], 2, "Auf der Wartburg bei Eisenach, 1521/22."),
        q("Welcher Grundsatz wird mit dem Augsburger Religionsfrieden verbunden?", ["Pacta sunt servanda", "Cuius regio, eius religio", "Divide et impera", "Sola scriptura"], 1, "Der Landesherr bestimmte die Konfession."),
        q("Welches Ereignis löste 1618 den Dreißigjährigen Krieg aus?", ["Prager Fenstersturz", "Bauernkrieg", "Reichstag zu Speyer", "Tod Luthers"], 0, "Protestantische Adlige warfen kaiserliche Statthalter aus der Prager Burg."),
        q("In welchen Städten wurde der Westfälische Friede geschlossen?", ["Köln und Bonn", "Münster und Osnabrück", "Augsburg und Ulm", "Prag und Wien"], 1, "Die Verhandlungen fanden 1643–1648 in beiden Städten statt."),
        q("Welcher schwedische König griff 1630 in den Krieg ein?", ["Karl XII.", "Gustav II. Adolf", "Christian IV.", "Erik XIV."], 1, "Gustav II. Adolf fiel 1632 in der Schlacht bei Lützen."),
        q("Gegen wen kämpfte der Schmalkaldische Bund?", ["Kaiser Karl V.", "Die Osmanen", "Frankreich", "Die Hanse"], 0, "Der Kaiser besiegte den protestantischen Bund 1547 bei Mühlberg."),
        q("Welche Konfession wurde erst 1648 reichsrechtlich anerkannt?", ["Lutheraner", "Katholiken", "Reformierte (Calvinisten)", "Täufer"], 2, "Der Westfälische Friede schloss die Reformierten ein."),
        q("Wann fand der Deutsche Bauernkrieg statt?", ["1476", "1524/25", "1555", "1618"], 1, "Er endete 1525 u. a. mit der Niederlage bei Frankenhausen."),
      ],
    },
  ],
};

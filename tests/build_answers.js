// Builds question->correct option text map from data files (for UI tests)
const fs = require("fs");
const dir = "/app/frontend/src/data/";
const map = {};
const q = (question, options, answer) => { map[question] = options[answer]; return { question, options, answer }; };
const IMG = new Proxy({}, { get: () => "" });
for (const f of ["season00.js", "season01.js", "eras.js"]) {
  let src = fs.readFileSync(dir + f, "utf8");
  src = src.replace(/^import .*$/gm, "").replace(/export const/g, "const").replace(/export default/g, "");
  try {
    const prelude = f === "eras.js"
      ? "var S_SEASON_00={quests:[],articles:[]},S_SEASON_01={quests:[],articles:[]},S_SEASON_02={quests:[],articles:[]},S_SEASON_03={quests:[],articles:[]};"
      : (f === "season00.js" ? "var ARTICLE_NEANDERTALER={id:'neandertaler',body:[],sources:[],questions:[]},ARTICLE_EISZEITKUNST={id:'eiszeitkunst',body:[],sources:[],questions:[]},ARTICLE_BANDKERAMIK={id:'bandkeramik',body:[],sources:[],questions:[]},ARTICLE_NEBRA={id:'nebra',body:[],sources:[],questions:[]},ARTICLE_KELTEN={id:'kelten',body:[],sources:[],questions:[]},ARTICLE_GERMANEN={id:'germanen',body:[],sources:[],questions:[]},ARTICLE_KIMBERN_CAESAR={id:'kimbern-caesar',body:[],sources:[],questions:[]},ARTICLE_VARUSSCHLACHT={id:'varusschlacht',body:[],sources:[],questions:[]},ARTICLE_LIMES={id:'limes',body:[],sources:[],questions:[]},ARTICLE_ROEMERSTAEDTE={id:'roemerstaedte',body:[],sources:[],questions:[]},ARTICLE_KOELN_321={id:'koeln-321',body:[],sources:[],questions:[]},ARTICLE_VOELKERWANDERUNG={id:'voelkerwanderung',body:[],sources:[],questions:[]},ARTICLE_BURGUNDER={id:'burgunder',body:[],sources:[],questions:[]};function articleQuestsFrom(){return []}" : "");
    new Function("q", "IMG", "articleQuestsFrom", prelude + src.replace(/^export \{.*$/gm, "").replace(/SEASON_0[0-3]/g, (m) => "S_" + m))(q, IMG, () => []);
  } catch (e) { console.error(f, e.message); }
}
fs.writeFileSync("/app/tests/answers.json", JSON.stringify(map));
console.log(Object.keys(map).length);

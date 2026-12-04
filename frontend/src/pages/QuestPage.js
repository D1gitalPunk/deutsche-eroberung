import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, Timer, Flame, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { SEASON_STYLE, levelsFor, passed, starsFor } from "@/lib/game";
import { GuideSeason } from "@/lib/guide";
import { Guide } from "@/components/Guide";
import { GameQuiz } from "@/components/GameQuiz";
import { GameResult } from "@/components/GameResult";
import { useScene } from "@/components/SceneBackdrop";
import { sceneForEpisode } from "@/lib/scene-for";

const Quest = ({ eraId, questId }) => {
  const navigate = useNavigate();
  const { eras, player, finishQuest, consumeExtraHeart, isConquered } = useStore();
  const [stage, setStage] = useState("intro");
  const [hearts, setHearts] = useState(3);
  const [run, setRun] = useState(0);
  const [res, setRes] = useState(null);
  const era = eras.find((e) => e.id === eraId);
  const levels = era ? levelsFor(era) : [];
  const idx = levels.findIndex((l) => l.quest.id === questId);
  const level = levels[idx];
  const quest = era?.quests?.find((x) => x.id === questId);
  const isArticleQuiz = Boolean(quest?.article);
  const article = isArticleQuiz ? era.articles.find((a) => a.id === quest.article) : null;
  const exitTo = era
    ? (isArticleQuiz
      ? `/spiel/epoche/${era.id}/artikel/${quest.article}`
      : `/spiel/epoche/${era.id}`)
    : "/spiel";
  const scene = era ? sceneForEpisode(quest?.episode || level?.id, era.num) : null;
  useScene(scene?.art || null, scene?.testId);

  if (!era || !quest || (!isArticleQuiz && !level))
    return <p className="p-10 font-bold">Level nicht verfügbar. <Link to="/spiel" className="text-[#1F4266]">Zur Karte</Link></p>;

  const s = SEASON_STYLE[era.num];
  const unlocked = isArticleQuiz || idx === 0 || passed(player.results[levels[idx - 1].quest.id]);
  const next = !isArticleQuiz ? levels[idx + 1] : null;
  const title = isArticleQuiz ? (article?.title || quest.title.replace(/^Quiz:\s*/, "")) : level.title;
  const guideText = era.sensitive
    ? "Wir gehen dieses Kapitel sachlich und mit Respekt an."
    : (isArticleQuiz ? (article?.summary || "Prüfe, was du im Artikel gelernt hast.") : level.summary);

  if (!unlocked) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center" data-testid="quest-locked">
      <Guide pose="surprised" size={140} text="Dieses Level ist noch gesperrt – bestehe zuerst die vorherige Folge!" />
      <Link to="/spiel" className="btn3d px-8 py-3 bg-[#2F5D8A] [--edge:#1F4266] text-white">Zur Karte</Link>
    </div>
  );

  const start = () => { setHearts(3 + (consumeExtraHeart() ? 1 : 0)); setRun(run + 1); setStage("play"); };
  const finish = (r) => {
    const stars = starsFor(r.correct, r.total, r.failed);
    const xp = finishQuest(era, questId, { ...r, stars });
    setRes({ ...r, xp, stars }); setStage("result");
  };

  if (stage === "intro") return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10" data-testid="quest-intro">
      <div className="max-w-lg w-full">
        <Link to={exitTo} className="text-[#8F7C62]" data-testid="quest-back-link"><X className="w-7 h-7" strokeWidth={3} /></Link>
        <Guide pose="happy" size={140} text={guideText} className="mt-4" testId="quest-intro-guide" />
        <div className="card-game overflow-hidden mt-6">
          <div className="p-5 text-white" style={{ background: s.c, backgroundImage: `linear-gradient(100deg, ${s.c} 40%, ${s.c}80), url(${era.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
            <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">
              {isArticleQuiz ? `Artikel-Quiz · Saison ${era.num}` : `Saison ${era.num} · Folge ${level.num}`}
            </p>
            <h1 className="font-display font-extrabold text-3xl leading-tight" data-testid="quest-title">{title}</h1>
          </div>
          <div className="p-5 grid grid-cols-3 gap-2 text-center text-sm font-extrabold">
            <span className="flex flex-col items-center gap-1 text-[#9E2F2A]"><Heart className="w-6 h-6 fill-[#9E2F2A]" stroke="none" />{3 + (player.extraHearts > 0 ? 1 : 0)} Herzen</span>
            <span className="flex flex-col items-center gap-1 text-[#2F5D8A]"><Timer className="w-6 h-6" />60 Sek.</span>
            <span className="flex flex-col items-center gap-1 text-[#B8692A]"><Flame className="w-6 h-6" />Combo-Bonus</span>
          </div>
          {player.extraHearts > 0 && <p className="mx-5 mb-4 text-xs font-extrabold text-[#7A231F] bg-[#E8CFC4] rounded-xl px-3 py-2" data-testid="extra-heart-note">Ein Extra-Herz wird eingesetzt!</p>}
        </div>
        <button data-testid="quest-start-button" onClick={start} className="btn3d w-full mt-6 py-4 text-lg text-white" style={{ background: s.c, "--edge": s.d }}>Los geht&apos;s</button>
      </div>
    </div>
  );

  if (stage === "play") return <GameQuiz key={run} questions={quest.questions} hearts={hearts} sensitive={era.sensitive} exitTo={exitTo} color={s.c} onFinish={finish} />;

  const won = res.stars >= 1;
  const season = !isArticleQuiz && won && isConquered(era) && !next;
  return (
    <GameResult res={res} stars={res.stars} sensitive={era.sensitive} celebrate={won}
      title={res.failed ? "Keine Herzen mehr!" : won ? (season ? "Saison erobert!" : (isArticleQuiz ? "Artikel-Quiz geschafft!" : "Level geschafft!")) : "Knapp daneben!"}
      sub={res.failed ? "Lies den Artikel noch einmal und versuch es erneut." : won ? (season ? "Deine Saisontruhe wartet unter Missionen." : next ? `Nächstes Level freigeschaltet: ${next.title}` : (isArticleQuiz ? "Stark – zurück zum Lexikon oder zur Karte." : "Stark gespielt!")) : "Du brauchst mindestens 70 % für einen Stern."}>
      {won && next && <button data-testid="result-next-level" onClick={() => navigate(`/spiel/epoche/${era.id}/quest/${next.quest.id}`)} className="btn3d w-full py-4 text-white text-lg" style={{ background: s.c, "--edge": s.d }}>Nächstes Level</button>}
      {isArticleQuiz && (
        <Link to={exitTo} data-testid="result-back-article" className="btn3d w-full py-4 text-white text-lg text-center" style={{ background: s.c, "--edge": s.d }}>
          Zurück zum Artikel
        </Link>
      )}
      <button data-testid="quiz-retry-button" onClick={() => setStage("intro")} className={`btn3d w-full py-4 ${won ? "bg-[#F5EAD0] border-2 border-[#B89B6A] text-[#6B5A45]" : "bg-[#B8692A] [--edge:#844A1A] text-white"}`}>Nochmal spielen</button>
      <Link to="/spiel" data-testid="quiz-back-button" className="block font-extrabold uppercase text-sm text-[#1F4266] pt-2">Zur Karte</Link>
    </GameResult>
  );
};

export default function QuestPage() {
  const { eraId, questId } = useParams();
  const { eras } = useStore();
  const era = eras.find((e) => e.id === eraId);
  const quest = era?.quests?.find((item) => item.id === questId);
  return (
    <GuideSeason num={era?.num} episode={quest?.episode}>
      <Quest key={questId} eraId={eraId} questId={questId} />
    </GuideSeason>
  );
};

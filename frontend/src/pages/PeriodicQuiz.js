import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { X, Timer, Zap } from "lucide-react";
import { useStore } from "@/lib/store";
import { QUIZ_TYPES, periodKey, seededPick } from "@/lib/game";
import { Guide } from "@/components/Guide";
import { GameQuiz } from "@/components/GameQuiz";
import { GameResult } from "@/components/GameResult";

const Periodic = ({ type }) => {
  const { eras, finishPeriodic, playedPeriod } = useStore();
  const cfg = QUIZ_TYPES[type] || QUIZ_TYPES.taeglich;
  const key = `${type}-${periodKey(type)}`;
  const [stage, setStage] = useState("intro");
  const [res, setRes] = useState(null);
  const [repeat, setRepeat] = useState(false);
  const questions = useMemo(() => seededPick(eras.flatMap((e) => e.quests.flatMap((x) => x.questions)), cfg.count, key), [eras, cfg.count, key]);
  const finish = (r) => { setRepeat(playedPeriod(key)); finishPeriodic(key, r); setRes(r); setStage("result"); };

  if (stage === "play") return <GameQuiz questions={questions} seconds={cfg.seconds} exitTo="/spiel/missionen" color={cfg.color} onFinish={finish} />;
  if (stage === "result") return (
    <GameResult res={repeat ? { ...res, xp: 0 } : res} celebrate={res.correct / res.total >= 0.7} title={cfg.label + " beendet!"}
      sub={repeat ? "Übungsrunde – XP gibt es nur beim ersten Durchgang pro Zeitraum." : "XP gutgeschrieben. Bis zur nächsten Herausforderung!"}>
      <Link to="/spiel/missionen" data-testid="quiz-back-button" className="btn3d block w-full py-4 bg-[#4F7A3A] [--edge:#34522A] text-white">Zu den Missionen</Link>
    </GameResult>
  );
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10" data-testid="quiz-intro">
      <div className="max-w-lg w-full">
        <Link to="/spiel/missionen" className="text-[#8F7C62]" data-testid="quiz-exit-intro"><X className="w-7 h-7" strokeWidth={3} /></Link>
        <Guide pose="happy" size={130} text="Bereit für die Herausforderung? Fragen aus allen Saisons!" className="mt-4" />
        <div className="card-game overflow-hidden mt-6">
          <div className="p-5 text-white" style={{ background: cfg.color }}>
            <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Herausforderung</p>
            <h1 className="font-display font-extrabold text-3xl">{cfg.label}</h1>
          </div>
          <div className="p-5 flex justify-around text-sm font-extrabold">
            <span>{cfg.count} Fragen</span><span className="flex items-center gap-1 text-[#2F5D8A]"><Timer className="w-4 h-4" />{cfg.seconds} Sek.</span><span className="flex items-center gap-1 text-[#9C7424]"><Zap className="w-4 h-4" />{cfg.reward}</span>
          </div>
          {playedPeriod(key) && <p data-testid="quiz-already-played" className="mx-5 mb-4 text-xs font-extrabold text-[#34522A] bg-[#D5E0C0] rounded-xl px-3 py-2">Schon gespielt – jetzt nur Übungsrunde ohne XP.</p>}
        </div>
        <button data-testid="quiz-begin-button" onClick={() => setStage("play")} className="btn3d w-full mt-6 py-4 text-lg text-white" style={{ background: cfg.color, "--edge": cfg.edge }}>Quiz starten</button>
      </div>
    </div>
  );
};

export default function PeriodicQuiz() {
  const { type = "taeglich" } = useParams();
  return <Periodic key={type} type={type} />;
}

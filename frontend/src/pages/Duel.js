import { useMemo, useRef, useState } from "react";
import { Trophy, Check, X as XIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import { OPPONENTS } from "@/lib/game";
import { GUIDE_IMG_CLASS } from "@/components/Guide";
import { GameQuiz } from "@/components/GameQuiz";
import { GameResult } from "@/components/GameResult";
import { useScene } from "@/components/SceneBackdrop";
import { guideSrc, useGuideSeason } from "@/lib/guide";
import { DUELL_ART } from "@/assets/scenes";

const CARD_GAME_SHADOW = "inset 0 0 0 3px #F6ECD2, inset 0 0 0 4.5px #C9A45C, 0 3px 0 #5A3E1E, 0 12px 20px -8px rgba(42,30,20,.4)";

const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const Avatar = ({ o, size = 48 }) => (
  <span
    className="rounded-lg flex items-center justify-center text-white font-display font-extrabold shrink-0"
    style={{ width: size, height: size, background: o.color, fontSize: size / 2.2 }}
  >
    {o.name[0]}
  </span>
);

const Scoreboard = ({ opp, me, them, last }) => (
  <div className="card-game p-3 flex items-center gap-3" data-testid="duel-scoreboard">
    <div className="flex-1 text-center">
      <p className="text-[11px] font-extrabold uppercase text-[#7D6A52]">Du</p>
      <p className="font-display font-extrabold text-2xl text-[#4F7A3A]" data-testid="duel-score-me">{me}</p>
    </div>
    <span className="font-display font-extrabold text-[#A8926A]">VS</span>
    <div className="flex-1 flex items-center justify-center gap-2">
      <Avatar o={opp} size={32} />
      <div className="text-center">
        <p className="text-[11px] font-extrabold uppercase text-[#7D6A52] truncate max-w-[110px]">{opp.name}</p>
        <p className="font-display font-extrabold text-2xl" style={{ color: opp.color }} data-testid="duel-score-opponent">{them}</p>
      </div>
      {last && (
        <span data-testid="duel-opponent-last" className={`text-xs font-extrabold flex items-center ${last.ok ? "text-[#4F7A3A]" : "text-[#9E2F2A]"}`}>
          {last.ok ? <Check className="w-4 h-4" /> : <XIcon className="w-4 h-4" />}
          {last.time}s
        </span>
      )}
    </div>
  </div>
);

function TrophyRecord({ trophies, won, draw, lost, className = "" }) {
  return (
    <div className={`card-game px-3 py-2 sm:px-5 sm:py-3 flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`} data-testid="duel-record">
      <Trophy className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4A648] fill-[#D4A648] shrink-0" />
      <div className="min-w-0">
        <p className="font-display font-extrabold text-xl sm:text-2xl leading-none">{trophies}</p>
        <p className="text-xs font-bold text-[#7D6A52] mt-0.5">{won}S · {draw}U · {lost}N</p>
      </div>
    </div>
  );
}

export default function Duel() {
  const { eras, finishDuel, player } = useStore();
  const guide = useGuideSeason();
  useScene(DUELL_ART, "duel-backdrop");
  const [opp, setOpp] = useState(null);
  const [stage, setStage] = useState("pick");
  const [score, setScore] = useState({ me: 0, them: 0, last: null });
  const [res, setRes] = useState(null);
  const [round, setRound] = useState(0);
  const sc = useRef({ me: 0, them: 0 });
  const pool = useMemo(() => eras.flatMap((e) => e.quests.flatMap((x) => x.questions)), [eras]);
  const questions = useMemo(() => [...pool].sort(() => Math.random() - 0.5).slice(0, 5), [pool, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const plan = useMemo(() => (opp ? questions.map(() => ({ ok: Math.random() < opp.skill, time: rand(...opp.speed) })) : []), [questions, opp]);

  const start = (o) => {
    setOpp(o);
    setRound(round + 1);
    sc.current = { me: 0, them: 0 };
    setScore({ me: 0, them: 0, last: null });
    setStage("play");
  };
  const onAnswer = (i, ok, left) => {
    const p = plan[i];
    sc.current = {
      me: sc.current.me + (ok ? 100 + left * 5 : 0),
      them: sc.current.them + (p.ok ? 100 + (20 - p.time) * 5 : 0),
    };
    setScore({ ...sc.current, last: p });
  };
  const finish = (r) => {
    const { me, them } = sc.current;
    const result = me > them ? "won" : me < them ? "lost" : "draw";
    const xp = r.xp + (result === "won" ? 30 : 0);
    finishDuel({ opponent: opp.name, result, correct: r.correct, xp, maxCombo: r.maxCombo, me, them });
    setRes({ ...r, xp, result, me, them });
    setStage("result");
  };

  if (stage === "play") {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#E9DCBC]">
        <GameQuiz key={round} questions={questions} exitTo="/spiel/duell" color={opp.color} onAnswer={onAnswer} onFinish={finish} aside={<Scoreboard opp={opp} {...score} />} />
      </div>
    );
  }
  if (stage === "result") {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <GameResult
          res={res}
          celebrate={res.result === "won"}
          title={res.result === "won" ? "Sieg!" : res.result === "lost" ? "Niederlage" : "Unentschieden"}
          sub={`${res.me} : ${res.them} gegen ${opp.name} · ${res.result === "won" ? "+3 Trophäen" : res.result === "draw" ? "+1 Trophäe" : "Nächstes Mal!"}`}
        >
          <button data-testid="duel-rematch" onClick={() => start(opp)} className="btn3d w-full py-4 bg-[#B8692A] [--edge:#844A1A] text-white">Revanche</button>
          <button data-testid="duel-back" onClick={() => setStage("pick")} className="btn3d w-full py-4 bg-[#F5EAD0] border-2 border-[#B89B6A] text-[#6B5A45]">Anderer Gegner</button>
        </GameResult>
      </div>
    );
  }

  const record = (
    <TrophyRecord
      trophies={player.duels.trophies}
      won={player.duels.won}
      draw={player.duels.draw}
      lost={player.duels.lost}
    />
  );

  return (
    <div className="mx-auto max-w-5xl space-y-3 px-4 pt-3 sm:px-6 md:space-y-6 md:pt-8" data-testid="duel-screen">
      {/* Phone: trophy in the title row. From sm: trophy beside the guide. */}
      <div className="card-game px-3 pb-2 pt-2.5 sm:px-5 sm:pb-3 sm:pt-4" data-testid="duel-head">
        <div className="flex items-start justify-between gap-3" data-testid="duel-title-row">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B8692A]">1 gegen 1</p>
            <h1 className="font-display text-4xl font-extrabold leading-none text-[#2A1E14] sm:text-5xl sm:leading-tight">Duell</h1>
          </div>
          <div className="sm:hidden">{record}</div>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm font-semibold leading-snug text-[#6B5A45] sm:text-base">
          Gleiche 5 Fragen, wer ist schneller und genauer? <b>Gegner sind simuliert</b> – echte Duelle folgen mit Spielerkonten.
        </p>
        <div className="mt-1 flex items-end justify-between gap-3 border-t-2 border-[#C9A45C]/60 pt-1.5 sm:mt-3 sm:pt-2">
          <div className="flex min-w-0 items-end gap-2 sm:gap-3" data-testid="duel-guide">
            <img
              src={guideSrc({ pose: "happy", season: guide.season, episode: guide.episode })}
              alt="Dein Begleiter"
              className={`h-14 sm:h-20 ${GUIDE_IMG_CLASS}`}
              data-testid="duel-guide-img"
            />
            <p className="pb-2 text-sm font-semibold italic leading-snug text-[#5A3E1E] sm:text-base" data-testid="duel-guide-text">
              Wähle deinen Gegner – ich drücke dir die Daumen!
            </p>
          </div>
          <div className="hidden pb-1 sm:block">{record}</div>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4" data-testid="duel-opponents">
          {OPPONENTS.map((o) => (
            <div
              key={o.id}
              className="card-game flex items-center gap-2.5 py-3 pl-4 pr-3 sm:gap-4 sm:py-5 sm:pl-6 sm:pr-5"
              style={{ boxShadow: `inset 6px 0 0 ${o.color}, ${CARD_GAME_SHADOW}` }}
              data-testid={`opponent-${o.id}`}
            >
              <Avatar o={o} size={48} />
              <div className="flex-1 min-w-0">
                <p className="font-display font-extrabold text-lg leading-tight whitespace-nowrap truncate">{o.name}</p>
                <p className="text-xs font-bold text-[#7D6A52]">Rang: {o.rank}</p>
                <div className="flex gap-1 mt-1.5 sm:mt-2">
                  {[0.5, 0.65, 0.8, 0.9].map((t) => (
                    <span key={t} className="h-2 w-5 sm:w-6 rounded-full" style={{ background: o.skill >= t ? o.color : "#D9C7A0" }} />
                  ))}
                </div>
              </div>
              <button
                data-testid={`duel-challenge-${o.id}`}
                onClick={() => start(o)}
                className="btn3d min-h-11 px-3 sm:px-4 py-2.5 sm:py-3 text-white text-sm shrink-0"
                style={{ background: o.color, "--edge": "#00000033" }}
              >
                Duell
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

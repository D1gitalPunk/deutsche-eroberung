import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { GiHearts, GiPowerLightning, GiCheckMark, GiTreasureMap } from "react-icons/gi";
import { ERAS } from "@/data/eras";
import { SEASON_STYLE } from "@/lib/game";
import { GUIDE_IMG_CLASS } from "@/components/Guide";
import { guideSrc } from "@/lib/guide";

const LETTERS = ["A", "B", "C", "D"];
const DEMO_XP = 10;

/**
 * One real Season 00 question, playable without an account.
 * Answering reveals the result, the explanation and the sign-up call to action.
 */
export function LandingDemoQuiz() {
  const [picked, setPicked] = useState(null);
  if (!DEMO) return null;

  const { era, question } = DEMO;
  const style = SEASON_STYLE[era.num];
  const hasAnswered = picked !== null;
  const isCorrect = picked === question.answer;
  const pose = !hasAnswered ? "thinking" : isCorrect ? "celebrating" : "sad";
  const hearts = hasAnswered && !isCorrect ? 2 : 3;

  return (
    <div className="card-game relative p-4 sm:p-5" data-testid="landing-demo-quiz">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-white" style={{ background: style.c }}>Saison {era.num} · Probefrage</span>
        <span className="flex items-center gap-0.5" aria-label={`${hearts} von 3 Herzen`}>
          {[0, 1, 2].map((i) => <GiHearts key={i} className={`h-5 w-5 transition-colors ${i < hearts ? "text-[#C8352C]" : "text-[#C9B48A]/60"}`} />)}
        </span>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <img src={guideSrc({ pose, season: "00" })} alt="" className={`h-20 shrink-0 sm:h-24 ${GUIDE_IMG_CLASS}`} />
        <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">{question.question}</h2>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="Antworten">
        {question.options.map((option, i) => (
          <button
            key={option}
            type="button"
            disabled={hasAnswered}
            onClick={() => setPicked(i)}
            data-testid={`landing-demo-option-${i}`}
            className={`flex items-center gap-2.5 rounded-lg border-2 px-3 py-2.5 text-left font-semibold shadow-[0_3px_0_rgba(90,62,30,.35)] transition-transform active:translate-y-0.5 ${optionTone({ i, picked, answer: question.answer })}`}
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-black/10 font-display font-extrabold">{optionMark({ i, picked, answer: question.answer })}</span>
            {option}
          </button>
        ))}
      </div>

      {hasAnswered ? (
        <div className="pop-in mt-3 rounded-lg border-2 border-[#C9A45C]/70 bg-[#FBF4E0] p-3" data-testid="landing-demo-result" aria-live="polite">
          <p className={`flex items-center gap-2 font-display text-lg font-extrabold ${isCorrect ? "text-[#3E6B2C]" : "text-[#A2322A]"}`}>
            {isCorrect ? <>Richtig! <span className="ml-auto flex items-center gap-1 rounded-full bg-[#1E3366] px-2.5 py-0.5 text-base text-[#F2D27A]"><GiPowerLightning className="h-4 w-4" />+{DEMO_XP} XP</span></> : "Knapp daneben – ein Herz weg."}
          </p>
          <p className="mt-1 text-sm font-medium text-[#6B5A45]">{question.explanation}</p>
          <Link to="/registrieren?next=%2Fspiel" data-testid="landing-demo-cta" className="btn3d mt-3 flex w-full items-center justify-center gap-2 bg-[#4F7A3A] px-5 py-3 text-white [--edge:#34522A]">
            <GiTreasureMap className="h-5 w-5" />Feldzug starten
          </Link>
        </div>
      ) : (
        <p className="mt-3 text-center text-sm font-medium italic text-[#6B5A45]">Tippe eine Antwort – so spielt sich jede Folge.</p>
      )}
    </div>
  );
}

function optionTone({ i, picked, answer }) {
  if (picked === null) return "border-[#B89B6A] bg-[#FBF4E0] text-[#2A1E14] hover:border-[#1E3366] hover:bg-white";
  if (i === answer) return "border-[#3E6B2C] bg-[#DDEBCB] text-[#24401A]";
  if (i === picked) return "border-[#A2322A] bg-[#F4D3CC] text-[#5E1E1E]";
  return "border-[#D9C7A0] bg-[#F3EAD3] text-[#8F7C62] opacity-70";
}

function optionMark({ i, picked, answer }) {
  if (picked !== null && i === answer) return <GiCheckMark className="h-4 w-4" />;
  if (picked === i) return <X className="h-4 w-4" strokeWidth={3.5} />;
  return LETTERS[i];
}

const DEMO = (() => {
  const era = ERAS.find((e) => e.num === "00");
  const question = era?.quests.find((x) => x.questions.length)?.questions[0];
  return question ? { era, question } : null;
})();

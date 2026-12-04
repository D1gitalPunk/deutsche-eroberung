import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Flame, Zap, Check } from "lucide-react";
import { sfx } from "@/lib/sound";
import { Guide } from "@/components/Guide";

const shuffle = (qs) => qs.map((x) => {
  const order = x.options.map((_, k) => k).sort(() => Math.random() - 0.5);
  return { ...x, options: order.map((k) => x.options[k]), answer: order.indexOf(x.answer) };
});
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const LINES = {
  ok: ["Richtig! Stark!", "Genau so war's!", "Du kennst dich aus!", "Volltreffer!", "Bravo, weiter so!"],
  bad: ["Fast! Merk dir die Erklärung.", "Ups – das passiert den Besten.", "Nicht ganz. Lies kurz nach!"],
  time: ["Die Zeit ist um! Beim nächsten Mal schneller."],
  okS: ["Richtig."], badS: ["Nicht ganz – die Erklärung hilft beim Einordnen."],
};

const TimerRing = ({ left, seconds }) => {
  const c = 2 * Math.PI * 22;
  const col = left <= 5 ? "#9E2F2A" : "#2F5D8A";
  return (
    <div className="relative w-14 h-14 shrink-0" data-testid="quiz-timer">
      <svg viewBox="0 0 52 52" className="w-full h-full -rotate-90">
        <circle cx="26" cy="26" r="22" fill="none" stroke="#D9C7A0" strokeWidth="6" />
        <circle cx="26" cy="26" r="22" fill="none" stroke={col} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - left / seconds)} style={{ transition: "stroke-dashoffset 1s linear" }} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-extrabold" style={{ color: col }}>{left}</span>
    </div>
  );
};

export const GameQuiz = ({ questions: raw, hearts: startHearts = null, seconds = 60, sensitive, exitTo, onFinish, onAnswer, aside, color = "#4F7A3A", embedded = false }) => {
  const questions = useMemo(() => shuffle(raw), [raw]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [hearts, setHearts] = useState(startHearts);
  const [combo, setCombo] = useState(0);
  const [left, setLeft] = useState(seconds);
  const [gain, setGain] = useState(null);
  const [line, setLine] = useState(null);
  const st = useRef({ correct: 0, xp: 0, maxCombo: 0 });
  const cur = questions[i];
  const ok = picked !== null && picked === cur.answer;

  const answer = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    const right = idx === cur.answer;
    if (right) {
      const c = combo + 1; const mult = c >= 6 ? 3 : c >= 3 ? 2 : 1;
      const g = (10 + Math.ceil(left / 4)) * mult;
      st.current = { correct: st.current.correct + 1, xp: st.current.xp + g, maxCombo: Math.max(st.current.maxCombo, c) };
      setCombo(c); setGain({ g, mult, key: i });
      if (c >= 3 && c % 3 === 0 && !sensitive) { sfx.combo(); setLine(`Combo x${mult}! Du bist in Topform!`); } else { sfx.correct(); setLine(pick(sensitive ? LINES.okS : LINES.ok)); }
    } else {
      setCombo(0); sfx.wrong();
      if (hearts !== null) setHearts((h) => h - 1);
      setLine(pick(sensitive ? LINES.badS : idx === -1 ? LINES.time : LINES.bad));
    }
    onAnswer?.(i, right, left);
  };

  useEffect(() => {
    if (picked !== null) return;
    if (left <= 0) { answer(-1); return; }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, picked]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => {
    const out = hearts !== null && hearts <= 0;
    if (out || i + 1 >= questions.length) return onFinish({ ...st.current, total: questions.length, failed: out });
    setLeft(seconds); setI(i + 1); setPicked(null); setGain(null); setLine(null);
  };

  const optStyle = (idx) => {
    if (picked === null) return "bg-[#F5EAD0] border-[#B89B6A] [--edge:#B89B6A] hover:bg-[#EFE3C4]";
    if (idx === cur.answer) return "bg-[#D5E0C0] border-[#4F7A3A] [--edge:#4F7A3A] text-[#34522A]";
    if (idx === picked) return "bg-[#E8CFC4] border-[#9E2F2A] [--edge:#9E2F2A] text-[#7A231F]";
    return "bg-[#F5EAD0] border-[#B89B6A] [--edge:#B89B6A] opacity-50";
  };

  return (
    <div className={embedded ? "" : "min-h-screen bg-[#E9DCBC] pb-56"} data-testid="quiz-player">
      <div className={embedded ? "flex items-center gap-4" : "max-w-3xl mx-auto px-4 pt-5 flex items-center gap-4"}>
        {!embedded && <Link to={exitTo} data-testid="quiz-exit-button" className="text-[#8F7C62] hover:text-[#2A1E14]"><X className="w-7 h-7" strokeWidth={3} /></Link>}
        <div className="flex-1 h-4 rounded-full bg-[#D9C7A0] overflow-hidden">
          <div className="h-full rounded-full transition-[width] duration-500 relative" style={{ width: `${((i + (picked !== null ? 1 : 0)) / questions.length) * 100}%`, background: color }}>
            <div className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/40" />
          </div>
        </div>
        {hearts !== null && (
          <div className="flex gap-0.5" data-testid="quiz-hearts" data-hearts={hearts}>
            {Array.from({ length: Math.max(startHearts, 0) }).map((_, k) => (
              <motion.span key={k} animate={k === hearts && picked !== null && !ok ? { scale: [1, 1.4, 0.8], rotate: [0, -15, 0] } : {}}>
                <Heart className="w-6 h-6" stroke="none" fill={k < hearts ? "#9E2F2A" : "#BDAE8E"} />
              </motion.span>
            ))}
          </div>
        )}
      </div>

      <div className={`${embedded ? "mt-4" : "max-w-3xl mx-auto px-4 mt-4"} flex items-center justify-between text-sm font-extrabold`}>
        <span className="text-[#7D6A52]" data-testid="quiz-progress-label">Frage {i + 1} / {questions.length}</span>
        <AnimatePresence>
          {combo >= 2 && !sensitive && (
            <motion.span key="combo" data-testid="quiz-combo" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1 bg-[#B8692A] text-white rounded-full px-3 py-1">
              <Flame className="w-4 h-4 fill-[#D4A648]" />{combo}er-Combo{combo >= 3 ? ` · x${combo >= 6 ? 3 : 2}` : ""}
            </motion.span>
          )}
        </AnimatePresence>
        <span className="flex items-center gap-1 text-[#9C7424]" data-testid="quiz-xp"><Zap className="w-4 h-4 fill-[#D4A648]" />{st.current.xp} XP</span>
      </div>

      {aside && <div className={embedded ? "mt-4" : "max-w-3xl mx-auto px-4 mt-4"}>{aside}</div>}

      <div className={embedded ? "mt-6" : "max-w-3xl mx-auto px-4 mt-6"}>
        <div className="card-game dots-bg p-5 sm:p-6 flex items-start gap-4">
          <h2 data-testid="quiz-question" className="flex-1 font-display font-bold text-xl sm:text-2xl leading-snug">{cur.question}</h2>
          <TimerRing left={left} seconds={seconds} />
        </div>
        <div className="relative">
          <AnimatePresence>{gain && <motion.span key={gain.key} className="absolute right-2 -top-2 font-extrabold text-[#9C7424] text-xl z-10" initial={{ y: 0, opacity: 1 }} animate={{ y: -40, opacity: 0 }} transition={{ duration: 1.1 }}>+{gain.g} XP</motion.span>}</AnimatePresence>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {cur.options.map((o, idx) => (
            <motion.button key={`${i}-${idx}`} data-testid={`quiz-option-button-${idx}`} onClick={() => answer(idx)} disabled={picked !== null}
              animate={picked === idx && idx !== cur.answer ? { x: [0, -10, 10, -7, 7, 0] } : picked !== null && idx === cur.answer ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.4 }}
              className={`btn3d plain text-left border-2 px-5 py-4 flex items-center gap-3 font-bold text-base no-dim ${optStyle(idx)}`}>
              <span className="w-8 h-8 rounded-lg border-2 border-current/30 flex items-center justify-center text-sm font-extrabold shrink-0 opacity-70">{idx + 1}</span>
              <span className="flex-1">{o}</span>
              {picked !== null && idx === cur.answer && <Check className="w-5 h-5" strokeWidth={3} />}
            </motion.button>
          ))}
        </div>
        {picked === null && <Guide pose="thinking" size={130} className="mt-8" testId="quiz-guide" />}
      </div>

      <AnimatePresence>
        {picked !== null && (
          <motion.div data-testid="quiz-explanation" className={`${embedded ? "relative mt-4 rounded-xl border-2" : "fixed bottom-0 inset-x-0 z-50 border-t-2"} ${ok ? "bg-[#D5E0C0] border-[#8FAF73]" : "bg-[#E8CFC4] border-[#B98377]"}`}
            initial={{ y: 200 }} animate={{ y: 0 }} exit={{ y: 200 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
            <div className="max-w-3xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-end gap-4">
              <Guide pose={ok ? "celebrating" : "surprised"} size={110} text={line} testId="quiz-reaction" className="flex-1" />
              <div className="sm:w-80">
                <p className={`font-display font-extrabold text-2xl ${ok ? "text-[#34522A]" : "text-[#7A231F]"}`}>{ok ? "Richtig!" : picked === -1 ? "Zeit abgelaufen" : "Leider falsch"}</p>
                {!ok && <p className="text-sm font-bold text-[#7A231F]">Lösung: {cur.options[cur.answer]}</p>}
                <p className="text-sm font-semibold text-[#4A3A2A] mt-1">{cur.explanation}</p>
                <button data-testid="quiz-next-button" onClick={next} className={`btn3d w-full mt-3 py-3 text-white ${ok ? "bg-[#4F7A3A] [--edge:#34522A]" : "bg-[#9E2F2A] [--edge:#6E1F1B]"}`}>
                  {hearts !== null && hearts <= 0 ? "Ergebnis" : i + 1 >= questions.length ? "Ergebnis" : "Weiter"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

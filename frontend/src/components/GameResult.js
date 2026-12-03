import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Zap, Flame, Target } from "lucide-react";
import { sfx, burst } from "@/lib/sound";
import { Guide } from "@/components/Guide";

const useCount = (to) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    let n = 0; const step = Math.max(1, Math.ceil(to / 40));
    const t = setInterval(() => { n = Math.min(to, n + step); setV(n); if (n >= to) clearInterval(t); }, 30);
    return () => clearInterval(t);
  }, [to]);
  return v;
};

export const GameResult = ({ res, stars = null, title, sub, sensitive, celebrate, children }) => {
  const xp = useCount(res.xp);
  useEffect(() => {
    if (stars !== null) for (let k = 0; k < stars; k++) setTimeout(() => sfx.star(k), 500 + k * 380);
    if (celebrate && !sensitive) setTimeout(() => burst(), 300);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pose = sensitive ? "thinking" : celebrate ? "celebrating" : "surprised";
  return (
    <div className="min-h-screen bg-[#E9DCBC] flex items-center justify-center px-4 py-10" data-testid="quiz-result">
      <div className="max-w-lg w-full text-center">
        <div className="flex justify-center"><Guide pose={pose} size={150} /></div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl mt-4" data-testid="quiz-result-title">{title}</h1>
        {sub && <p className="font-semibold text-[#6B5A45] mt-2" data-testid="quiz-result-message">{sub}</p>}
        {stars !== null && (
          <div className="flex justify-center gap-3 mt-6" data-testid="quiz-result-stars" data-stars={stars}>
            {[0, 1, 2].map((k) => (
              <motion.span key={k} initial={{ scale: 0, rotate: -90, y: k === 1 ? -10 : 0 }} animate={{ scale: 1, rotate: 0, y: k === 1 ? -10 : 0 }} transition={{ delay: 0.5 + k * 0.38, type: "spring", stiffness: 260, damping: 12 }}>
                <Star className={k === 1 ? "w-20 h-20" : "w-16 h-16"} stroke={k < stars ? "#9C7424" : "#A8926A"} strokeWidth={1.5} fill={k < stars ? "#D4A648" : "#B89B6A"} />
              </motion.span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-3 gap-3 mt-8">
          {[[Zap, "XP", xp, "#D4A648", "quiz-result-xp"], [Target, "Richtig", `${res.correct}/${res.total}`, "#4F7A3A", "quiz-result-score"], [Flame, "Beste Combo", res.maxCombo, "#B8692A", "quiz-result-combo"]].map(([Icon, l, v, c, id]) => (
            <div key={l} className="rounded-lg border-2 overflow-hidden" style={{ borderColor: c }}>
              <p className="text-[11px] font-extrabold uppercase text-white py-1" style={{ background: c }}>{l}</p>
              <p className="py-3 font-extrabold text-xl flex items-center justify-center gap-1 bg-[#F5EAD0]" data-testid={id}><Icon className="w-5 h-5" style={{ color: c }} />{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 space-y-3">{children}</div>
      </div>
    </div>
  );
};

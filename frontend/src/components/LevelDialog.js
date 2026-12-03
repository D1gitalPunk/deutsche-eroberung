import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Check, Star, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";
import { SEASON_STYLE } from "@/lib/game";

export const LevelDialog = ({ era, level, unlocked, onClose }) => {
  const navigate = useNavigate();
  const { player } = useStore();
  if (!era) return null;
  const s = SEASON_STYLE[era.num];
  const r = level && player.results[level.quest.id];
  return (
    <Dialog open={Boolean(level)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-xl border-2 border-[#B89B6A] p-0 overflow-hidden max-w-md" data-testid="level-dialog">
        {level && (
          <>
            <div className="p-6 pb-5 text-white" style={{ background: s.c, backgroundImage: `linear-gradient(100deg, ${s.c} 40%, ${s.c}80), url(${era.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
              <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Saison {era.num} · Folge {level.num} · {level.period}</p>
              <DialogTitle className="font-display font-extrabold text-3xl leading-tight mt-1" data-testid="level-dialog-title">{level.title}</DialogTitle>
              <div className="flex gap-1 mt-2">{[1, 2, 3].map((k) => <Star key={k} className="w-5 h-5" stroke="none" fill={(r?.stars || 0) >= k ? "#F0DCA0" : "rgba(255,255,255,.35)"} />)}</div>
            </div>
            <div className="p-6 pt-4 space-y-4">
              <p className="font-semibold text-[#4A3A2A]">{level.summary}</p>
              {level.articles.length > 0 && (
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#7D6A52] mb-2">Erst lesen? (optional · +10 XP je Artikel)</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {level.articles.map((a) => (
                      <Link key={a.id} to={`/spiel/epoche/${era.id}/artikel/${a.id}`} data-testid={`level-article-${a.id}`} className="flex items-center gap-3 rounded-lg border-2 border-[#B89B6A] px-3 py-2 hover:bg-[#E9DCBC]">
                        {player.read.includes(a.id) ? <Check className="w-4 h-4 text-[#4F7A3A]" strokeWidth={3} /> : <BookOpen className="w-4 h-4" style={{ color: s.d }} />}
                        <span className={`text-sm font-bold ${a.parent ? "text-[#6B5A45]" : ""}`}>{a.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {unlocked ? (
                <button data-testid="level-start-button" onClick={() => navigate(`/spiel/epoche/${era.id}/quest/${level.quest.id}`)} className="btn3d w-full py-4 text-white text-lg" style={{ background: s.c, "--edge": s.d }}>
                  {r ? "Nochmal spielen" : "Start"} · {level.quest.questions.length} Fragen
                </button>
              ) : (
                <p data-testid="level-locked-note" className="flex items-center gap-2 font-bold text-[#7D6A52] bg-[#E3D4B0] rounded-lg p-3"><Lock className="w-4 h-4" />Bestehe zuerst die vorherige Folge.</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

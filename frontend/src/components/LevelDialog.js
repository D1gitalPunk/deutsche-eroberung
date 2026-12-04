import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Check, Star, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";
import { SEASON_STYLE } from "@/lib/game";
import { checkpointPassed, checkpointQuestId, episodeCheckpointsReady } from "@/lib/checkpoints";

export const LevelDialog = ({ era, level, unlocked, onClose }) => {
  const navigate = useNavigate();
  const { player } = useStore();
  if (!era) return null;
  const s = SEASON_STYLE[era.num];
  const r = level && player.results[level.quest.id];
  const checkpointsReady = episodeCheckpointsReady(level, player.results);
  return (
    <Dialog open={Boolean(level)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-md overflow-y-auto rounded-xl border-2 border-[#B89B6A] p-0" data-testid="level-dialog">
        {level && (
          <>
            <div className="p-6 pb-5 text-white" style={{ background: s.c, backgroundImage: `linear-gradient(100deg, ${s.c} 40%, ${s.c}80), url(${era.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
              <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Saison {era.num} · Folge {level.num} · {level.period}</p>
              <DialogTitle className="mt-1 font-display text-3xl font-extrabold leading-tight" data-testid="level-dialog-title">{level.title}</DialogTitle>
              <div className="mt-2 flex gap-1" data-testid="level-dialog-stars">
                {[1, 2, 3].map((k) => (
                  <Star
                    key={k}
                    className="h-5 w-5"
                    stroke="#E8C46A"
                    strokeWidth={2}
                    fill={(r?.stars || 0) >= k ? "#E8C46A" : "none"}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4 p-6 pt-4">
              <p className="font-semibold text-[#4A3A2A]">{level.summary}</p>
              {level.articles.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#7D6A52]">Erst lesen? (optional · +10 XP je Artikel)</p>
                  <div className="max-h-48 space-y-2 overflow-y-auto">
                    {level.articles.map((a) => {
                      const steps = a.checkpoints || [];
                      const done = steps.filter((step) => checkpointPassed(player.results[checkpointQuestId(a.id, step.id)])).length;
                      return (
                      <Link key={a.id} to={`/spiel/epoche/${era.id}/artikel/${a.id}`} data-testid={`level-article-${a.id}`} className="flex items-center gap-3 rounded-lg border-2 border-[#B89B6A] px-3 py-2 hover:bg-[#E9DCBC]">
                        {player.read.includes(a.id) ? <Check className="h-4 w-4 text-[#4F7A3A]" strokeWidth={3} /> : <BookOpen className="h-4 w-4" style={{ color: s.d }} />}
                        <span className={`text-sm font-bold ${a.parent ? "text-[#6B5A45]" : ""}`}>{a.title}</span>
                        {steps.length > 0 && <span className="ml-auto text-xs font-extrabold text-[#7D6A52]">{done}/{steps.length}</span>}
                      </Link>
                      );
                    })}
                  </div>
                </div>
              )}
              {unlocked && checkpointsReady ? (
                <button data-testid="level-start-button" onClick={() => navigate(`/spiel/epoche/${era.id}/quest/${level.quest.id}`)} className="btn3d w-full py-4 text-lg text-white" style={{ background: s.c, "--edge": s.d }}>
                  {r ? "Nochmal spielen" : "Start"} · {level.quest.questions.length} Fragen
                </button>
              ) : unlocked ? (
                <p data-testid="level-checkpoints-note" className="flex items-center gap-2 rounded-lg bg-[#E3D4B0] p-3 font-bold text-[#7D6A52]"><Lock className="h-4 w-4" />Bestehe zuerst die Artikel-Abschnitte.</p>
              ) : (
                <p data-testid="level-locked-note" className="flex items-center gap-2 rounded-lg bg-[#E3D4B0] p-3 font-bold text-[#7D6A52]"><Lock className="h-4 w-4" />Bestehe zuerst die vorherige Folge.</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

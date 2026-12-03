import { motion } from "framer-motion";
import { Star, Lock, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { SEASON_STYLE, levelsFor, passed } from "@/lib/game";
import { Chest } from "@/components/Collectibles";
import { Shield } from "@/components/Rank";

const OFFS = [0, 70, 105, 70, 0, -70, -105, -70];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export const LevelPath = ({ era, onOpen }) => {
  const { player, isConquered } = useStore();
  const s = SEASON_STYLE[era.num];
  const levels = levelsFor(era);
  return (
    <div className="map-bg flex flex-col items-center gap-6 py-10 mt-4 overflow-hidden" data-testid={`level-path-${era.id}`}>
      {levels.map((l, i) => {
        const r = player.results[l.quest.id];
        const done = passed(r);
        const unlocked = i === 0 || passed(player.results[levels[i - 1].quest.id]);
        const current = unlocked && !done;
        return (
          <div key={l.id} id={`level-${l.id}`} style={{ transform: `translateX(${OFFS[i % 8]}px)` }} className="relative flex flex-col items-center">
            {current && <span className="absolute -top-8 z-10 bg-[#8A2F2F] border-2 border-[#E8C46A] text-[#F6ECD2] rounded px-3 py-0.5 text-[11px] font-display font-extrabold tracking-widest animate-bounce">EROBERN</span>}
            <motion.button whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.06 }} onClick={() => onOpen(l, unlocked)} data-testid={`level-bubble-${l.id}`}
              aria-label={`Folge ${l.num}: ${l.title}`} className={current ? "glow" : ""}>
              <Shield size={68} color={unlocked ? s.c : "#9A8B6E"} edge={unlocked ? s.d : "#6B5E48"} gold={unlocked ? "#E8C46A" : "#BDAE8E"}>
                {done ? <Check className="w-8 h-8 text-[#F6ECD2]" strokeWidth={3.5} />
                  : unlocked ? <span className="font-display font-extrabold text-2xl text-[#F6ECD2] drop-shadow">{ROMAN[i] || i + 1}</span>
                  : <Lock className="w-6 h-6 text-[#E3D4B0]" />}
              </Shield>
            </motion.button>
            <div className="flex gap-0.5 mt-2" data-testid={`level-stars-${l.id}`}>
              {[1, 2, 3].map((k) => <Star key={k} className="w-4 h-4" stroke="#5A3E1E" strokeWidth={1.5} fill={(r?.stars || 0) >= k ? "#E8C46A" : "#BDAE8E"} />)}
            </div>
            <p className="text-[12px] font-extrabold text-[#2A1E14] mt-1 max-w-[140px] text-center leading-tight bg-[#F6ECD2]/85 border border-[#B89B6A] rounded px-2 py-0.5">{l.title}</p>
          </div>
        );
      })}
      <div data-testid={`season-chest-${era.id}`} className={`flex flex-col items-center ${isConquered(era) ? "" : "grayscale-[50%]"}`} style={{ transform: `translateX(${OFFS[levels.length % 8]}px)` }}>
        <Chest open={isConquered(era)} size={92} />
        <p className="text-[12px] font-extrabold text-[#2A1E14] bg-[#F6ECD2]/85 border border-[#B89B6A] rounded px-2 py-0.5">{isConquered(era) ? "Kriegskasse geöffnet" : "Kriegskasse"}</p>
      </div>
    </div>
  );
};

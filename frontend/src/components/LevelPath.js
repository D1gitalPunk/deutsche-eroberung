import { motion } from "framer-motion";
import { Star, Lock, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { SEASON_STYLE, levelsFor, passed } from "@/lib/game";
import { Chest } from "@/components/Collectibles";
import { Shield } from "@/components/Rank";
import { GUIDE_IMG_CLASS } from "@/components/Guide";
import { guideSrc } from "@/lib/guide";

/** Keep plaques inside the content: mild on phone, wider on desktop. */
const SHIFT = [
  "translate-x-0",
  "translate-x-7 sm:translate-x-14",
  "translate-x-12 sm:translate-x-24",
  "translate-x-7 sm:translate-x-14",
  "translate-x-0",
  "-translate-x-7 sm:-translate-x-14",
  "-translate-x-12 sm:-translate-x-24",
  "-translate-x-7 sm:-translate-x-14",
];
/** The guide stands beside the shield, on the side facing the middle of the screen. */
const GUIDE_SIDE = [
  "right-[calc(50%+2.75rem)]",
  "right-[calc(50%+2.75rem)]",
  "right-[calc(50%+2.75rem)]",
  "right-[calc(50%+2.75rem)]",
  "left-[calc(50%+2.75rem)]",
  "left-[calc(50%+2.75rem)]",
  "left-[calc(50%+2.75rem)]",
  "left-[calc(50%+2.75rem)]",
];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export const LevelPath = ({ era, onOpen }) => {
  const { player, isConquered } = useStore();
  const s = SEASON_STYLE[era.num];
  const levels = levelsFor(era);
  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-28 px-5 py-10 sm:gap-36 sm:px-12 sm:py-14" data-testid={`level-path-${era.id}`}>
      {levels.map((l, i) => {
        const r = player.results[l.quest.id];
        const done = passed(r);
        const unlocked = i === 0 || passed(player.results[levels[i - 1].quest.id]);
        const current = unlocked && !done;
        return (
          <div
            key={l.id}
            id={`level-${l.id}`}
            className={`relative z-10 flex w-full max-w-[17.5rem] flex-col items-center sm:max-w-[19rem] ${SHIFT[i % 8]}`}
          >
            {current && (
              <img
                src={guideSrc({ pose: "happy", season: era.num, episode: l.id })}
                alt=""
                aria-hidden="true"
                data-testid="path-guide"
                className={`pointer-events-none absolute -top-4 h-24 sm:h-28 ${GUIDE_SIDE[i % 8]} ${GUIDE_IMG_CLASS}`}
              />
            )}
            {current && (
              <span className="absolute -top-9 z-10 animate-bounce rounded border-2 border-[#E8C46A] bg-[#8A2F2F] px-3 py-0.5 font-display text-[11px] font-extrabold tracking-widest text-[#F6ECD2]">
                EROBERN
              </span>
            )}
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.06 }}
              onClick={() => onOpen(l, unlocked)}
              data-testid={`level-bubble-${l.id}`}
              aria-label={`Folge ${l.num}: ${l.title}`}
              className={current ? "glow" : ""}
            >
              <Shield size={current ? 78 : 68} color={unlocked ? s.c : "#9A8B6E"} edge={unlocked ? s.d : "#6B5E48"} gold={unlocked ? "#E8C46A" : "#BDAE8E"}>
                {done ? <Check className="h-8 w-8 text-[#F6ECD2]" strokeWidth={3.5} />
                  : unlocked ? <span className="font-display text-2xl font-extrabold text-[#F6ECD2] drop-shadow">{ROMAN[i] || i + 1}</span>
                  : <Lock className="h-6 w-6 text-[#E3D4B0]" />}
              </Shield>
            </motion.button>
            <div className="mt-2 flex gap-1 rounded-md border-2 border-[#7A5A30] bg-[#F6ECD2] px-2.5 py-1 shadow-[0_2px_0_#5A3E1E]" data-testid={`level-stars-${l.id}`}>
              {[1, 2, 3].map((k) => (
                <Star
                  key={k}
                  className="h-4 w-4"
                  stroke="#E8C46A"
                  strokeWidth={1.8}
                  fill={(r?.stars || 0) >= k ? "#E8C46A" : "none"}
                />
              ))}
            </div>
            <p className="card-game mt-2.5 w-full px-3.5 py-2.5 text-center font-display text-[15px] font-extrabold leading-snug tracking-wide text-[#2A1E14] sm:text-base">
              {l.title}
            </p>
            {current && (
              <button
                type="button"
                data-testid="continue-button"
                onClick={() => onOpen(l, true)}
                className="btn3d mt-3 min-h-12 w-full max-w-[13.5rem] bg-[#4F7A3A] px-4 py-2.5 text-sm text-white [--edge:#34522A]"
              >
                Weiterspielen
              </button>
            )}
          </div>
        );
      })}
      <div
        data-testid={`season-chest-${era.id}`}
        className={`relative z-10 flex flex-col items-center ${SHIFT[levels.length % 8]} ${isConquered(era) ? "" : "grayscale-[50%]"}`}
      >
        <Chest open={isConquered(era)} size={92} />
        <p className="card-game mt-1 px-3 py-1 text-[13px] font-extrabold text-[#2A1E14]">
          {isConquered(era) ? "Kriegskasse geöffnet" : "Kriegskasse"}
        </p>
      </div>
    </div>
  );
};

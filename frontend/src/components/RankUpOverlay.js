import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { RANKS } from "@/lib/game";
import { sfx, burst } from "@/lib/sound";
import { RankEmblem } from "@/components/Rank";
import { Guide } from "@/components/Guide";

export const RankUpOverlay = () => {
  const { player, clearRank } = useStore();
  const i = player.pendingRanks?.[0];
  useEffect(() => { if (i !== undefined) { sfx.rankup(); burst({ particleCount: 200, spread: 120 }); } }, [i, player.pendingRanks?.length]);
  return (
    <AnimatePresence>
      {i !== undefined && (
        <motion.div key={`${i}-${player.pendingRanks.length}`} data-testid="rankup-overlay" className="fixed inset-0 z-[80] bg-[#2A1E14]/80 backdrop-blur-sm flex items-center justify-center p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="card-game p-8 sm:p-10 text-center max-w-md w-full" initial={{ scale: 0.5, y: 40 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 14 }}>
            <p className="font-extrabold uppercase tracking-widest text-sm text-[#B8692A]">Aufstieg!</p>
            <motion.div className="flex justify-center my-6" initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ delay: 0.25, type: "spring" }}>
              <RankEmblem index={i} size={120} />
            </motion.div>
            <p className="font-display font-extrabold text-4xl" data-testid="rankup-name">{RANKS[i].name}</p>
            <p className="text-[#6B5A45] font-semibold mt-2">Du wurdest in einen neuen Rang erhoben.</p>
            <div className="flex justify-center mt-4"><Guide pose="celebrating" size={90} text="Hervorragend – weiter so!" /></div>
            <button data-testid="rankup-close-button" onClick={clearRank} className="btn3d w-full mt-6 py-3 bg-[#4F7A3A] [--edge:#34522A] text-white">Weiter</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake, Heart, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";
import { sfx, burst } from "@/lib/sound";
import { Chest, HistoryCard } from "@/components/Collectibles";

const RewardView = ({ reward }) => {
  if (reward.type === "card") return <div className="w-40 mx-auto"><HistoryCard card={reward.card} /><p className="font-bold mt-4">Neue Geschichtskarte!</p></div>;
  const map = {
    xp: { Icon: Zap, c: "#D4A648", t: `+${reward.amount} XP`, d: "Bonus-Erfahrung" },
    freeze: { Icon: Snowflake, c: "#2F5D8A", t: "Serien-Schutz", d: "Schützt deine Serie für einen verpassten Tag." },
    heart: { Icon: Heart, c: "#9E2F2A", t: "Extra-Herz", d: "Dein nächstes Level startet mit 4 Herzen." },
  }[reward.type];
  return (
    <div>
      <div className="w-24 h-24 rounded-xl mx-auto flex items-center justify-center" style={{ background: map.c }}><map.Icon className="w-12 h-12 text-white" fill="white" /></div>
      <p className="font-display font-extrabold text-3xl mt-4" data-testid="chest-reward-title">{map.t}</p>
      <p className="text-[#6B5A45] font-semibold">{map.d}</p>
    </div>
  );
};

export const ChestDialog = ({ chest, onClose }) => {
  const { openChest } = useStore();
  const [reward, setReward] = useState(null);
  const open = () => { sfx.chest(); burst({ origin: { y: 0.5 } }); setReward(openChest(chest.id)); };
  const close = () => { setReward(null); onClose(); };
  return (
    <Dialog open={Boolean(chest)} onOpenChange={(o) => !o && close()}>
      <DialogContent className="rounded-xl border-2 border-[#B89B6A] text-center max-w-sm" data-testid="chest-dialog">
        <DialogTitle className="font-display text-2xl">{reward ? "Belohnung!" : "Schatztruhe"}</DialogTitle>
        <p className="text-sm text-[#6B5A45] font-semibold -mt-2">{chest?.source}</p>
        <AnimatePresence mode="wait">
          {!reward ? (
            <motion.button key="c" data-testid="chest-open-button" onClick={open} className="mx-auto my-6 block"
              animate={{ rotate: [0, -6, 6, -4, 4, 0] }} transition={{ repeat: Infinity, duration: 1.2, repeatDelay: 0.6 }}>
              <Chest size={150} /><span className="block font-extrabold mt-2 text-[#1F4266]">Tippe zum Öffnen</span>
            </motion.button>
          ) : (
            <motion.div key="r" className="my-4" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 12 }}>
              <RewardView reward={reward} />
            </motion.div>
          )}
        </AnimatePresence>
        {reward && <button data-testid="chest-close-button" onClick={close} className="btn3d w-full py-3 bg-[#4F7A3A] [--edge:#34522A] text-white">Super!</button>}
      </DialogContent>
    </Dialog>
  );
};

export const ChestShelf = () => {
  const { player } = useStore();
  const [active, setActive] = useState(null);
  return (
    <>
      {!player.chests.length && <p className="text-sm text-[#7D6A52] font-semibold" data-testid="chests-empty">Keine Truhen – erfülle Missionen, schließe Saisons ab oder halte deine Serie!</p>}
      <div className={player.chests.length ? "flex flex-wrap gap-4" : "hidden"} data-testid="chest-shelf">
        {player.chests.map((c) => (
          <button key={c.id} onClick={() => setActive(c)} data-testid={`chest-${c.id}`} className="card-game px-4 pt-3 pb-2 text-center hover:-translate-y-1 transition-transform floaty">
            <Chest size={70} /><p className="text-[11px] font-extrabold text-[#6B5A45] mt-1">{c.source}</p>
          </button>
        ))}
      </div>
      <ChestDialog chest={active} onClose={() => setActive(null)} />
    </>
  );
};

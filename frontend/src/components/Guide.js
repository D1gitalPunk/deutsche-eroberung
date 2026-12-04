import { motion } from "framer-motion";
import { guideSrc, useGuideSeason } from "@/lib/guide";

export const GUIDE_IMG_CLASS =
  "shrink-0 select-none [filter:drop-shadow(0_0_1.5px_#F6ECD2)_drop-shadow(0_6px_8px_rgba(42,30,20,.3))]";

export const Guide = ({ pose = "happy", text, size = 120, className = "", testId = "guide", season }) => {
  const current = useGuideSeason();
  const src = guideSrc({ pose, season: season || current.season, episode: current.episode });
  return (
    <div className={`flex items-end gap-3 ${className}`} data-testid={testId}>
      <motion.img key={src} src={src} alt="Dein Begleiter" style={{ height: size }} className={GUIDE_IMG_CLASS}
        data-testid={`${testId}-img`}
        initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }} />
      {text && (
        <motion.div key={text} data-testid={`${testId}-text`} className="bubble text-sm sm:text-base mb-6 max-w-xs min-w-0 flex-1 sm:flex-none"
          initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          {text}
        </motion.div>
      )}
    </div>
  );
};

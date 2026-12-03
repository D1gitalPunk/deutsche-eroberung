import { motion } from "framer-motion";

export const Guide = ({ pose = "happy", text, size = 120, className = "", testId = "guide" }) => (
  <div className={`flex items-end gap-3 ${className}`} data-testid={testId}>
    <motion.img key={pose} src={`/guide/${pose}.png`} alt="Die Chronistin" style={{ height: size, WebkitMaskImage: "linear-gradient(to bottom, #000 78%, transparent)", maskImage: "linear-gradient(to bottom, #000 78%, transparent)" }}
      className="shrink-0 select-none drop-shadow-[0_6px_10px_rgba(42,30,20,.35)]"
      initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }} />
    {text && (
      <motion.div key={text} data-testid={`${testId}-text`} className="bubble text-sm sm:text-base mb-6 max-w-xs min-w-0 flex-1 sm:flex-none"
        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
        {text}
      </motion.div>
    )}
  </div>
);

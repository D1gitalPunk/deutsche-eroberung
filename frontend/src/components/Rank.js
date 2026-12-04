import * as Icons from "lucide-react";
import { RANKS, rankIndex } from "@/lib/game";

const SHIELD = "M50 4 L94 16 V54 C94 82 74 100 50 112 C26 100 6 82 6 54 V16 Z";

export const Shield = ({ color, edge, size = 56, children, gold = "#E8C46A", className = "", style }) => (
  <div className={`relative shrink-0 ${className}`} style={{ width: size, height: size * 1.16, ...style }}>
    <svg viewBox="0 0 100 116" className="absolute inset-0 w-full h-full drop-shadow-[0_3px_0_rgba(20,12,6,.55)]" aria-hidden>
      <path d={SHIELD} fill={edge} transform="translate(0 4)" />
      <path d={SHIELD} fill={color} stroke={gold} strokeWidth="6" />
      <path d="M50 14 L84 23 V54 C84 76 68 90 50 100 C32 90 16 76 16 54 V23 Z" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="2" />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center pb-[12%]">{children}</div>
  </div>
);

export const RankEmblem = ({ index, size = 56 }) => {
  const r = RANKS[index];
  const Icon = Icons[r.icon] || Icons.Crown;
  return (
    <span data-testid="rank-emblem">
      <Shield color={r.color} edge={r.edge} size={size} gold={index >= 8 ? "#FFE7A0" : "#E8C46A"}>
        <Icon className="text-[#F6ECD2]" style={{ width: size * 0.42, height: size * 0.42 }} strokeWidth={2.2} />
      </Shield>
    </span>
  );
};

export function rankProgress(xp) {
  const i = rankIndex(xp);
  const current = RANKS[i];
  const next = RANKS[i + 1];
  const pct = next ? ((xp - current.xp) / (next.xp - current.xp)) * 100 : 100;
  return { index: i, current, next, pct };
}

export const RankBar = ({ xp, compact }) => {
  const { index: i, next, pct } = rankProgress(xp);
  return (
    <div className="flex items-center gap-4 w-full" data-testid="rank-bar">
      <RankEmblem index={i} size={compact ? 38 : 54} />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline gap-2">
          <p className="font-display font-extrabold text-xl leading-none" data-testid="rank-name">{RANKS[i].name}</p>
          <p className="text-xs font-bold text-[#7D6A52]" data-testid="rank-xp">{next ? `${xp} / ${next.xp} XP` : `${xp} XP · Höchster Rang`}</p>
        </div>
        <div className="h-4 rounded-sm bg-[#3A2A1C] mt-2 overflow-hidden border-2 border-[#7A5A30] shadow-[inset_0_2px_4px_rgba(0,0,0,.5)]">
          <div className="h-full transition-[width] duration-700" style={{ width: `${pct}%`, background: "linear-gradient(180deg,#F0D58A,#C99A2E 60%,#9C7424)" }} />
        </div>
        {!compact && next && <p className="text-xs text-[#7D6A52] mt-1 font-bold">Nächster Rang: {next.name}</p>}
      </div>
    </div>
  );
};

import * as Icons from "lucide-react";
import { SEASON_STYLE } from "@/lib/game";

export const Chest = ({ open, size = 96, color = "#D2802E" }) => (
  <svg viewBox="0 0 100 92" width={size} height={size * 0.92} aria-hidden>
    {open && <circle cx="50" cy="44" r="30" fill="#FFE27A" opacity=".7" />}
    <rect x="10" y="42" width="80" height="44" rx="9" fill="#B5651D" stroke="#7A4310" strokeWidth="4" />
    <rect x="10" y="56" width="80" height="7" fill="#D4A648" />
    <g style={{ transformOrigin: "14px 42px", transform: open ? "rotate(-28deg)" : "none", transition: "transform .45s cubic-bezier(.2,1.4,.4,1)" }}>
      <path d="M10 44 Q10 12 50 12 Q90 12 90 44 Z" fill={color} stroke="#7A4310" strokeWidth="4" />
      <rect x="43" y="34" width="14" height="16" rx="4" fill="#D4A648" stroke="#7A4310" strokeWidth="3" />
    </g>
  </svg>
);

export const HistoryCard = ({ card, owned = true }) => {
  const s = SEASON_STYLE[card.era] || SEASON_STYLE["00"];
  const Icon = Icons[card.icon] || Icons.Star;
  if (!owned) return (
    <div data-testid={`card-locked-${card.id}`} className="rounded-lg border-2 border-dashed border-[#A8926A] bg-[#E3D4B0] aspect-[3/4] flex flex-col items-center justify-center text-[#A8926A]">
      <Icons.HelpCircle className="w-10 h-10" /><p className="text-xs font-bold mt-2">Saison {card.era}</p>
    </div>
  );
  return (
    <div data-testid={`card-${card.id}`} className="rounded-lg overflow-hidden aspect-[3/4] flex flex-col bg-[#F5EAD0]" style={{ border: `3px solid ${s.c}`, boxShadow: `0 5px 0 ${s.d}` }}>
      <div className="flex-1 flex items-center justify-center" style={{ background: s.soft }}><Icon className="w-12 h-12" style={{ color: s.d }} strokeWidth={2.2} /></div>
      <div className="p-3">
        <p className="font-display font-extrabold leading-tight text-[15px]">{card.title}</p>
        <p className="text-[11px] text-[#6B5A45] mt-1 leading-snug">{card.fact}</p>
      </div>
    </div>
  );
};

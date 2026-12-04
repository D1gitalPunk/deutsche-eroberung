import { campaignProgress } from "@/lib/checkpoints";

export function CampaignBar({ eras, results, className = "" }) {
  const { pct } = campaignProgress(eras, results);
  return (
    <div className={`rounded-[10px] border-2 border-[#7A5A30] bg-[#F6ECD2]/[0.96] px-3 py-2 shadow-[0_3px_0_#5A3E1E] ${className}`} data-testid="campaign-bar">
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-display text-sm font-extrabold text-[#2A1E14]">Feldzug</p>
        <p className="text-[11px] font-bold text-[#5A3E1E]" data-testid="campaign-percent">{pct}%</p>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-sm border border-[#7A5A30] bg-[#3A2A1C]">
        <div className="h-full" style={{ width: `${pct}%`, background: "linear-gradient(180deg,#F0D58A,#C99A2E 60%,#9C7424)" }} />
      </div>
    </div>
  );
}

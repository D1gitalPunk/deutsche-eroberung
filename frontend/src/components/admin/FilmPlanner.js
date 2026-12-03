import { useState } from "react";
import { Film, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const STATUSES = ["geplant", "in Produktion", "veröffentlicht"];

export const FilmPlanner = ({ era }) => {
  const { updateEra } = useStore();
  const [title, setTitle] = useState("");
  const set = (films) => updateEra(era.id, { films });
  return (
    <div className="max-w-2xl space-y-4" data-testid="admin-film-planner">
      {era.films.map((f, i) => (
        <div key={i} className="flex items-center gap-3 border border-[#B89B6A]/70 rounded-md p-3" data-testid={`admin-film-row-${i}`}>
          <Film className="w-4 h-4 text-[#1F4266]" /><span className="flex-1 text-sm">{f.title}</span>
          <select data-testid={`admin-film-status-${i}`} value={f.status} onChange={(e) => set(era.films.map((x, j) => (j === i ? { ...x, status: e.target.value } : x)))} className="bg-[#F5EAD0] border border-[#B89B6A] rounded text-xs p-1.5">
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button data-testid={`admin-film-delete-${i}`} onClick={() => set(era.films.filter((_, j) => j !== i))} className="text-[#6E1F1B]"><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
      <div className="flex gap-2">
        <Input data-testid="admin-film-title" placeholder="Filmtitel" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Button data-testid="admin-film-add" disabled={!title.trim()} onClick={() => { set([...era.films, { title, status: "geplant" }]); setTitle(""); }} className="btn3d bg-[#4F7A3A] [--edge:#34522A] text-white hover:bg-[#4F7A3A]">Hinzufügen</Button>
      </div>
    </div>
  );
};

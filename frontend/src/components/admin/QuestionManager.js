import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const EMPTY = { question: "", options: ["", "", "", ""], answer: 0, explanation: "" };

export const QuestionManager = ({ era }) => {
  const { updateEra } = useStore();
  const [qi, setQi] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const quest = era.quests[qi];
  if (!quest) return <p className="text-[#7D6A52] text-sm">Keine Quests in dieser Epoche.</p>;

  const setQuest = (patch) => updateEra(era.id, { quests: era.quests.map((x, i) => (i === qi ? { ...x, ...patch } : x)) });
  const add = () => { setQuest({ questions: [...quest.questions, form] }); setForm(EMPTY); toast.success("Frage hinzugefügt"); };
  const valid = form.question.trim() && form.options.every((o) => o.trim());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {era.quests.map((x, i) => <button key={x.id} onClick={() => setQi(i)} data-testid={`admin-quest-tab-${x.id}`} className={`text-sm px-3 py-1.5 rounded-full border ${i === qi ? "border-[#2F5D8A] text-[#1F4266] bg-[#D3D9DC]" : "border-[#B89B6A] text-[#6B5A45]"}`}>{x.title}</button>)}
        <label className="flex items-center gap-2 text-sm text-[#6B5A45] ml-auto">
          <input type="checkbox" data-testid="admin-quest-active-toggle" checked={quest.status === "aktiv"} onChange={(e) => setQuest({ status: e.target.checked ? "aktiv" : "demnaechst" })} />
          Quest aktiv (sonst „Demnächst“)
        </label>
      </div>
      <div className="border border-[#B89B6A]/70 rounded-md overflow-x-auto" data-testid="admin-question-table">
        <table className="w-full text-sm min-w-[520px]">
          <thead className="bg-[#F5EAD0] text-left font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D6A52]"><tr><th className="p-3">#</th><th className="p-3">Frage</th><th className="p-3">Richtige Antwort</th><th className="p-3" /></tr></thead>
          <tbody>
            {quest.questions.map((x, i) => (
              <tr key={i} className="border-t border-[#B89B6A]/60" data-testid={`admin-question-row-${i}`}>
                <td className="p-3 text-[#7D6A52]">{i + 1}</td><td className="p-3">{x.question}</td><td className="p-3 text-[#34522A]">{x.options[x.answer]}</td>
                <td className="p-3 text-right"><button data-testid={`admin-question-delete-${i}`} onClick={() => setQuest({ questions: quest.questions.filter((_, j) => j !== i) })} className="text-[#6E1F1B] hover:text-red-200"><Trash2 className="w-4 h-4" /></button></td>
              </tr>
            ))}
            {!quest.questions.length && <tr><td colSpan={4} className="p-4 text-[#7D6A52]">Noch keine Fragen.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="border border-[#B89B6A]/70 rounded-md p-6 space-y-3 max-w-2xl" data-testid="admin-question-form">
        <p className="font-display text-lg">Neue Frage</p>
        <Input data-testid="admin-question-text" placeholder="Fragetext" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
        {form.options.map((o, i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="radio" name="answer" data-testid={`admin-question-correct-${i}`} checked={form.answer === i} onChange={() => setForm({ ...form, answer: i })} />
            <Input data-testid={`admin-question-option-${i}`} placeholder={`Antwort ${String.fromCharCode(65 + i)}`} value={o} onChange={(e) => setForm({ ...form, options: form.options.map((p, j) => (j === i ? e.target.value : p)) })} />
          </div>
        ))}
        <Input data-testid="admin-question-explanation" placeholder="Erklärung / historischer Hintergrund" value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} />
        <Button data-testid="admin-question-add" disabled={!valid} onClick={add} className="btn3d bg-[#4F7A3A] [--edge:#34522A] text-white hover:bg-[#4F7A3A]">Frage hinzufügen</Button>
      </div>
    </div>
  );
};

import { useState } from "react";
import { GiQuillInk } from "react-icons/gi";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export const FeedbackDialog = () => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const submit = () => { toast.success("Danke! Dein Feedback wurde gespeichert (Prototyp)."); setText(""); setOpen(false); };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          data-testid="feedback-open-button"
          aria-label="Feedback / Vorschlag"
          title="Feedback / Vorschlag"
          className="chrome-btn h-8 w-8 min-h-8 min-w-8 text-xs font-bold sm:h-9 sm:w-auto sm:min-h-9 sm:px-2.5"
        >
          <GiQuillInk className="h-[18px] w-[18px]" />
          <span className="hidden sm:inline">Feedback</span>
        </button>
      </DialogTrigger>
      <DialogContent className="rounded-xl border-2 border-[#B89B6A]" data-testid="feedback-dialog">
        <DialogHeader><DialogTitle className="font-display text-2xl">Feedback / Vorschlag</DialogTitle></DialogHeader>
        <p className="text-sm text-[#6B5A45] font-semibold">Fehler entdeckt, Quelle fehlt oder Idee für ein Level? Schreib uns.</p>
        <Textarea data-testid="feedback-textarea" value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="Deine Nachricht…" className="rounded-lg border-2" />
        <button data-testid="feedback-submit-button" disabled={!text.trim()} onClick={submit} className="btn3d py-3 bg-[#4F7A3A] [--edge:#34522A] text-white">Absenden</button>
      </DialogContent>
    </Dialog>
  );
};

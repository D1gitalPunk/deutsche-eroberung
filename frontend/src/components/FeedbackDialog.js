import { useState } from "react";
import { MessageSquare } from "lucide-react";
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
        <button data-testid="feedback-open-button" aria-label="Feedback / Vorschlag"
          className="fixed bottom-24 lg:bottom-6 right-4 z-40 flex items-center gap-2 rounded-lg bg-[#9E2F2A] text-white text-sm font-extrabold p-3 sm:px-4 shadow-[0_4px_0_#6E1F1B] active:translate-y-1 active:shadow-none transition-transform">
          <MessageSquare className="w-5 h-5" /><span className="hidden sm:inline">Feedback</span>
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

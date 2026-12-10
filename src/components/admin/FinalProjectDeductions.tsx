import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABEL, STATUS_LABEL, flagKind, formatPoints } from "@/lib/final-project-deductions";
import { downloadFinalProjectDeductionSource, listFinalProjectDeductionFlags } from "@/lib/final-video-review.functions";

const KIND_CLASS: Record<ReturnType<typeof flagKind>, string> = {
  proposed_notice: "border-destructive text-destructive",
  conflict: "border-amber-500 text-amber-700 line-through",
  clarification: "border-border text-muted-foreground",
  followup: "border-primary text-primary",
  verify: "border-amber-500 text-amber-700",
  other: "border-border",
};
const KIND_LABEL: Record<ReturnType<typeof flagKind>, string> = {
  proposed_notice: "Proposed notice", conflict: "Conflict — later zero/acceptance", clarification: "Clarification",
  followup: "Follow-up", verify: "Verify first", other: "Reference",
};

export function FinalProjectDeductions({ teamId }: { teamId: string }) {
  const listFn = useServerFn(listFinalProjectDeductionFlags);
  const dlFn = useServerFn(downloadFinalProjectDeductionSource);
  const q = useQuery({ queryKey: ["admin", "final-project-deductions", teamId], queryFn: () => listFn({ data: { teamId } }) });
  const flags = q.data ?? [];

  async function download(sourceId: string) {
    try {
      const f = await dlFn({ data: { sourceId } });
      const bin = Uint8Array.from(atob(f.base64), (c) => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bin], { type: f.contentType }));
      const a = document.createElement("a"); a.href = url; a.download = f.fileName; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { toast.error(e instanceof Error ? e.message : "Download failed"); }
  }

  return <section className={`mb-6 space-y-2 ${flags.length ? "" : "print:hidden"}`}>
    <h2 className="font-semibold">Individual final project deductions</h2>
    <p className="text-xs text-muted-foreground">Grading references from the final-project peer-review analysis — separate from the video runtime deduction and peer-review grades. You decide any deduction.</p>
    {q.isLoading ? <p className="text-sm text-muted-foreground">Loading…</p>
      : q.isError ? <p className="text-sm text-destructive">Could not load deduction flags.</p>
      : !flags.length ? <p className="text-sm text-muted-foreground">No flags recorded for this team.</p>
      : <table className="w-full text-sm border-collapse">
        <thead><tr className="border-b border-border text-left"><th className="py-1 pr-2">Student</th><th className="py-1 pr-2">Proposed</th><th className="py-1 pr-2">Category</th><th className="py-1 pr-2">Status</th><th className="py-1 pr-2">Note</th><th className="py-1 print:hidden">Source</th></tr></thead>
        <tbody>{flags.map((f) => { const k = flagKind(f); return <tr key={f.id} className="border-b border-border align-top">
          <td className="py-1 pr-2">{f.studentName}<div><Badge variant="outline" className={KIND_CLASS[k]}>{KIND_LABEL[k]}</Badge></div></td>
          <td className="py-1 pr-2 whitespace-nowrap">{formatPoints(f.pointsMin, f.pointsMax)}</td>
          <td className="py-1 pr-2">{f.category ? CATEGORY_LABEL[f.category] : "—"}</td>
          <td className="py-1 pr-2">{f.reviewStatus ? STATUS_LABEL[f.reviewStatus] : "—"}</td>
          <td className="py-1 pr-2 whitespace-pre-line">{f.note ?? "—"}</td>
          <td className="py-1 print:hidden">{f.sourceId ? <Button size="sm" variant="ghost" onClick={() => void download(f.sourceId!)}><Download className="mr-1 h-3.5 w-3.5" />{f.sourceFileName ?? "Original"}</Button> : "—"}</td>
        </tr>; })}</tbody>
      </table>}
  </section>;
}

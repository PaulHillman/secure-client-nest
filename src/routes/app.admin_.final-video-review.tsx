import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowLeft, ExternalLink, FileText, Printer, RefreshCw, Save, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  RUBRIC_ROWS, STUDENT_MIN_SECONDS, canonicalYouTubeUrl, defaultRubric, formatRuntime,
  meetsScreenTime, parseYouTubeVideoId, rubricFromFindings, runtimeDeduction, sendBridge,
  type BridgeSummary, type FindingStatus, type LocalStatus, type RubricRow, type StudentRow,
} from "@/lib/final-video-review";
import { analyzeFinalVideoWithGemini, listFinalVideoReviews, listFinalVideoTeams, saveFinalVideoReview } from "@/lib/final-video-review.functions";
import { FinalProjectDeductions } from "@/components/admin/FinalProjectDeductions";

export const Route = createFileRoute("/app/admin_/final-video-review")({
  head: () => ({ meta: [
    { title: "Final Video Review — ClientVault Admin" },
    { name: "description", content: "Instructor-only final video review summaries." },
    { name: "robots", content: "noindex" },
  ] }),
  component: FinalVideoReviewPage,
});

const sel = "h-9 w-full rounded-md border border-input bg-background px-2 text-sm";
const STATUS_LABEL: Record<FindingStatus, string> = { met: "Met", needs_review: "Needs review", not_met: "Not met" };
type Processor = { state: "checking" | "connected" | "no-processor" | "unavailable"; status?: LocalStatus; message?: string; summary?: BridgeSummary; error?: string };

function FinalVideoReviewPage() {
  const { isAdmin, loading } = useAuth();
  if (loading) return null;
  if (!isAdmin) return <Navigate to="/app/dashboard" />;
  return <Inner />;
}

function Inner() {
  const qc = useQueryClient();
  const teamsFn = useServerFn(listFinalVideoTeams);
  const reviewsFn = useServerFn(listFinalVideoReviews);
  const saveFn = useServerFn(saveFinalVideoReview);
  const geminiFn = useServerFn(analyzeFinalVideoWithGemini);
  const teamsQ = useQuery({ queryKey: ["admin", "final-video", "teams"], queryFn: () => teamsFn() });

  const [course, setCourse] = useState("");
  const [section, setSection] = useState("");
  const [teamId, setTeamId] = useState("");
  const [urlText, setUrlText] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);

  const term = teamsQ.data?.term ?? "";
  useEffect(() => { if (term && !course) setCourse(term); }, [term, course]);
  const sections = useMemo(() => [...new Set((teamsQ.data?.teams ?? []).map((t) => t.section))].sort(), [teamsQ.data]);
  const teams = useMemo(() => (teamsQ.data?.teams ?? []).filter((t) => t.section === section)
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })), [teamsQ.data, section]);
  const team = teams.find((t) => t.id === teamId);

  const reviewsQ = useQuery({ queryKey: ["admin", "final-video", "reviews", teamId], queryFn: () => reviewsFn({ data: { teamId } }), enabled: !!teamId });

  // Editable summary
  const [runtime, setRuntime] = useState<string>("");
  const [partial, setPartial] = useState(false);
  const [verified, setVerified] = useState(false);
  const [rubric, setRubric] = useState<RubricRow[]>(defaultRubric());
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [notes, setNotes] = useState("");
  const dirty = useRef(false);
  const touch = () => { dirty.current = true; };

  const resetForm = useCallback((videoIdNext: string | null) => {
    const saved = reviewsQ.data?.find((r) => r.video_id === videoIdNext);
    dirty.current = false;
    setRuntime(saved?.runtime_seconds != null ? String(saved.runtime_seconds) : "");
    setPartial(saved?.partial ?? false); setVerified(saved?.verified ?? false);
    setRubric(saved ? rubricFromFindings(saved.rubric) : defaultRubric());
    setStudents(saved?.students ?? []); setNotes(saved?.notes ?? "");
    if (saved) dirty.current = true; // saved instructor values win over processor until explicitly applied
  }, [reviewsQ.data]);

  // Open the only saved review automatically; with two or more, the instructor picks.
  const autoOpenedFor = useRef<string | null>(null);
  useEffect(() => {
    if (!teamId || !reviewsQ.data || autoOpenedFor.current === teamId) return;
    autoOpenedFor.current = teamId;
    const only = reviewsQ.data.length === 1 ? reviewsQ.data[0] : null;
    if (only && !videoId) { setUrlText(only.source_url); setVideoId(only.video_id); }
  }, [teamId, reviewsQ.data, videoId]);

  const loadedFor = useRef<string | null>(null);
  useEffect(() => {
    // Reset only when a different video is selected and its saved reviews are known; never on refetch.
    if (!videoId) { loadedFor.current = null; return; }
    if (loadedFor.current === videoId || !reviewsQ.data) return;
    loadedFor.current = videoId;
    resetForm(videoId);
  }, [videoId, reviewsQ.data, resetForm]);

  const applySummary = useCallback((s: BridgeSummary) => {
    if (s.runtimeSeconds != null) setRuntime(String(Math.round(s.runtimeSeconds)));
    setPartial(!!s.partial); setVerified(!!s.verified);
    if (s.findings) setRubric(rubricFromFindings(s.findings));
    if (s.students) setStudents(s.students.map((x) => ({ name: x.name, appearances: x.appearances ?? null, screenSeconds: x.screenSeconds ?? null, graphics: x.graphics ?? null })));
  }, []);

  // Local processor
  const [proc, setProc] = useState<Processor>({ state: "checking" });
  const ping = useCallback(async () => {
    const r = await sendBridge<{ processor: boolean }>("ping");
    if (!r.ok) setProc({ state: "unavailable", error: r.error });
    else setProc((p) => ({ ...p, state: r.processor ? "connected" : "no-processor" }));
  }, []);
  useEffect(() => { void ping(); }, [ping]);

  const pollStatus = useCallback(async () => {
    if (!videoId || !teamId) return;
    const r = await sendBridge<{ processor: true; status: LocalStatus; message?: string; summary?: BridgeSummary }>("status", { videoId, teamKey: String(teamId) });
    if (!r.ok) { setProc({ state: "unavailable", error: r.error }); return; }
    setProc({ state: "connected", status: r.status, message: r.message, summary: r.summary });
    if (r.summary && !dirty.current && loadedFor.current === videoId) applySummary(r.summary);
  }, [videoId, teamId, applySummary]);

  useEffect(() => {
    if (!videoId || !teamId) return;
    let alive = true;
    void pollStatus();
    const t = setInterval(() => { if (alive) void pollStatus(); }, 4000);
    return () => { alive = false; clearInterval(t); };
  }, [videoId, teamId, pollStatus]);

  const urlError = urlText && !parseYouTubeVideoId(urlText) ? "Enter a YouTube watch or youtu.be share link." : null;
  const applyLink = () => {
    const id = parseYouTubeVideoId(urlText);
    if (!id) return;
    setUrlText(canonicalYouTubeUrl(id)); setVideoId(id);
  };

  const runtimeNum = runtime.trim() === "" ? null : Math.max(0, Math.floor(Number(runtime)));
  const deduction = runtimeDeduction(Number.isFinite(runtimeNum as number) ? runtimeNum : null);

  const save = useMutation({
    mutationFn: () => saveFn({ data: {
      teamId, videoId: videoId!, termLabel: course || null, runtimeSeconds: Number.isFinite(runtimeNum as number) ? runtimeNum : null,
      partial, verified, rubric, students: students.filter((s) => s.name.trim()), notes: notes || null, localStatus: proc.status ?? null,
    } }),
    onSuccess: () => { toast.success("Review saved"); void qc.invalidateQueries({ queryKey: ["admin", "final-video", "reviews", teamId] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not save review"),
  });

  // Gemini watches the YouTube video and drafts runtime, rubric evidence and on-screen time. Nothing saves until Save review.
  const [geminiDraft, setGeminiDraft] = useState(false);
  const gemini = useMutation({
    mutationFn: async () => {
      const forVideo = videoId!;
      const r = await geminiFn({ data: { teamId, videoId: forVideo } });
      if (!r.ok) throw new Error(r.error);
      return { forVideo, summary: r.summary };
    },
    onSuccess: ({ forVideo, summary }) => {
      if (loadedFor.current !== forVideo) return; // instructor moved to another video meanwhile
      dirty.current = true;
      if (summary.runtimeSeconds != null) setRuntime(String(summary.runtimeSeconds));
      setRubric(summary.findings); setPartial(false); setVerified(false);
      // Keep any saved appearance/B-roll values; only on-screen seconds come from Gemini.
      setStudents((prev) => summary.students.map((g) => ({ ...prev.find((x) => x.name.trim().toLowerCase() === g.name.toLowerCase()), name: g.name, screenSeconds: g.screenSeconds })));
      setGeminiDraft(true);
      toast.success("Gemini draft loaded — check it, then Save review");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Gemini could not analyze this video"),
  });
  useEffect(() => { setGeminiDraft(false); }, [videoId]);

  const openReport = async () => {
    if (!videoId) return;
    const r = await sendBridge("open-report", { videoId, teamKey: String(teamId) });
    if (!r.ok) toast.error(r.error);
  };

  const num = (v: string) => (v.trim() === "" ? null : Math.max(0, Math.floor(Number(v)) || 0));
  const setStudent = (i: number, patch: Partial<StudentRow>) => { touch(); setStudents((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x))); };

  return <div className="mx-auto max-w-5xl p-4 sm:p-8">
    <div className="print:hidden">
      <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/app/admin"><ArrowLeft className="mr-2 h-4 w-4" />Admin</Link></Button>
      <h1 className="font-display text-3xl mb-2">Final Video Review</h1>
      <p className="text-sm text-muted-foreground mb-6">Instructor only. Summaries assist review; you keep final grade control. Transcripts and recordings stay on the local processor.</p>

      <section className="grid gap-3 sm:grid-cols-3 mb-4">
        <div><Label htmlFor="fvr-course">Course</Label>
          <select id="fvr-course" className={sel} value={course} onChange={(e) => setCourse(e.target.value)}>
            {term && <option value={term}>{term}</option>}
          </select></div>
        <div><Label htmlFor="fvr-section">Section</Label>
          <select id="fvr-section" className={sel} value={section} onChange={(e) => { setSection(e.target.value); setTeamId(""); setVideoId(null); setUrlText(""); }}>
            <option value="">Select section</option>
            {sections.map((s) => <option key={s} value={s}>Section {s}</option>)}
          </select></div>
        <div><Label htmlFor="fvr-team">Team</Label>
          <select id="fvr-team" className={sel} value={teamId} disabled={!section} onChange={(e) => { setTeamId(e.target.value); setVideoId(null); setUrlText(""); }}>
            <option value="">Select team</option>
            {teams.map((t) => <option key={t.id} value={t.id}>{t.name}{t.displayName ? ` — ${t.displayName}` : ""}</option>)}
          </select></div>
      </section>

      {teamId && <section className="mb-6 space-y-3">
        {(reviewsQ.data?.length ?? 0) > 1 && <div className="text-sm"><span className="text-muted-foreground mr-2">Previously reviewed videos:</span>
          {reviewsQ.data!.map((r) => <Button key={r.id} size="sm" variant={r.video_id === videoId ? "secondary" : "outline"} className="mr-2 mb-1"
            onClick={() => { setUrlText(r.source_url); setVideoId(r.video_id); }}>{r.video_id} · saved {new Date(r.updated_at).toLocaleDateString("en-US", { timeZone: "America/Detroit", month: "short", day: "numeric", year: "numeric" })}</Button>)}
        </div>}
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-0 flex-1"><Label htmlFor="fvr-url">YouTube link</Label>
            <Input id="fvr-url" value={urlText} placeholder="https://www.youtube.com/watch?v=…" onChange={(e) => setUrlText(e.target.value)} onBlur={applyLink} onKeyDown={(e) => { if (e.key === "Enter") applyLink(); }} /></div>
          <Button variant="outline" onClick={applyLink} disabled={!urlText || !!urlError}>Use link</Button>
          {videoId && <Button asChild>
            <a href={canonicalYouTubeUrl(videoId)} target="_blank" rel="noopener noreferrer"
              onClick={() => { void sendBridge("prepare", { videoId, teamKey: String(teamId) }).then((r) => { if (!r.ok) toast.error(`Capture not prepared: ${r.error}`); }); }}>
              <ExternalLink className="mr-2 h-4 w-4" />Open video</a>
          </Button>}
        </div>
        {urlError && <p className="text-sm text-destructive">{urlError}</p>}
      </section>}

      {videoId && <section className="mb-6 rounded-md border border-border p-3 text-sm flex flex-wrap items-center gap-3">
        <span className="font-medium">Local processor:</span>
        {proc.state === "unavailable" ? <span className="text-muted-foreground">Unavailable — {proc.error}</span>
          : proc.state === "no-processor" ? <span className="text-muted-foreground">Extension found, processor not running</span>
          : proc.state === "checking" ? <span className="text-muted-foreground">Checking…</span>
          : <Badge variant={proc.status === "error" ? "destructive" : "secondary"}>{proc.status ?? "connected"}</Badge>}
        {proc.message && <span className="text-muted-foreground">{proc.message}</span>}
        <span className="ml-auto flex gap-2">
          <Button size="sm" variant="outline" onClick={() => { void ping(); void pollStatus(); }}><RefreshCw className="mr-1 h-3.5 w-3.5" />Retry</Button>
          {proc.summary && <Button size="sm" variant="outline" onClick={() => { applySummary(proc.summary!); dirty.current = true; }}>Load processor summary</Button>}
          {proc.status === "ready" && <Button size="sm" variant="outline" onClick={openReport}><FileText className="mr-1 h-3.5 w-3.5" />Open local report</Button>}
        </span>
      </section>}
    </div>
    {videoId && <section className="mb-6 rounded-md border border-border p-3 text-sm flex flex-wrap items-center gap-3 print:hidden">
      <span className="font-medium">Gemini:</span>
      <span className="text-muted-foreground min-w-0 flex-1">{gemini.isPending ? "Watching the video — usually under a minute. Keep this page open."
        : "Watches the YouTube video for you and drafts the runtime, rubric evidence and each student's time on screen."}</span>
      <Button size="sm" onClick={() => gemini.mutate()} disabled={gemini.isPending}><Sparkles className="mr-1 h-3.5 w-3.5" />{gemini.isPending ? "Analyzing…" : "Analyze with Gemini"}</Button>
    </section>}
    {teamId && <FinalProjectDeductions teamId={teamId} />}


    {videoId && team && <section className="space-y-5">
      <header className="hidden print:block"><h1 className="text-xl font-semibold">Final Video Review</h1></header>
      <p className="text-sm">{course} · Section {team.section} · {team.name}{team.displayName ? ` — ${team.displayName}` : ""} · <span className="break-all">{canonicalYouTubeUrl(videoId)}</span></p>

      <div className="flex flex-wrap items-end gap-4">
        <div><Label htmlFor="fvr-runtime">Runtime (seconds)</Label>
          <Input id="fvr-runtime" type="number" min={0} className="w-32 print:hidden" value={runtime} onChange={(e) => { touch(); setRuntime(e.target.value); }} /></div>
        <p className="text-sm">Runtime <strong>{formatRuntime(runtimeNum)}</strong> · Deduction <strong>{deduction == null ? "—" : `${deduction}%`}</strong></p>
        <label className="flex items-center gap-2 text-sm"><Checkbox checked={partial} onCheckedChange={(v) => { touch(); setPartial(!!v); }} />Partial analysis</label>
        <label className="flex items-center gap-2 text-sm"><Checkbox checked={verified} onCheckedChange={(v) => { touch(); setVerified(!!v); }} />Verified</label>
      </div>

      <table className="w-full text-sm border-collapse">
        <thead><tr className="border-b border-border text-left"><th className="py-1 pr-2">Rubric item</th><th className="py-1 pr-2 w-40">Status</th><th className="py-1">Detail</th></tr></thead>
        <tbody>{rubric.map((r, i) => <tr key={r.key} className="border-b border-border align-top">
          <td className="py-1 pr-2">{RUBRIC_ROWS.find((x) => x.key === r.key)?.label}</td>
          <td className="py-1 pr-2">
            <select aria-label={`${r.key} status`} className={`${sel} print:hidden`} value={r.status} onChange={(e) => { touch(); setRubric((rs) => rs.map((x, j) => (j === i ? { ...x, status: e.target.value as FindingStatus } : x))); }}>
              {(["met", "needs_review", "not_met"] as FindingStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select><span className="hidden print:inline">{STATUS_LABEL[r.status]}</span></td>
          <td className="py-1"><Input aria-label={`${r.key} detail`} className="print:hidden" value={r.detail} onChange={(e) => { touch(); setRubric((rs) => rs.map((x, j) => (j === i ? { ...x, detail: e.target.value } : x))); }} />
            <span className="hidden print:inline">{r.detail}</span></td>
        </tr>)}</tbody>
      </table>

      <div>
        <h2 className="font-semibold mb-1">Individual presence <span className="text-xs font-normal text-muted-foreground">(≥{STUDENT_MIN_SECONDS}s on screen)</span></h2>
        {(students.length === 0 || students.some((x) => x.screenSeconds == null)) ? (
          <div role="status" className="mb-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 print:border-amber-400">
            On-screen time not measured yet — click Analyze with Gemini or enter it manually.
          </div>) : geminiDraft && !verified && (
          <div role="status" className="mb-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900 print:hidden">
            Gemini estimates — spot-check them, then tick Verified. B-roll is not counted here; judge it while watching.
          </div>)}
        <table className="w-full text-sm border-collapse">
          <thead><tr className="border-b border-border text-left"><th className="py-1 pr-2">Student</th><th className="py-1 pr-2">Seconds on screen</th><th className="py-1 print:hidden" /></tr></thead>
          <tbody>{students.map((s, i) => <tr key={i} className="border-b border-border">
            <td className="py-1 pr-2"><Input aria-label="Student name" className="print:hidden" value={s.name} onChange={(e) => setStudent(i, { name: e.target.value })} /><span className="hidden print:inline">{s.name}</span></td>
            <td className={`py-1 pr-2 ${s.screenSeconds == null ? "" : meetsScreenTime(s) ? "text-success" : "text-destructive"}`}><Input aria-label="Seconds on screen" type="number" className="w-24 print:hidden" value={s.screenSeconds ?? ""} onChange={(e) => setStudent(i, { screenSeconds: num(e.target.value) })} /><span className="hidden print:inline">{s.screenSeconds ?? "—"}</span></td>
            <td className="py-1 print:hidden"><Button size="sm" variant="ghost" onClick={() => { touch(); setStudents((x) => x.filter((_, j) => j !== i)); }}>Remove</Button></td>
          </tr>)}</tbody>
        </table>
        <Button size="sm" variant="outline" className="mt-2 print:hidden" onClick={() => { touch(); setStudents((x) => [...x, { name: "" }]); }}>Add student</Button>
      </div>

      <div><Label htmlFor="fvr-notes">Instructor notes</Label>
        <Textarea id="fvr-notes" className="print:hidden" rows={4} value={notes} onChange={(e) => { touch(); setNotes(e.target.value); }} />
        <p className="hidden print:block text-sm whitespace-pre-line">{notes}</p></div>

      <div className="flex gap-2 print:hidden">
        <Button onClick={() => save.mutate()} disabled={save.isPending}><Save className="mr-2 h-4 w-4" />{save.isPending ? "Saving…" : "Save review"}</Button>
        <Button variant="outline" onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" />Print summary</Button>
      </div>
    </section>}
  </div>;
}

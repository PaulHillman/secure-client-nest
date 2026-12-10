import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { RUBRIC_ROWS, canonicalYouTubeUrl, runtimeDeduction } from "./final-video-review";

type Ctx = { supabase: any; userId: string };
async function assertAdmin(ctx: Ctx) {
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error || !data) throw new Error("Forbidden");
}

const videoId = z.string().regex(/^[A-Za-z0-9_-]{11}$/);
const uuid = z.string().uuid();
const status = z.enum(["met", "needs_review", "not_met"]);
const num = z.number().int().min(0).max(100000).nullable().optional();

export const listFinalVideoTeams = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const [{ data: teams, error }, { data: sched }] = await Promise.all([
      context.supabase.from("teams").select("id, name, display_name, section").eq("is_test", false),
      context.supabase.from("semester_schedule").select("start_date").maybeSingle(),
    ]);
    if (error) throw new Error("Could not load teams");
    const start = sched?.start_date ? new Date(`${sched.start_date}T12:00:00Z`) : null;
    const m = start ? start.getUTCMonth() : null;
    const term = start ? `${m! >= 7 ? "Fall" : m! >= 4 ? "Summer" : "Winter"} ${start.getUTCFullYear()}` : "Current semester";
    return {
      term,
      teams: (teams ?? []).map((t: any) => ({ id: t.id as string, name: t.name as string, displayName: (t.display_name ?? null) as string | null, section: (t.section ?? "") as string })),
    };
  });

export const listFinalVideoReviews = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ teamId: uuid }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: rows, error } = await context.supabase.from("final_video_reviews")
      .select("id, team_id, video_id, source_url, term_label, runtime_seconds, deduction_percent, partial, verified, rubric, students, notes, local_status, updated_at")
      .eq("team_id", data.teamId).order("updated_at", { ascending: false });
    if (error) throw new Error("Could not load reviews");
    return (rows ?? []) as Array<{
      id: string; team_id: string; video_id: string; source_url: string; term_label: string | null;
      runtime_seconds: number | null; deduction_percent: number; partial: boolean; verified: boolean;
      rubric: Array<{ key: string; status: "met" | "needs_review" | "not_met"; detail: string }>;
      students: Array<{ name: string; appearances?: number | null; screenSeconds?: number | null; graphics?: number | null }>;
      notes: string | null; local_status: string | null; updated_at: string;
    }>;
  });

export const saveFinalVideoReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({
    teamId: uuid, videoId, termLabel: z.string().max(60).nullable().optional(),
    runtimeSeconds: num, partial: z.boolean().default(false), verified: z.boolean().default(false),
    rubric: z.array(z.object({ key: z.enum(RUBRIC_ROWS.map((r) => r.key) as [string, ...string[]]), status, detail: z.string().max(2000) })).length(5),
    students: z.array(z.object({ name: z.string().min(1).max(120), appearances: num, screenSeconds: num, graphics: num })).max(20),
    notes: z.string().max(5000).nullable().optional(),
    localStatus: z.string().max(20).nullable().optional(),
  }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { data: team } = await context.supabase.from("teams").select("id").eq("id", data.teamId).maybeSingle();
    if (!team) throw new Error("Team not found");
    const row = {
      team_id: data.teamId, video_id: data.videoId, source_url: canonicalYouTubeUrl(data.videoId),
      term_label: data.termLabel ?? null, runtime_seconds: data.runtimeSeconds ?? null,
      deduction_percent: runtimeDeduction(data.runtimeSeconds) ?? 0,
      partial: data.partial, verified: data.verified, rubric: data.rubric, students: data.students,
      notes: data.notes ?? null, local_status: data.localStatus ?? null, updated_by: context.userId,
    };
    // Upsert on (team_id, video_id) so retries never create duplicates.
    const { data: saved, error } = await context.supabase.from("final_video_reviews")
      .upsert({ ...row, created_by: context.userId }, { onConflict: "team_id,video_id", ignoreDuplicates: false })
      .select("id, updated_at").single();
    if (error) throw new Error("Could not save review");
    return saved as { id: string; updated_at: string };
  });

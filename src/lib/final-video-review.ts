// Client-safe helpers for Admin → Final Video Review.

export const STUDENT_MIN_SECONDS = 90;

export type FindingStatus = "met" | "needs_review" | "not_met";

export const RUBRIC_ROWS = [
  { key: "company_background", label: "Company background" },
  { key: "org_chart", label: "Org chart shown and discussed" },
  { key: "competitors", label: "3 competitors" },
  { key: "concepts", label: "4 concepts" },
  { key: "recommendations", label: "3 recommendations" },
] as const;
export type RubricKey = (typeof RUBRIC_ROWS)[number]["key"];

export interface RubricRow { key: RubricKey; status: FindingStatus; detail: string }
export interface StudentRow { name: string; appearances?: number | null; screenSeconds?: number | null; graphics?: number | null }

const ID_RE = /^[A-Za-z0-9_-]{11}$/;

/** Accepts only YouTube watch or youtu.be share URLs; returns the 11-char video ID. */
export function parseYouTubeVideoId(input: string): string | null {
  let url: URL;
  try { url = new URL(input.trim()); } catch { return null; }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.toLowerCase();
  let id: string | null = null;
  if (host === "youtu.be") {
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length !== 1) return null;
    id = parts[0] ?? null;
  } else if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
    if (url.pathname !== "/watch") return null;
    id = url.searchParams.get("v");
  } else return null;
  return id && ID_RE.test(id) ? id : null;
}

export const canonicalYouTubeUrl = (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`;

/** 15% below 11:00 or above 13:00; 5% at 11:00–11:29 or 12:31–13:00; otherwise 0%. */
export function runtimeDeduction(runtimeSeconds: number | null | undefined): 0 | 5 | 15 | null {
  if (runtimeSeconds == null || !Number.isFinite(runtimeSeconds) || runtimeSeconds < 0) return null;
  const s = Math.floor(runtimeSeconds);
  if (s < 660 || s > 780) return 15;
  if (s <= 689 || s >= 751) return 5;
  return 0;
}

export function formatRuntime(seconds: number | null | undefined) {
  if (seconds == null) return "—";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export const meetsScreenTime = (s: StudentRow) => s.screenSeconds != null && s.screenSeconds >= STUDENT_MIN_SECONDS;

export function defaultRubric(): RubricRow[] {
  return RUBRIC_ROWS.map((r) => ({ key: r.key, status: "needs_review", detail: "" }));
}

/** Merge findings into the five named rows; unknown keys are ignored. */
export function rubricFromFindings(findings: Array<{ key: string; status: FindingStatus; detail: string }> | null | undefined): RubricRow[] {
  const rows = defaultRubric();
  for (const f of findings ?? []) {
    const row = rows.find((r) => r.key === f.key);
    if (row && (f.status === "met" || f.status === "needs_review" || f.status === "not_met")) {
      row.status = f.status; row.detail = String(f.detail ?? "");
    }
  }
  return rows;
}

export interface GeminiSummary {
  runtimeSeconds: number | null;
  findings: RubricRow[];
  students: Array<{ name: string; screenSeconds: number | null }>;
}

const wholeSeconds = (v: unknown, max: number) =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max ? Math.round(v) : null;

/**
 * Cleans a Gemini draft: only the five named rubric rows, unsure answers stay "needs_review",
 * every roster member is listed (unmeasured when Gemini skipped them), and no one's
 * on-screen time can exceed the video's runtime.
 */
export function normalizeGeminiSummary(raw: unknown, roster: string[]): GeminiSummary {
  const r = (raw && typeof raw === "object" ? raw : {}) as { runtimeSeconds?: unknown; findings?: unknown; students?: unknown };
  const runtimeSeconds = wholeSeconds(r.runtimeSeconds, 6 * 3600);
  const findings = rubricFromFindings(Array.isArray(r.findings)
    ? r.findings.filter((f): f is { key: string; status: FindingStatus; detail: string } => !!f && typeof f === "object")
      .map((f) => ({ key: String(f.key), status: f.status, detail: String(f.detail ?? "").slice(0, 2000) }))
    : []);
  const cap = runtimeSeconds ?? 6 * 3600;
  const seen = (Array.isArray(r.students) ? r.students : [])
    .filter((x): x is { name: unknown; screenSeconds?: unknown } => !!x && typeof x === "object")
    .map((x) => ({ name: String(x.name ?? "").trim().slice(0, 120), screenSeconds: wholeSeconds(x.screenSeconds, cap) }))
    .filter((x) => x.name);
  const norm = (n: string) => n.toLowerCase().replace(/[^a-z]/g, "");
  const students = roster.map((name) => ({ name, screenSeconds: seen.find((x) => norm(x.name) === norm(name))?.screenSeconds ?? null }));
  for (const x of seen) if (!roster.some((n) => norm(n) === norm(x.name))) students.push(x);
  return { runtimeSeconds, findings, students };
}

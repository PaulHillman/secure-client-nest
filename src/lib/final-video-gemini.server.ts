// Server-only: asks Gemini to watch a YouTube video and draft the Final Video Review summary.
// Nothing is saved here; the instructor reviews the draft and saves it explicitly.
import { streamChatCompletion } from "@lovable.dev/ai-gateway";
import { RUBRIC_ROWS, canonicalYouTubeUrl, normalizeGeminiSummary, type GeminiSummary } from "./final-video-review";

export const FINAL_VIDEO_GEMINI_MODEL = "google/gemini-4-hydrogen" as const;

const SCHEMA = {
  type: "object",
  properties: {
    runtimeSeconds: { type: "integer" },
    findings: { type: "array", items: { type: "object", properties: {
      key: { type: "string", enum: RUBRIC_ROWS.map((r) => r.key) },
      status: { type: "string", enum: ["met", "needs_review", "not_met"] },
      detail: { type: "string" },
    }, required: ["key", "status", "detail"] } },
    students: { type: "array", items: { type: "object", properties: {
      name: { type: "string" }, screenSeconds: { type: "integer" },
    }, required: ["name", "screenSeconds"] } },
  },
  required: ["runtimeSeconds", "findings", "students"],
};

function prompt(roster: string[]) {
  return [
    "You are helping a university instructor review a student team's final project video for a management course.",
    "Watch the whole video, picture and sound, then report only what you can observe. The instructor makes every grading decision.",
    "",
    "1. runtimeSeconds: the total length of the video in whole seconds.",
    "2. findings: exactly one entry for each key below. Use status \"met\" only when the video clearly shows it, \"not_met\" when it is clearly absent, and \"needs_review\" when you are unsure. In detail, give the evidence in under 300 characters with m:ss timestamps, naming each item counted.",
    "   - company_background: the client company's background is presented.",
    "   - org_chart: an organizational chart is shown on screen AND discussed aloud.",
    "   - competitors: at least 3 competitors are named and discussed.",
    "   - concepts: at least 4 management concepts or theories from the course are applied.",
    "   - recommendations: at least 3 recommendations are given to the client.",
    "3. students: for every team member, screenSeconds is the total whole seconds that person is visibly on camera (their face or body in the picture, including picture-in-picture beside slides). Do not count time when only their voice is heard over slides or footage. Add up all of their separate appearances.",
    roster.length
      ? `Team roster (use these exact names; report 0 seconds for anyone who never appears): ${roster.join("; ")}.`
      : "Use the names the students say or show on screen.",
  ].join("\n");
}

export async function analyzeVideoWithGemini(videoId: string, roster: string[]): Promise<GeminiSummary> {
  const stream = await streamChatCompletion({
    model: FINAL_VIDEO_GEMINI_MODEL,
    messages: [{ role: "user", content: [
      { type: "video_url", video_url: { url: canonicalYouTubeUrl(videoId) } },
      { type: "text", text: prompt(roster) },
    ] }],
    response_format: { type: "json_schema", json_schema: { name: "final_video_review", schema: SCHEMA } },
  });
  let text = "";
  for await (const ev of stream) text += ev.choices?.[0]?.delta?.content ?? "";
  let raw: unknown;
  try { raw = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, "")); } catch { throw new Error("Gemini returned an unreadable answer"); }
  return normalizeGeminiSummary(raw, roster);
}

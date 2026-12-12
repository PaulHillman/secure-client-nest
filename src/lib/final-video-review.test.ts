import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { parseYouTubeVideoId, canonicalYouTubeUrl, normalizeGeminiSummary, runtimeDeduction, rubricFromFindings, meetsScreenTime, videoReviewWarnings } from "./final-video-review";

describe("parseYouTubeVideoId", () => {
  test("accepts watch and share URLs", () => {
    assert.equal(parseYouTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5"), "dQw4w9WgXcQ");
    assert.equal(parseYouTubeVideoId("https://youtu.be/dQw4w9WgXcQ?si=x"), "dQw4w9WgXcQ");
    assert.equal(parseYouTubeVideoId("https://m.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  });
  test("rejects other URLs", () => {
    assert.equal(parseYouTubeVideoId("https://www.youtube.com/shorts/dQw4w9WgXcQ"), null);
    assert.equal(parseYouTubeVideoId("https://www.youtube.com/embed/dQw4w9WgXcQ"), null);
    assert.equal(parseYouTubeVideoId("https://evil.com/watch?v=dQw4w9WgXcQ"), null);
    assert.equal(parseYouTubeVideoId("https://www.youtube.com/watch?v=short"), null);
  });
  test("canonicalizes", () => assert.equal(canonicalYouTubeUrl("dQw4w9WgXcQ"), "https://www.youtube.com/watch?v=dQw4w9WgXcQ"));
});

describe("runtimeDeduction", () => {
  test("15% below 11:00 and above 13:00", () => { assert.equal(runtimeDeduction(659), 15); assert.equal(runtimeDeduction(781), 15); });
  test("5% at 11:00–11:29 and 12:31–13:00", () => {
    assert.equal(runtimeDeduction(660), 5); assert.equal(runtimeDeduction(689), 5);
    assert.equal(runtimeDeduction(751), 5); assert.equal(runtimeDeduction(780), 5);
  });
  test("0% at 11:30–12:30", () => { assert.equal(runtimeDeduction(690), 0); assert.equal(runtimeDeduction(750), 0); });
  test("unknown runtime", () => assert.equal(runtimeDeduction(null), null));
});

describe("rubric and student thresholds", () => {
  test("unmatched rows stay needs_review", () => {
    const rows = rubricFromFindings([{ key: "competitors", status: "met", detail: "3 named" }, { key: "bogus", status: "met", detail: "" }]);
    assert.equal(rows.length, 5);
    assert.equal(rows.find((r) => r.key === "competitors")?.status, "met");
    assert.equal(rows.find((r) => r.key === "org_chart")?.status, "needs_review");
  });
  test("90 seconds on screen", () => {
    assert.equal(meetsScreenTime({ name: "a", screenSeconds: 90 }), true);
    assert.equal(meetsScreenTime({ name: "a", screenSeconds: 89 }), false);
  });
});

describe("Gemini draft", () => {
  const roster = ["Student One", "Student Two"];
  test("lists every roster member and leaves skipped ones unmeasured", () => {
    const g = normalizeGeminiSummary({ runtimeSeconds: 700, findings: [], students: [{ name: "student one", screenSeconds: 95 }] }, roster);
    assert.deepEqual(g.students, [{ name: "Student One", screenSeconds: 95 }, { name: "Student Two", screenSeconds: null }]);
  });
  test("unsure or missing rubric answers stay needs_review", () => {
    const g = normalizeGeminiSummary({ runtimeSeconds: 700, findings: [{ key: "competitors", status: "maybe", detail: "x" }], students: [] }, roster);
    assert.equal(g.findings.length, 5);
    assert.ok(g.findings.every((f) => f.status === "needs_review"));
  });
  test("on-screen time longer than the video is not accepted", () => {
    const g = normalizeGeminiSummary({ runtimeSeconds: 700, findings: [], students: [{ name: "Student One", screenSeconds: 900 }] }, roster);
    assert.equal(g.students[0]?.screenSeconds, null);
  });
  test("unreadable answer yields an empty draft, never invented numbers", () => {
    const g = normalizeGeminiSummary("nonsense", roster);
    assert.equal(g.runtimeSeconds, null);
    assert.ok(g.students.every((x) => x.screenSeconds === null));
  });
});

describe("selective review warnings", () => {
  const met = rubricFromFindings([]).map((r) => ({ ...r, status: "met" as const }));
  test("ordinary estimates are not warnings", () => {
    assert.deepEqual(videoReviewWarnings(720, [{ name: "Student", screenSeconds: 134 }], met, false), []);
  });
  test("missing, below-minimum and borderline screen times are flagged, not comfortable estimates", () => {
    const students = [null, 87, 90, 100, 101].map((screenSeconds, i) => ({ name: String(i), screenSeconds }));
    assert.deepEqual(videoReviewWarnings(720, students, met, false).map((w) => w.target), ["fvr-student-0", "fvr-student-1", "fvr-student-2", "fvr-student-3"]);
    assert.equal(meetsScreenTime(students[2]!), true);
  });
  test("missing runtime, potential deductions and nearby boundaries are flagged", () => {
    for (const seconds of [null, 659, 671, 700, 741, 751, 919]) {
      assert.ok(videoReviewWarnings(seconds, [{ name: "Student", screenSeconds: 134 }], met, false).some((w) => w.target === "fvr-runtime"));
    }
    assert.equal(videoReviewWarnings(701, [{ name: "Student", screenSeconds: 134 }], met, false).length, 0);
    assert.equal(runtimeDeduction(700), 0);
  });
  test("only unresolved or negative rubric findings are flagged", () => {
    const rows = met.map((r, i) => ({ ...r, status: i === 0 ? "not_met" as const : i === 1 ? "needs_review" as const : r.status }));
    assert.equal(videoReviewWarnings(720, [{ name: "Student", screenSeconds: 134 }], rows, false).length, 2);
  });
  test("verified reviews have no estimate warnings", () => {
    assert.deepEqual(videoReviewWarnings(919, [{ name: "Student", screenSeconds: 87 }], rubricFromFindings([]), true), []);
  });
  test("missing roster and impossible screen time require checking", () => {
    assert.ok(videoReviewWarnings(720, [], met, false).some((w) => w.target === "fvr-presence"));
    assert.ok(videoReviewWarnings(720, [{ name: "Student", screenSeconds: 900 }], met, false).some((w) => w.target === "fvr-student-0"));
  });
});

import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { parseYouTubeVideoId, canonicalYouTubeUrl, runtimeDeduction, rubricFromFindings, meetsScreenTime, meetsBroll } from "./final-video-review";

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
  test("90 seconds and 4 B-roll", () => {
    assert.equal(meetsScreenTime({ name: "a", screenSeconds: 90 }), true);
    assert.equal(meetsScreenTime({ name: "a", screenSeconds: 89 }), false);
    assert.equal(meetsBroll({ name: "a", graphics: 4 }), true);
    assert.equal(meetsBroll({ name: "a", graphics: 3 }), false);
  });
});

import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { byteaHexToBase64, flagKind, formatPoints, safeFileName } from "./final-project-deductions";

describe("final project deductions", () => {
  it("marks a proposed deduction notice distinctly", () => {
    assert.equal(flagKind({ category: "deduction_notice", reviewStatus: "proposed" }), "proposed_notice");
  });
  it("treats later zero/acceptance conflicts as conflict even for notices", () => {
    assert.equal(flagKind({ category: "deduction_notice", reviewStatus: "conflict_resolved" }), "conflict");
  });
  it("separates follow-ups and clarifications from notices", () => {
    assert.equal(flagKind({ category: "revision_followup", reviewStatus: "proposed" }), "followup");
    assert.equal(flagKind({ category: "clarification", reviewStatus: "proposed" }), "clarification");
  });
  it("shows null points as none documented, ranges as positive deductions", () => {
    assert.equal(formatPoints(null, null), "None documented");
    assert.equal(formatPoints(5, 10), "−5 to −10 pts");
    assert.equal(formatPoints(3, 3), "−3 pts");
  });
  it("strips paths and unsafe characters from filenames", () => {
    assert.equal(safeFileName("../../etc/pa:ss?wd.pdf"), "passwd.pdf");
    assert.equal(safeFileName(""), "source-document");
  });
  it("decodes bytea hex", () => {
    assert.deepEqual(byteaHexToBase64("\\x6869"), { base64: "aGk=", size: 2 });
    assert.throws(() => byteaHexToBase64("\\xzz"));
  });
});

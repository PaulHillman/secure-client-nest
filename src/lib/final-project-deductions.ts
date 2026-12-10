export type DeductionCategory = "deduction_notice" | "revision_followup" | "clarification";
export type DeductionReviewStatus = "proposed" | "verify_before_deducting" | "clarification" | "conflict_resolved";
export type DeductionFlag = {
  id: string; sourceId: string | null; sourceFileName: string | null; termLabel: string | null;
  userId: string | null; studentName: string; category: DeductionCategory | null; reviewStatus: DeductionReviewStatus | null;
  pointsMin: number | null; pointsMax: number | null; note: string | null; createdAt: string;
};
export const MAX_SOURCE_BYTES = 10 * 1024 * 1024;
export const CATEGORY_LABEL: Record<DeductionCategory, string> = {
  clarification: "Clarification", deduction_notice: "Deduction notice", revision_followup: "Revision follow-up",
};
export const STATUS_LABEL: Record<DeductionReviewStatus, string> = {
  clarification: "Clarification", conflict_resolved: "Conflict: later zero/acceptance",
  proposed: "Proposed", verify_before_deducting: "Verify before deducting",
};

/** Visual kind: proposed notices are distinct from follow-ups, clarifications and conflicts. */
export function flagKind(f: Pick<DeductionFlag, "category" | "reviewStatus">): "proposed_notice" | "conflict" | "clarification" | "followup" | "verify" | "other" {
  if (f.reviewStatus === "conflict_resolved") return "conflict";
  if (f.category === "clarification" || f.reviewStatus === "clarification") return "clarification";
  if (f.category === "revision_followup") return "followup";
  if (f.category === "deduction_notice" && f.reviewStatus === "proposed") return "proposed_notice";
  if (f.reviewStatus === "verify_before_deducting") return "verify";
  return "other";
}

/** Positive point deductions; null means none documented. */
export function formatPoints(min: number | null, max: number | null): string {
  if (min == null && max == null) return "None documented";
  if (min != null && max != null) return min === max ? `−${min} pts` : `−${min} to −${max} pts`;
  return `−${(min ?? max)!} pts`;
}

/** Safe download filename: strip paths, control and reserved characters. */
export function safeFileName(name: string | null | undefined): string {
  const base = (name ?? "").split(/[\\/]/).pop() ?? "";
  const cleaned = base.replace(/[\u0000-\u001f\u007f<>:"|?*]/g, "").replace(/\s+/g, " ").trim().replace(/^\.+/, "").slice(0, 120);
  return cleaned || "source-document";
}

/** PostgREST returns bytea as "\\x<hex>". */
export function byteaHexToBase64(hex: string): { base64: string; size: number } {
  const h = hex.startsWith("\\x") ? hex.slice(2) : hex;
  if (h.length % 2 !== 0 || /[^0-9a-f]/i.test(h)) throw new Error("Invalid document data");
  const buf = Buffer.from(h, "hex");
  return { base64: buf.toString("base64"), size: buf.length };
}

# Health Review meeting exceptions
- Requirement openings are readable only by instructors or members of teams in that section; milestone completion records are readable only by that team's members or instructors, enforced by database read policies without changing write permissions.
- Load instructor-approved meeting exemptions by team ID and semester start; offset agenda/minutes expectations only, without creating meetings or changing shared history, so an excused shortfall cannot earn progress or carry escalation.
- Template coverage uses linked current versions, matching vault object fingerprints and folders, excludes test teams, and retains weekly read-only audit snapshots; presence alone cannot prove synchronization.
# Final Video Review
- Selective warning priorities are derived by the client-safe videoReviewWarnings helper and shared by the checklist, fields and print view; they never change saved scores or grading thresholds, and verified reviews suppress estimate warnings.
- Reviews are keyed by team ID + YouTube ID (upsert), admin-only via RLS and server has_role checks; no transcripts or recordings are stored, only summaries; the local Chrome-extension processor was removed in favor of Gemini.
- Final project deduction flags are admin-only grading references (RLS SELECT/INSERT + server has_role); listings never select document_bytes, source download is per exact ID, size-bounded, safe filename.
- Final Video Review Gemini analysis is an admin-only server function returning an unsaved draft (runtime, rubric evidence, on-screen seconds) from the YouTube link; only the explicit Save review persists it, and transcripts are never stored.

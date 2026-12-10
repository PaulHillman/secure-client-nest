CREATE TABLE public.final_project_deduction_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key text UNIQUE,
  term_label text,
  file_name text,
  content_type text,
  document_bytes bytea CHECK (document_bytes IS NULL OR octet_length(document_bytes) <= 10485760),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.final_project_deduction_flags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid REFERENCES public.final_project_deduction_sources(id),
  term_label text,
  team_id uuid REFERENCES public.teams(id),
  user_id uuid REFERENCES public.profiles(id),
  notification_category text CHECK (notification_category IN ('deduction_notice','revision_followup','clarification')),
  review_status text CHECK (review_status IN ('proposed','verify_before_deducting','clarification','conflict_resolved')),
  points_min integer CHECK (points_min IS NULL OR points_min >= 0),
  points_max integer CHECK (points_max IS NULL OR points_max >= 0),
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (source_id, user_id),
  CHECK (points_min IS NULL OR points_max IS NULL OR points_min <= points_max)
);
CREATE INDEX final_project_deduction_flags_team_idx ON public.final_project_deduction_flags (team_id);
CREATE INDEX final_project_deduction_flags_user_idx ON public.final_project_deduction_flags (user_id);
GRANT SELECT, INSERT ON public.final_project_deduction_sources TO authenticated;
GRANT SELECT, INSERT ON public.final_project_deduction_flags TO authenticated;
GRANT ALL ON public.final_project_deduction_sources TO service_role;
GRANT ALL ON public.final_project_deduction_flags TO service_role;
ALTER TABLE public.final_project_deduction_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.final_project_deduction_flags ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read deduction sources" ON public.final_project_deduction_sources FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add deduction sources" ON public.final_project_deduction_sources FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins read deduction flags" ON public.final_project_deduction_flags FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add deduction flags" ON public.final_project_deduction_flags FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
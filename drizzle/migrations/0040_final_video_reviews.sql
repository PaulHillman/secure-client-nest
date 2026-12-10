CREATE TABLE public.final_video_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
  video_id text NOT NULL CHECK (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  source_url text NOT NULL,
  term_label text,
  runtime_seconds integer CHECK (runtime_seconds IS NULL OR runtime_seconds >= 0),
  deduction_percent integer NOT NULL DEFAULT 0 CHECK (deduction_percent IN (0,5,15)),
  partial boolean NOT NULL DEFAULT false,
  verified boolean NOT NULL DEFAULT false,
  rubric jsonb NOT NULL DEFAULT '[]'::jsonb,
  students jsonb NOT NULL DEFAULT '[]'::jsonb,
  notes text,
  local_status text,
  created_by uuid,
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (team_id, video_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.final_video_reviews TO authenticated;
GRANT ALL ON public.final_video_reviews TO service_role;
ALTER TABLE public.final_video_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage final video reviews" ON public.final_video_reviews FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE TRIGGER final_video_reviews_updated_at BEFORE UPDATE ON public.final_video_reviews
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
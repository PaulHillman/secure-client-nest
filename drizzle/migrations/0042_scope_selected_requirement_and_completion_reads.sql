ALTER POLICY "openings readable by signed-in users" ON public.requirement_openings TO authenticated USING (
  (select public.has_role((select auth.uid()), 'admin'::public.app_role))
  OR section IN (
    SELECT t.section FROM public.teams t
    JOIN public.team_members tm ON tm.team_id = t.id
    WHERE tm.user_id = (select auth.uid())
  )
);
ALTER POLICY "Signed-in users can view completions" ON public.pm_duty_completions TO authenticated USING (
  (select public.has_role((select auth.uid()), 'admin'::public.app_role))
  OR team_id IN (SELECT tm.team_id FROM public.team_members tm WHERE tm.user_id = (select auth.uid()))
);
CREATE INDEX IF NOT EXISTS requirement_openings_section_read_idx ON public.requirement_openings(section);
CREATE INDEX IF NOT EXISTS pm_duty_completions_team_read_idx ON public.pm_duty_completions(team_id);
CREATE INDEX IF NOT EXISTS team_members_user_team_read_idx ON public.team_members(user_id, team_id);

-- Retained regression tests: expected values are computed before switching to the caller's role.
CREATE TEMP TABLE selected_read_policy_cases ON COMMIT DROP AS
SELECT principals.user_id,
 (SELECT count(*) FROM public.requirement_openings o WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id=principals.user_id AND r.role='admin') OR EXISTS (SELECT 1 FROM public.team_members tm JOIN public.teams t ON t.id=tm.team_id WHERE tm.user_id=principals.user_id AND t.section=o.section)) AS openings_expected,
 (SELECT count(*) FROM public.pm_duty_completions c WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id=principals.user_id AND r.role='admin') OR EXISTS (SELECT 1 FROM public.team_members tm WHERE tm.user_id=principals.user_id AND tm.team_id=c.team_id)) AS completions_expected
FROM (SELECT user_id FROM public.team_members UNION SELECT user_id FROM public.user_roles WHERE role='admin' UNION SELECT gen_random_uuid()) principals;
GRANT SELECT ON selected_read_policy_cases TO authenticated;
SET LOCAL ROLE authenticated;
DO $test$
DECLARE sample record; actual_openings bigint; actual_completions bigint; tested integer := 0;
BEGIN
 FOR sample IN SELECT * FROM selected_read_policy_cases LOOP
  PERFORM set_config('request.jwt.claim.sub', sample.user_id::text, true);
  PERFORM set_config('request.jwt.claims', json_build_object('sub',sample.user_id,'role','authenticated')::text, true);
  SELECT count(*) INTO actual_openings FROM public.requirement_openings;
  SELECT count(*) INTO actual_completions FROM public.pm_duty_completions;
  IF actual_openings <> sample.openings_expected OR actual_completions <> sample.completions_expected THEN
   RAISE EXCEPTION 'Selected read-policy regression: caller received incorrect section or team scope';
  END IF;
  tested := tested + 1;
 END LOOP;
 IF tested < 2 THEN RAISE EXCEPTION 'Read-policy tests require current memberships and an unrelated account'; END IF;
 RAISE NOTICE 'Selected read-policy tests passed for % current and unrelated callers', tested;
END
$test$;
RESET ROLE;
SELECT set_config('request.jwt.claim.sub', '', true), set_config('request.jwt.claims', '{"role":"anon"}', true);
SET LOCAL ROLE anon;
DO $test$
DECLARE visible_rows bigint;
BEGIN
 BEGIN
  SELECT count(*) INTO visible_rows FROM public.requirement_openings;
  IF visible_rows <> 0 THEN RAISE EXCEPTION 'Anonymous users can read requirement openings'; END IF;
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
 BEGIN
  SELECT count(*) INTO visible_rows FROM public.pm_duty_completions;
  IF visible_rows <> 0 THEN RAISE EXCEPTION 'Anonymous users can read completion records'; END IF;
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
END
$test$;
RESET ROLE;
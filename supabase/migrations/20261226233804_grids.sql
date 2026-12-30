-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('tests-1-2', 'tests', 2, 28140, 24950),
  ('tests-1-3', 'tests', 2, 28230, 23750),
  ('tests-1-4', 'tests', 2, 27930, 24500),
  ('tests-1-5', 'tests', 2, 30060, 25250),
  ('tests-1', 'tests', 2, 28620, 24200)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

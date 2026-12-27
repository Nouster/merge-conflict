-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('tests-1-2', 'tests', 3, 15370, 24950),
  ('tests-1-3', 'tests', 3, 15415, 23750),
  ('tests-1-4', 'tests', 3, 15265, 24500),
  ('tests-1-5', 'tests', 3, 16330, 25250),
  ('tests-1', 'tests', 3, 15610, 24200)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

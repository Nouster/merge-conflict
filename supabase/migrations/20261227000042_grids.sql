-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('tests-3-2', 'tests', 2, 36180, 27350),
  ('tests-3-3', 'tests', 2, 36720, 27200),
  ('tests-3-4', 'tests', 2, 36600, 26900),
  ('tests-3-5', 'tests', 2, 36060, 26450),
  ('tests-3', 'tests', 2, 36180, 27050)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('tests-2-2', 'tests', 3, 18850, 25400),
  ('tests-2-3', 'tests', 3, 19030, 27200),
  ('tests-2-4', 'tests', 3, 19045, 26750),
  ('tests-2-5', 'tests', 3, 18880, 26300),
  ('tests-2', 'tests', 3, 18805, 25550)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

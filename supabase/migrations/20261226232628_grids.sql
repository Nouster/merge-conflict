-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('patterns-1-2', 'patterns', 3, 15640, 25400),
  ('patterns-1-3', 'patterns', 3, 15445, 26300),
  ('patterns-1-4', 'patterns', 3, 16165, 25550),
  ('patterns-1-5', 'patterns', 3, 15910, 25550),
  ('patterns-1', 'patterns', 3, 15250, 26000)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

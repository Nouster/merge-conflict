-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('patterns-2-2', 'patterns', 2, 31920, 23300),
  ('patterns-2-3', 'patterns', 2, 33480, 26600),
  ('patterns-2-4', 'patterns', 2, 31380, 24500),
  ('patterns-2-5', 'patterns', 2, 34200, 27050),
  ('patterns-2', 'patterns', 2, 33480, 25400)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

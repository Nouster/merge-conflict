-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('git-2-2', 'git', 2, 31980, 26300),
  ('git-2-3', 'git', 2, 31500, 24800),
  ('git-2-4', 'git', 2, 32760, 26600),
  ('git-2-5', 'git', 2, 31320, 25550),
  ('git-2', 'git', 2, 31560, 25100)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('git-2-2', 'git', 2, 31980, 26300),
  ('git-2-3', 'git', 2, 31500, 24800),
  ('git-2-4', 'git', 2, 32760, 26600),
  ('git-2-5', 'git', 2, 31320, 25550),
  ('git-2', 'git', 2, 31560, 25100),
  ('git-3-2', 'git', 2, 35340, 27350),
  ('git-3-3', 'git', 2, 34320, 25100),
  ('git-3-4', 'git', 2, 34800, 26600),
  ('git-3-5', 'git', 2, 35220, 26750),
  ('git-3', 'git', 2, 33810, 26750)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

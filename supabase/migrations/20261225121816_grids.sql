-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('git-3-2', 'git', 2, 18970, 17450),
  ('git-3-4', 'git', 2, 19570, 19850),
  ('git-3-5', 'git', 2, 19360, 19400)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

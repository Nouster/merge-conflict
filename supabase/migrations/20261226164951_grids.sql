-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('git-1-2', 'git', 2, 28470, 24050),
  ('git-1-3', 'git', 2, 28620, 25700),
  ('git-1-4', 'git', 2, 28770, 26150),
  ('git-1-5', 'git', 2, 28410, 26000),
  ('git-1', 'git', 2, 28320, 26450)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

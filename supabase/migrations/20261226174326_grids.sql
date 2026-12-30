-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('git-1-2', 'git', 2, 29010, 25100),
  ('git-1-3', 'git', 2, 29310, 25700),
  ('git-1-4', 'git', 2, 28920, 24650),
  ('git-1-5', 'git', 2, 28950, 23900),
  ('git-1', 'git', 2, 30390, 24050)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

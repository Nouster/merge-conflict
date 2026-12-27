-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('devops-3-2', 'devops', 2, 36630, 25400),
  ('devops-3-3', 'devops', 2, 36630, 25700),
  ('devops-3-4', 'devops', 2, 37380, 26300),
  ('devops-3-5', 'devops', 2, 37200, 26750),
  ('devops-3', 'devops', 2, 36780, 26450)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

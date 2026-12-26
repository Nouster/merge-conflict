-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('devops-2-2', 'devops', 2, 33210, 25550),
  ('devops-2-3', 'devops', 2, 31860, 24650),
  ('devops-2-4', 'devops', 2, 33360, 26300),
  ('devops-2-5', 'devops', 2, 33150, 26300),
  ('devops-2', 'devops', 2, 33210, 24650)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

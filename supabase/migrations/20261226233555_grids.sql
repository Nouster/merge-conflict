-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('devops-1-2', 'devops', 2, 27480, 24950),
  ('devops-1-3', 'devops', 2, 28110, 25400),
  ('devops-1-4', 'devops', 2, 27510, 24650),
  ('devops-1-5', 'devops', 2, 27990, 22250),
  ('devops-1', 'devops', 2, 28590, 25250)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

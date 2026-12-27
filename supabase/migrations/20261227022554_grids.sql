-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('poo-1-2', 'poo', 2, 29040, 26600),
  ('poo-1-3', 'poo', 2, 27900, 26000),
  ('poo-1-4', 'poo', 2, 27870, 24200),
  ('poo-1-5', 'poo', 2, 28680, 24800),
  ('poo-1', 'poo', 2, 28500, 24500)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

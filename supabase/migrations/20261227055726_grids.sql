-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('poo-2-2', 'poo', 3, 19015, 25850),
  ('poo-2-3', 'poo', 3, 18235, 25700),
  ('poo-2-4', 'poo', 3, 18535, 26150),
  ('poo-2-5', 'poo', 3, 18295, 25700),
  ('poo-2', 'poo', 3, 19195, 26150),
  ('poo-3-2', 'poo', 3, 20935, 26450),
  ('poo-3-3', 'poo', 3, 21160, 27050),
  ('poo-3-4', 'poo', 3, 21070, 26600),
  ('poo-3-5', 'poo', 3, 21265, 26300),
  ('poo-3', 'poo', 3, 21925, 26750)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

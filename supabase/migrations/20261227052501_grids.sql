-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('poo-3-2', 'poo', 2, 35430, 26450),
  ('poo-3-3', 'poo', 2, 35880, 27050),
  ('poo-3-4', 'poo', 2, 35700, 26600),
  ('poo-3-5', 'poo', 2, 36090, 26300),
  ('poo-3', 'poo', 2, 37410, 26750)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('poo-2-2', 'poo', 2, 33510, 25850),
  ('poo-2-3', 'poo', 2, 31950, 25700),
  ('poo-2-4', 'poo', 2, 32550, 26150),
  ('poo-2-5', 'poo', 2, 32070, 25700),
  ('poo-2', 'poo', 2, 33870, 26150)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

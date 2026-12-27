-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('sql-3-2', 'sql', 2, 34770, 26450),
  ('sql-3-3', 'sql', 2, 35580, 26300),
  ('sql-3-4', 'sql', 2, 35940, 26600),
  ('sql-3-5', 'sql', 2, 37200, 26750),
  ('sql-3', 'sql', 2, 34860, 26900)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

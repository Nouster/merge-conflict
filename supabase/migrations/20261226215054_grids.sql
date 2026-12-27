-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('sql-1-2', 'sql', 2, 27780, 24800),
  ('sql-1-3', 'sql', 2, 28740, 26000),
  ('sql-1-4', 'sql', 2, 27780, 26600),
  ('sql-1-5', 'sql', 2, 28650, 24950),
  ('sql-1', 'sql', 2, 29430, 25550)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

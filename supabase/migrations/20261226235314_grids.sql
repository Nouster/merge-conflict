-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('sql-2-2', 'sql', 2, 33570, 26150),
  ('sql-2-3', 'sql', 2, 34620, 27200),
  ('sql-2-4', 'sql', 2, 32760, 26600),
  ('sql-2-5', 'sql', 2, 34110, 25100),
  ('sql-2', 'sql', 2, 32640, 26300)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('sql-2-2', 'sql', 3, 19045, 26150),
  ('sql-2-3', 'sql', 3, 19570, 27200),
  ('sql-2-4', 'sql', 3, 18640, 26600),
  ('sql-2-5', 'sql', 3, 19315, 25100),
  ('sql-2', 'sql', 3, 18580, 26300)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

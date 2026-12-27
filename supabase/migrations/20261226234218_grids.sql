-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('web-2-2', 'web', 2, 31620, 25400),
  ('web-2-3', 'web', 2, 31590, 25550),
  ('web-2-4', 'web', 2, 31320, 26150),
  ('web-2-5', 'web', 2, 32400, 26450),
  ('web-2', 'web', 2, 31530, 25850)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

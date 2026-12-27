-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('web-3-2', 'web', 2, 34500, 25100),
  ('web-3-3', 'web', 2, 33690, 24800),
  ('web-3-4', 'web', 2, 34140, 25850),
  ('web-3-5', 'web', 2, 33930, 25400),
  ('web-3', 'web', 2, 34590, 25550)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

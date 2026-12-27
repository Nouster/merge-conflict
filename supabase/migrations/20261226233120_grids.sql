-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('web-1-2', 'web', 2, 29340, 26150),
  ('web-1-3', 'web', 2, 28830, 25850),
  ('web-1-4', 'web', 2, 29550, 24950),
  ('web-1-5', 'web', 2, 27960, 24650),
  ('web-1', 'web', 2, 29250, 25100)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

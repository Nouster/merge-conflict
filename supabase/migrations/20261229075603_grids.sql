-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('data-3-2', 'data', 3, 21370, 24800),
  ('data-3-3', 'data', 3, 21445, 26450),
  ('data-3-4', 'data', 3, 21745, 26900),
  ('data-3-5', 'data', 3, 21130, 26150),
  ('data-3', 'data', 3, 21775, 26000)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

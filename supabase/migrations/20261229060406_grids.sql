-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('data-1-2', 'data', 3, 16105, 24950),
  ('data-1-3', 'data', 3, 15940, 25850),
  ('data-1-4', 'data', 3, 15940, 25250),
  ('data-1-5', 'data', 3, 16360, 25250),
  ('data-1', 'data', 3, 16090, 25100)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

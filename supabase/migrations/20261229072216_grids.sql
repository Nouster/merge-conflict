-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('data-2-2', 'data', 3, 18775, 25100),
  ('data-2-3', 'data', 3, 18235, 24800),
  ('data-2-4', 'data', 3, 19195, 25700),
  ('data-2-5', 'data', 3, 18895, 26600),
  ('data-2', 'data', 3, 18430, 26450)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('spring-1-2', 'spring', 3, 15610, 25400),
  ('spring-1-3', 'spring', 3, 16390, 25550),
  ('spring-1-4', 'spring', 3, 15400, 24950),
  ('spring-1-5', 'spring', 3, 16210, 24650),
  ('spring-1', 'spring', 3, 15925, 25400),
  ('spring-2-2', 'spring', 3, 17995, 25850),
  ('spring-2-3', 'spring', 3, 18100, 25700),
  ('spring-2-4', 'spring', 3, 17665, 24500),
  ('spring-2-5', 'spring', 3, 18280, 26150),
  ('spring-2', 'spring', 3, 18250, 26900),
  ('spring-3-2', 'spring', 3, 20815, 26000),
  ('spring-3-3', 'spring', 3, 20800, 26450),
  ('spring-3-4', 'spring', 3, 20620, 26600),
  ('spring-3-5', 'spring', 3, 20950, 27650),
  ('spring-3', 'spring', 3, 20635, 26750)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

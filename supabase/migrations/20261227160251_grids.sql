-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('securite-1-2', 'securite', 3, 15460, 25850),
  ('securite-1-3', 'securite', 3, 15400, 25550),
  ('securite-1-4', 'securite', 3, 15265, 26150),
  ('securite-1-5', 'securite', 3, 15265, 26450),
  ('securite-1', 'securite', 3, 15595, 25250),
  ('securite-2-2', 'securite', 3, 17500, 24500),
  ('securite-2-3', 'securite', 3, 18100, 26000),
  ('securite-2-4', 'securite', 3, 18025, 25850),
  ('securite-2-5', 'securite', 3, 17665, 26750),
  ('securite-2', 'securite', 3, 18715, 26750),
  ('securite-3-2', 'securite', 3, 20590, 26300),
  ('securite-3-3', 'securite', 3, 20320, 26150),
  ('securite-3-4', 'securite', 3, 20215, 25100),
  ('securite-3-5', 'securite', 3, 20575, 27050),
  ('securite-3', 'securite', 3, 20605, 26450)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

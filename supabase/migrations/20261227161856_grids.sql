-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('iac-1-2', 'iac', 3, 15250, 24050),
  ('iac-1-3', 'iac', 3, 15805, 24350),
  ('iac-1-4', 'iac', 3, 14925, 23000),
  ('iac-1-5', 'iac', 3, 15895, 24350),
  ('iac-1', 'iac', 3, 15730, 24350),
  ('iac-2-2', 'iac', 3, 18100, 26300),
  ('iac-2-3', 'iac', 3, 18715, 25400),
  ('iac-2-4', 'iac', 3, 18715, 24800),
  ('iac-2-5', 'iac', 3, 17530, 24200),
  ('iac-2', 'iac', 3, 18535, 27500),
  ('iac-3-2', 'iac', 3, 21520, 26300),
  ('iac-3-3', 'iac', 3, 21235, 26000),
  ('iac-3-4', 'iac', 3, 21115, 26450),
  ('iac-3-5', 'iac', 3, 20770, 25550),
  ('iac-3', 'iac', 3, 22120, 26750)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

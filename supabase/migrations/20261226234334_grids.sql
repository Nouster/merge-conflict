-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
  ('patterns-3-2', 'patterns', 2, 35940, 26450),
  ('patterns-3-3', 'patterns', 2, 35520, 25100),
  ('patterns-3-4', 'patterns', 2, 35850, 26750),
  ('patterns-3-5', 'patterns', 2, 34590, 25550),
  ('patterns-3', 'patterns', 2, 35670, 26150)
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;

-- #347 Tests SQL : submit_run (numérotation, bornes, débit, idempotence), classement et historique.
\set ON_ERROR_STOP 1
insert into auth.users values ('33333333-3333-3333-3333-333333333333'), ('44444444-4444-4444-4444-444444444444'), ('55555555-5555-5555-5555-555555555555');
insert into public.grids values ('lb-1', 'git', 1, 1000, 20000), ('lb-2', 'git', 1, 1000, 20000)
  on conflict (id) do update set version = excluded.version, max_score = excluded.max_score, min_duration_ms = excluded.min_duration_ms;

create or replace function pg_temp.as_player(uid text, pseudo text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', uid, true);
  set local role authenticated;
  perform public.set_pseudo(pseudo);
  reset role;
end $$;

-- Un envoi refusé doit lever MC001 (et rien n'est écrit).
create or replace function pg_temp.refused(q text, why text) returns void language plpgsql as $$
begin
  set local role authenticated;
  begin
    execute q;
  exception when sqlstate 'MC001' then
    reset role;
    return;
  end;
  reset role;
  raise exception 'NOT REFUSED (%): %', why, q;
end $$;

-- 1. Numérotation : chaque essai est gardé, le classement ne garde que le premier.
do $$
declare j jsonb;
begin
  perform pg_temp.as_player('33333333-3333-3333-3333-333333333333', 'segfault');
  perform pg_temp.as_player('44444444-4444-4444-4444-444444444444', 'null_ptr');
  perform pg_temp.as_player('55555555-5555-5555-5555-555555555555', 'tabs>spaces');

  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  j := public.submit_run('lb-1', 1, 800, 60000, 20000, 3, array[5000, 12000, 20000], '1.9.0', 'c-1');
  assert (j->>'attempt')::int = 1 and (j->>'ranked')::boolean and (j->>'rank')::int = 1 and (j->>'beaten')::int = 0, 'first run ranked 1: ' || j;
  j := public.submit_run('lb-1', 1, 950, 50000, 15000, 3, null, '1.9.0', 'c-2');
  assert (j->>'attempt')::int = 2 and not (j->>'ranked')::boolean, 'second attempt not ranked: ' || j;
  -- même envoi refait (réseau coupé) : pas de doublon
  j := public.submit_run('lb-1', 1, 950, 50000, 15000, 3, null, '1.9.0', 'c-2');
  assert (j->>'attempt')::int = 2 and (j->>'duplicate')::boolean, 'idempotent: ' || j;
  -- autre grille : numérotation indépendante
  j := public.submit_run('lb-2', 1, 100, 30000, null, 1, null, null, null);
  assert (j->>'attempt')::int = 1, 'attempt per grid: ' || j;
  reset role;
  assert (select count(*) from public.runs where player_id = '33333333-3333-3333-3333-333333333333') = 3, 'three rows kept';

  -- 2. Rebase : un joueur qui double les autres au premier essai
  perform set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', true);
  set local role authenticated;
  j := public.submit_run('lb-1', 1, 600, 70000, 30000, 2, null, null, null);
  assert (j->>'rank')::int = 2 and (j->>'beaten')::int = 0, 'second place: ' || j;
  reset role;
  perform set_config('request.jwt.claim.sub', '55555555-5555-5555-5555-555555555555', true);
  set local role authenticated;
  j := public.submit_run('lb-1', 1, 900, 70000, 25000, 3, null, null, null);
  assert (j->>'rank')::int = 1 and (j->>'beaten')::int = 2 and j->>'nearest' ~ '^segfault#[0-9]{4}$', 'rebase +2: ' || j;
  reset role;
end $$;

-- 3. Classement : premiers essais seulement, trois métriques, ligne du joueur, masquage, pas d'identifiant.
do $$
declare r record; n int;
begin
  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  select * into r from public.grid_leaderboard('lb-1', 'score') order by rank limit 1;
  assert r.pseudo = 'tabs>spaces' and r.value = 900 and r.total = 3 and not r.is_me, 'best first attempt on top (segfault 950 retry ignored)';
  assert (select value from public.grid_leaderboard('lb-1', 'score') where is_me) = 800, 'own row is the first attempt';
  assert (select pseudo from public.grid_leaderboard('lb-1', 'time') order by rank limit 1) = 'segfault', 'shortest time first';
  assert (select pseudo from public.grid_leaderboard('lb-1', 'mystery') order by rank limit 1) = 'segfault', 'fastest merge first';
  assert (select count(*) from public.grid_leaderboard('lb-1', 'score', 1)) = 3, 'limit 1 + own row and its two neighbours above (#364)';
  assert (select count(*) from public.grid_leaderboard('lb-2', 'mystery')) = 0, 'no merge time, not listed';
  reset role;
  -- masqué par la modération : disparaît du classement
  update public.runs set hidden = true where player_id = '55555555-5555-5555-5555-555555555555' and grid_id = 'lb-1';
  set local role authenticated;
  assert (select count(*) from public.grid_leaderboard('lb-1', 'score')) = 2, 'hidden run removed';
  assert (select pseudo from public.grid_leaderboard('lb-1', 'score') order by rank limit 1) = 'segfault', 'rank recomputed';
  reset role;
end $$;

-- 4. Historique : tous les essais du joueur, du plus récent au plus ancien, ceux des autres jamais.
do $$
begin
  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  assert (select array_agg(attempt) from public.my_runs('lb-1')) = array[2, 1], 'all attempts, newest first';
  assert (select count(*) from public.my_runs('lb-2')) = 1, 'per grid';
  reset role;
end $$;

-- 5. Bornes du serveur.
begin;
select set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', true);
select pg_temp.refused($q$select public.submit_run('nope', 1, 10, 30000, null, 0)$q$, 'unknown grid');
select pg_temp.refused($q$select public.submit_run('lb-1', 2, 10, 30000, null, 0)$q$, 'unknown version');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, 1001, 30000, null, 0)$q$, 'score above max_score');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, -1, 30000, null, 0)$q$, 'negative score');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, 10, 19999, null, 0)$q$, 'duration below min');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, 10, 30000, 30001, 0)$q$, 'merge after end');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, 10, 30000, null, 4)$q$, 'checks out of range');
select pg_temp.refused($q$select public.submit_run('lb-1', 1, 10, 30000, null, 0, array[40000])$q$, 'word time after end');
select pg_temp.refused($q$select public.submit_run('lb-1', null, 10, 30000, null, 0)$q$, 'no version');
commit;
do $$ begin
  assert (select count(*) from public.runs where player_id = '44444444-4444-4444-4444-444444444444') = 1, 'refused runs not stored';
end $$;

-- 6. Limite de débit : 30 par heure, puis refus.
do $$
declare j jsonb; refused boolean := false;
begin
  perform set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', true);
  set local role authenticated;
  for i in 1..29 loop
    j := public.submit_run('lb-1', 1, 10, 30000, null, 0);
  end loop;
  begin
    perform public.submit_run('lb-1', 1, 10, 30000, null, 0);
  exception when sqlstate 'MC001' then refused := true;
  end;
  reset role;
  assert refused, '31st submission in an hour refused';
end $$;

-- 7. Accès : anon ne peut rien ; sans compte joueur, refus.
begin;
select set_config('request.jwt.claim.sub', '', true);
create or replace function pg_temp.denied(q text) returns void language plpgsql as $$
begin
  set local role anon;
  begin execute q; exception when insufficient_privilege then reset role; return; end;
  reset role;
  raise exception 'NOT DENIED for anon: %', q;
end $$;
select pg_temp.denied($q$select public.submit_run('lb-1', 1, 10, 30000, null, 0)$q$);
select pg_temp.denied($q$select * from public.grid_leaderboard('lb-1')$q$);
select pg_temp.denied($q$select * from public.my_runs('lb-1')$q$);
select pg_temp.denied($q$select * from public.runs$q$);
commit;

-- 8. #348 Classements Branche et Général : sommes des premiers essais, grilles jouées, masquage, anon refusé.
insert into public.grids values ('lb-6', 'lbo', 1, 1000, 20000), ('lb-4', 'lbx', 1, 1000, 20000), ('lb-5', 'lbx', 1, 1000, 20000) on conflict (id) do nothing;
do $$
declare r record;
begin
  -- repart d'une base propre : les essais des sections précédentes (lb-1, lb-2) ne comptent plus ici
  delete from public.runs where grid_id in ('lb-1', 'lb-2');
  -- branche lbx = lb-4 + lb-5 ; branche lbo = lb-6
  insert into public.runs (player_id, grid_id, attempt, score, duration_ms, mystery_ms, checks) values
    ('33333333-3333-3333-3333-333333333333', 'lb-4', 1, 800, 60000, 20000, 3),
    ('33333333-3333-3333-3333-333333333333', 'lb-4', 2, 999, 40000, 10000, 3), -- 2e essai : ignoré
    ('33333333-3333-3333-3333-333333333333', 'lb-5', 1, 100, 30000, null, 1),
    ('33333333-3333-3333-3333-333333333333', 'lb-6', 1, 500, 25000, 9000, 3),
    ('44444444-4444-4444-4444-444444444444', 'lb-4', 1, 600, 70000, 30000, 2),
    ('55555555-5555-5555-5555-555555555555', 'lb-4', 1, 900, 70000, 25000, 3),
    ('55555555-5555-5555-5555-555555555555', 'lb-5', 1, 200, 30000, 12000, 3);
  perform set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', true);
  set local role authenticated;
  -- Branche git, score : segfault 900, tabs>spaces 1100 (somme des premiers essais), null_ptr 600
  assert (select array_agg(pseudo order by rank) from public.scope_leaderboard('lbx', 'score')) = array['tabs>spaces', 'segfault', 'null_ptr'], 'branch order by sum';
  assert (select value from public.scope_leaderboard('lbx', 'score') where pseudo = 'segfault') = 900, 'second attempt ignored in the sum';
  assert (select value from public.scope_leaderboard('lbx', 'score') where is_me) = 600 and (select rank from public.scope_leaderboard('lbx', 'score') where is_me) = 3, 'own row';
  assert (select grids_total from public.scope_leaderboard('lbx', 'score') limit 1) = 2 and (select total from public.scope_leaderboard('lbx', 'score') limit 1) = 3, 'grids and players count';
  -- Général : toutes les branches (segfault 1400 devant tabs>spaces 1100)
  assert (select rank from public.scope_leaderboard(null, 'score') where pseudo = 'segfault' and value = 1400) < (select rank from public.scope_leaderboard(null, 'score') where pseudo = 'tabs>spaces' and value = 1100), 'overall order';
  assert (select max(value) from public.scope_leaderboard(null, 'score', 100) where pseudo = 'segfault') = 1400, 'overall sums branches';
  assert (select grids_total from public.scope_leaderboard(null, 'score') limit 1) >= 3, 'overall counts all grids';
  -- Temps : à nombre de grilles égal d'abord le plus court ; plus de grilles jouées passe devant
  assert (select pseudo from public.scope_leaderboard('lbx', 'time') order by rank limit 1) = 'segfault', 'time: 2 grids beat 1 grid';
  assert (select value from public.scope_leaderboard('lbx', 'time') where pseudo = 'segfault') = 90000, 'time sums first attempts';
  -- Merge final : seuls les runs avec un temps de merge comptent
  assert (select count(*) from public.scope_leaderboard('lbx', 'mystery')) = 3, 'mystery lists players with a merge time';
  assert (select value from public.scope_leaderboard('lbx', 'mystery') where pseudo = 'segfault') = 20000, 'mystery ignores runs without a merge time';
  assert (select count(*) from public.scope_leaderboard('lbx', 'score', 1)) = 3, 'limit 1 + own row and its neighbours (#364)';
  assert (select count(*) from public.scope_leaderboard('nope', 'score')) = 0, 'unknown branch is empty';
  reset role;
  -- masqué par la modération : sort des sommes
  update public.runs set hidden = true where player_id = '55555555-5555-5555-5555-555555555555';
  set local role authenticated;
  assert not exists (select 1 from public.scope_leaderboard(null, 'score', 100) where pseudo = 'tabs>spaces' and value = 1100), 'hidden runs removed';
  reset role;
end $$;
begin;
select set_config('request.jwt.claim.sub', '', true);
select pg_temp.denied($q$select * from public.scope_leaderboard('lbx')$q$);
commit;

-- 9. #497 Nouveau barème : la grille change de version, le classement repart de zéro (premier essai de la version en cours).
insert into public.grids values ('lb-7', 'lbv', 1, 1000, 20000) on conflict (id) do nothing;
do $$
declare j jsonb;
begin
  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  j := public.submit_run('lb-7', 1, 900, 60000, null, 3, null, null, 'v-1');
  assert (j->>'ranked')::boolean, 'v1 first run ranked: ' || j::text;
  reset role;
  perform set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', true);
  set local role authenticated;
  j := public.submit_run('lb-7', 1, 700, 60000, null, 3, null, null, 'v-2');
  reset role;
  update public.grids set version = 2, max_score = 2000 where id = 'lb-7';
  set local role authenticated;
  assert (select count(*) from public.grid_leaderboard('lb-7', 'score')) = 0, 'old version runs no longer ranked';
  assert (select count(*) from public.scope_leaderboard('lbv', 'score')) = 0, 'nor in branch sums';
  perform pg_temp.refused($q$select public.submit_run('lb-7', 1, 10, 30000, null, 0)$q$, 'old version refused');
  -- 2e essai au total, mais 1er de la version 2 : classé
  j := public.submit_run('lb-7', 2, 1500, 60000, null, 3, null, null, 'v-3');
  assert (j->>'attempt')::int = 2 and (j->>'ranked')::boolean and (j->>'rank')::int = 1 and (j->>'total')::int = 1, 'first run of the new version ranked: ' || j::text;
  j := public.submit_run('lb-7', 2, 1500, 60000, null, 3, null, null, 'v-3');
  assert (j->>'duplicate')::boolean and (j->>'ranked')::boolean, 'idempotent keeps ranked: ' || j::text;
  j := public.submit_run('lb-7', 2, 1900, 60000, null, 3, null, null, 'v-4');
  assert not (j->>'ranked')::boolean, 'second run of the new version not ranked: ' || j::text;
  assert (select value from public.grid_leaderboard('lb-7', 'score') where is_me) = 1500, 'own row is the first run of the version';
  assert (select value from public.scope_leaderboard('lbv', 'score') where is_me) = 1500, 'branch sums the first run of the version';
  reset role;
  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  j := public.submit_run('lb-7', 2, 1600, 60000, null, 3, null, null, 'v-5');
  assert (j->>'ranked')::boolean and (j->>'rank')::int = 1 and (j->>'beaten')::int = 1 and j->>'nearest' ~ '^null_ptr#', 'old record kept but restart: ' || j::text;
  reset role;
  assert (select array_agg(grid_version order by attempt) from public.runs where grid_id = 'lb-7' and player_id = '33333333-3333-3333-3333-333333333333') = array[1, 2], 'version stored per run';
end $$;
begin;
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
select pg_temp.denied($q$select * from public.ranked_runs('lb-7')$q$);
set local role authenticated;
do $$ begin
  begin
    perform * from public.ranked_runs('lb-7');
    raise exception 'NOT DENIED for authenticated: ranked_runs';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
commit;

-- 10. #526 Classements par langue : les grilles anglaises (en-…) ne se mélangent jamais aux françaises.
insert into public.grids values ('lng-1', 'lng', 1, 1000, 20000), ('en-lng-1', 'lng', 1, 1000, 20000), ('en-lng-1-2', 'lng', 1, 1000, 20000) on conflict (id) do nothing;
do $$
begin
  assert (select array_agg(lang order by id) from public.grids where branch = 'lng') = array['en', 'en', 'fr'], 'lang read from the id';
  assert (select lang from public.grids where id = 'lb-4') = 'fr', 'a two-letter branch is not a language';
  insert into public.runs (player_id, grid_id, attempt, score, duration_ms, checks) values
    ('33333333-3333-3333-3333-333333333333', 'lng-1', 1, 300, 30000, 3),
    ('33333333-3333-3333-3333-333333333333', 'en-lng-1', 1, 900, 30000, 3),
    ('33333333-3333-3333-3333-333333333333', 'en-lng-1-2', 1, 50, 30000, 3),
    ('44444444-4444-4444-4444-444444444444', 'lng-1', 1, 400, 30000, 3);
  perform set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', true);
  set local role authenticated;
  assert (select value from public.scope_leaderboard('lng') where is_me) = 300 and (select rank from public.scope_leaderboard('lng') where is_me) = 2, 'scope_leaderboard stays French';
  assert (select grids_total from public.scope_leaderboard('lng') limit 1) = 1, 'and counts French grids only';
  assert (select value from public.lang_leaderboard('en', 'lng') where is_me) = 950 and (select total from public.lang_leaderboard('en', 'lng') limit 1) = 1, 'English board';
  assert (select grids_total from public.lang_leaderboard('en', null) limit 1) = 2, 'overall English board';
  reset role;
end $$;
begin;
select set_config('request.jwt.claim.sub', '', true);
select pg_temp.denied($q$select * from public.lang_leaderboard('en', 'lng')$q$);
commit;

\echo 'SQL runs tests passed'

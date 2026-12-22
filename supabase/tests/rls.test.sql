-- #346 Tests SQL de la migration : RLS refuse toute écriture directe, set_pseudo et delete_me font leur travail.
\set ON_ERROR_STOP 1
insert into auth.users values ('11111111-1111-1111-1111-111111111111'), ('22222222-2222-2222-2222-222222222222');
insert into public.grids values ('git-1', 'git', 1, 3000, 20000);

-- Une écriture ou une lecture directe doit échouer pour anon et authenticated.
create or replace function pg_temp.denied(r text, q text) returns void language plpgsql as $$
begin
  execute format('set local role %I', r);
  begin
    execute q;
  exception when insufficient_privilege then
    reset role;
    return;
  end;
  reset role;
  raise exception 'NOT DENIED for %: %', r, q;
end $$;

begin;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', true);
select pg_temp.denied(r, q) from unnest(array['anon', 'authenticated']) r, unnest(array[
  $q$insert into public.players (id, pseudo, tag) values ('11111111-1111-1111-1111-111111111111', 'x', '0000')$q$,
  $q$select * from public.players$q$,
  $q$update public.players set pseudo = 'hack'$q$,
  $q$delete from public.players$q$,
  $q$insert into public.runs (player_id, grid_id, attempt, score, duration_ms) values ('11111111-1111-1111-1111-111111111111', 'git-1', 1, 1, 1)$q$,
  $q$select * from public.runs$q$,
  $q$insert into public.grids values ('x', 'x', 1, 1, 1)$q$,
  $q$insert into public.duels (code, grid_id, owner_id, owner_run_id) values ('AAAAA', 'git-1', '11111111-1111-1111-1111-111111111111', 1)$q$,
  $q$delete from public.pseudo_blocklist$q$,
  $q$select public.pseudo_allowed('abc')$q$
]) q;
-- anon ne peut ni choisir un pseudo ni effacer ; ping reste ouvert.
select pg_temp.denied('anon', $q$select public.set_pseudo('abc')$q$);
select pg_temp.denied('anon', $q$select public.delete_me()$q$);
set local role anon;
select public.ping();
reset role;
commit;

-- set_pseudo : création avec tag, refus, mise à jour.
do $$
declare j jsonb; tag text;
begin
  perform set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', true);
  set local role authenticated;
  j := public.set_pseudo('4dm1n');
  assert j->>'pseudo' = 'ghost' and (j->>'accepted')::boolean = false, 'reserved pseudo refused: ' || j;
  assert j->>'tag' ~ '^[0-9]{4}$', 'tag has 4 digits';
  tag := j->>'tag';
  j := public.set_pseudo('segfault');
  assert j->>'pseudo' = 'segfault' and (j->>'accepted')::boolean and j->>'tag' = tag, 'pseudo set, tag kept: ' || j;
  j := public.set_pseudo('c0n');
  assert j->>'pseudo' = 'segfault' and not (j->>'accepted')::boolean, 'exact word refused, previous kept: ' || j;
  j := public.set_pseudo('console');
  assert (j->>'accepted')::boolean, 'console is fine: ' || j;
  j := public.set_pseudo('tabs>spaces');
  assert (j->>'accepted')::boolean, 'tabs>spaces is fine: ' || j;
  j := public.set_pseudo('ab');
  assert not (j->>'accepted')::boolean, 'too short refused';
  j := public.set_pseudo('Zoé');
  assert not (j->>'accepted')::boolean, 'accents refused (client strips them)';
  j := public.set_pseudo('merge_conflict');
  assert not (j->>'accepted')::boolean, 'reserved with separators refused';
  reset role;
end $$;

-- delete_me : efface joueur, runs, duels et compte ; l'autre joueur n'est pas touché.
do $$
declare r1 bigint; r2 bigint;
begin
  perform set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', true);
  set local role authenticated;
  perform public.set_pseudo('null_ptr');
  reset role;
  insert into public.runs (player_id, grid_id, attempt, score, duration_ms) values ('11111111-1111-1111-1111-111111111111', 'git-1', 1, 100, 30000) returning id into r1;
  insert into public.runs (player_id, grid_id, attempt, score, duration_ms) values ('22222222-2222-2222-2222-222222222222', 'git-1', 1, 90, 30000) returning id into r2;
  insert into public.duels (code, grid_id, owner_id, owner_run_id, guest_id, guest_run_id) values ('K7Q2M', 'git-1', '22222222-2222-2222-2222-222222222222', r2, '11111111-1111-1111-1111-111111111111', r1);

  perform set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', true);
  set local role authenticated;
  perform public.delete_me();
  reset role;
  assert not exists (select 1 from public.players where id = '11111111-1111-1111-1111-111111111111'), 'player deleted';
  assert not exists (select 1 from public.runs where player_id = '11111111-1111-1111-1111-111111111111'), 'runs deleted';
  assert not exists (select 1 from public.duels), 'duels deleted';
  assert not exists (select 1 from auth.users where id = '11111111-1111-1111-1111-111111111111'), 'auth user deleted';
  assert exists (select 1 from public.runs where player_id = '22222222-2222-2222-2222-222222222222'), 'other player kept';
end $$;

\echo 'SQL tests passed'

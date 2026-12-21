-- #349 Tests SQL : create_duel, get_duel, close_duel (écart A − B, vainqueur, un duel ne compte qu'une fois).
\set ON_ERROR_STOP 1
insert into auth.users values ('a1111111-1111-1111-1111-111111111111'), ('a2222222-2222-2222-2222-222222222222'), ('a3333333-3333-3333-3333-333333333333');
insert into public.grids values ('du-1', 'git', 1, 1000, 20000), ('du-2', 'git', 1, 1000, 20000)
  on conflict (id) do update set version = excluded.version, max_score = excluded.max_score, min_duration_ms = excluded.min_duration_ms;

create or replace function pg_temp.as_player(uid text, pseudo text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', uid, true);
  set local role authenticated;
  perform public.set_pseudo(pseudo);
  reset role;
end $$;
create or replace function pg_temp.sub(uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claim.sub', uid, true); end $$;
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

begin;
select pg_temp.as_player('a1111111-1111-1111-1111-111111111111', 'rebase_queen');
select pg_temp.as_player('a2222222-2222-2222-2222-222222222222', 'segfault');
select pg_temp.as_player('a3333333-3333-3333-3333-333333333333', 'null_ptr');

do $$
declare
  a text := 'a1111111-1111-1111-1111-111111111111';
  b text := 'a2222222-2222-2222-2222-222222222222';
  c text := 'a3333333-3333-3333-3333-333333333333';
  d jsonb; d2 jsonb; res jsonb; cd text;
begin
  -- A joue la grille et crée un duel
  perform pg_temp.sub(a);
  set local role authenticated;
  perform public.submit_run('du-1', 1, 800, 60000, 50000, 3, array[5000,9000,15000,20000,26000,31000,40000,45000], 't', 'ca-1');
  d := public.create_duel('ca-1');
  reset role;
  cd := d->>'code';
  assert cd ~ '^[A-Z0-9]{5}$', 'code format';
  assert d->>'grid_id' = 'du-1', 'grid';
  -- Même run : même lien
  set local role authenticated;
  d2 := public.create_duel('ca-1');
  reset role;
  assert d2->>'code' = cd, 'create_duel is idempotent';
  -- Le run d'un autre joueur ou inconnu : refusé
  perform pg_temp.refused($q$select public.create_duel('nope')$q$, 'unknown run');

  -- A ouvre son propre lien
  perform pg_temp.sub(a);
  set local role authenticated;
  assert public.get_duel(cd)->>'status' = 'own', 'own link';
  reset role;

  -- Lien inconnu
  perform pg_temp.sub(b);
  set local role authenticated;
  assert public.get_duel('ZZZZZ')->>'status' = 'unknown', 'unknown code';
  -- B ouvre le lien : run figé
  d := public.get_duel(lower(cd));
  reset role;
  assert d->>'status' = 'open', 'open';
  assert d->>'owner' like 'rebase_queen#%', 'owner';
  assert (d->>'score')::int = 800 and (d->>'mystery_ms')::int = 50000, 'frozen run';
  assert jsonb_array_length(d->'word_times_ms') = 8, 'word times';
  assert d::text !~ 'a1111111', 'no player id leaks';

  -- B joue : avant l'envoi du run, close_duel est refusé ; mauvaise grille refusée
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'cb-0')$q$, cd), 'run not sent');
  set local role authenticated;
  perform public.submit_run('du-2', 1, 900, 60000, 40000, 3, null, 't', 'cb-wrong');
  reset role;
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'cb-wrong')$q$, cd), 'wrong grid');
  set local role authenticated;
  perform public.submit_run('du-1', 1, 950, 70000, 45000, 3, null, 't', 'cb-1');
  res := public.close_duel(cd, 'cb-1');
  reset role;
  assert res->>'status' = 'ok' and res->>'winner' = 'guest', 'guest wins on score';
  assert (res->>'diff')::int = -150, 'diff = A - B';
  assert (select is_duel from public.runs where client_id = 'cb-1'), 'run flagged duel';
  -- Rappel du même envoi : même réponse
  set local role authenticated;
  assert public.close_duel(cd, 'cb-1') = res, 'close_duel idempotent';
  assert public.get_duel(cd)->>'status' = 'closed', 'closed after play';
  reset role;

  -- Un duel ne compte qu'une fois : C ne peut pas le rejouer
  perform pg_temp.sub(c);
  set local role authenticated;
  perform public.submit_run('du-1', 1, 100, 70000, null, 0, null, 't', 'cc-1');
  reset role;
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'cc-1')$q$, cd), 'already played');

  -- Égalité de score : le temps le plus court gagne
  perform pg_temp.sub(a);
  set local role authenticated;
  perform public.submit_run('du-1', 1, 700, 60000, 50000, 3, null, 't', 'ca-2');
  cd := public.create_duel('ca-2')->>'code';
  reset role;
  perform pg_temp.sub(c);
  set local role authenticated;
  perform public.submit_run('du-1', 1, 700, 55000, 50000, 3, null, 't', 'cc-2');
  res := public.close_duel(cd, 'cc-2');
  reset role;
  assert res->>'winner' = 'guest' and (res->>'diff')::int = 0, 'tie → shorter time wins';

  -- Son propre lien : refusé ; lien expiré : refusé et signalé
  perform pg_temp.sub(a);
  set local role authenticated;
  perform public.submit_run('du-1', 1, 600, 60000, null, 1, null, 't', 'ca-3');
  cd := public.create_duel('ca-3')->>'code';
  reset role;
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'ca-3')$q$, cd), 'own duel');
  update public.duels set expires_at = now() - interval '1 minute' where duels.code = cd;
  perform pg_temp.sub(b);
  set local role authenticated;
  assert public.get_duel(cd)->>'status' = 'expired', 'expired';
  perform public.submit_run('du-1', 1, 10, 70000, null, 0, null, 't', 'cb-3');
  reset role;
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'cb-3')$q$, cd), 'expired');
end $$;

-- anon n'a accès à rien
do $$ begin
  set local role anon;
  begin
    perform public.get_duel('AAAAA');
    raise exception 'anon allowed';
  exception when insufficient_privilege then null;
  end;
  reset role;
end $$;
commit;

\echo 'SQL duels tests passed'

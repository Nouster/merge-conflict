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
  assert (d->>'version')::int = 1, 'version of the link run';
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

-- #350 Bilan et classement des duels. Duels joués plus haut : (A=rebase_queen vs B=segfault) B gagne de 150 ;
-- (A vs C) égalité de score, C plus rapide : C gagne, écart 0. Ajout : A bat B (score 900 vs 800), duel de revanche.
do $$
declare
  a text := 'a1111111-1111-1111-1111-111111111111';
  b text := 'a2222222-2222-2222-2222-222222222222';
  c text := 'a3333333-3333-3333-3333-333333333333';
  cd text; s jsonb; n integer;
begin
  perform pg_temp.sub(b);
  set local role authenticated;
  perform public.submit_run('du-2', 1, 500, 70000, null, 0, null, 't', 'cb-9');
  cd := public.create_duel('cb-9')->>'code';
  reset role;
  perform pg_temp.sub(a);
  set local role authenticated;
  perform public.submit_run('du-2', 1, 600, 70000, null, 0, null, 't', 'ca-9');
  perform public.close_duel(cd, 'ca-9'); -- A gagne de 100 contre B
  reset role;

  -- Bilan de B : 1 V (premier duel) et 1 D (revanche), écart +150 − 100 = +50 ; face-à-face avec A identique
  perform pg_temp.sub(b);
  set local role authenticated;
  s := public.duel_summary(cd);
  reset role;
  assert (s->>'wins')::int = 1 and (s->>'losses')::int = 1 and (s->>'gap')::int = 50, 'summary b';
  assert (s->'vs'->>'wins')::int = 1 and (s->'vs'->>'losses')::int = 1 and (s->'vs'->>'gap')::int = 50, 'head to head';
  assert s->'vs'->>'pseudo' like 'rebase_queen#%', 'vs pseudo';
  -- Un code qui n'est pas à moi : pas de face-à-face
  perform pg_temp.sub(c);
  set local role authenticated;
  s := public.duel_summary(cd);
  reset role;
  assert s->'vs' = 'null'::jsonb, 'no vs for strangers';
  -- C : 1 victoire à l'égalité de score (écart 0)
  assert (s->>'wins')::int = 1 and (s->>'losses')::int = 0 and (s->>'gap')::int = 0, 'summary c';

  -- Classement : A 1 V (écart −150+100 = −50)... A a perdu contre B (+150 pour B), battu B (+100) → A : 1 V · −50 ; B : 1 V · +50 ; C : 1 V · 0
  set local role authenticated;
  assert (select count(*) from public.duel_leaderboard(50)) = 3, 'three players ranked';
  assert (select pseudo from public.duel_leaderboard(50) where rank = 1) = 'segfault', 'B first (wins tie, best gap)';
  assert (select count(*) from public.duel_leaderboard(1) where is_me) = 1, 'own row kept below the limit';
  assert (select is_me from public.duel_leaderboard(50) order by rank desc limit 1) is not null, 'rows';
  reset role;
  -- Un run masqué sort du bilan
  update public.runs set hidden = true where client_id = 'ca-9';
  set local role authenticated;
  assert (select count(*) from public.duel_leaderboard(50)) = 3, 'players remain with other duels';
  reset role;
  update public.runs set hidden = false where client_id = 'ca-9';
end $$;

-- #364 Mes adversaires : un objet par adversaire, 5 derniers résultats, détail des duels, aucun identifiant
do $$
declare o jsonb;
begin
  perform pg_temp.sub('a1111111-1111-1111-1111-111111111111');
  set local role authenticated;
  o := public.duel_opponents();
  reset role;
  assert jsonb_array_length(o) = 2, 'two opponents';
  assert (select count(*) from jsonb_array_elements(o) x where x->>'pseudo' = 'segfault' and jsonb_array_length(x->'duels') >= 2 and jsonb_array_length(x->'last') >= 2) = 1, 'detail of the rematch';
  assert (select bool_and(x->'last'->>0 in ('w', 'l', 'd')) from jsonb_array_elements(o) x), 'results are w, l or d';
  assert o::text !~ 'a2222222', 'no player id leaks';
end $$;

-- #384 Résultat de défi : chaque côté voit qui a créé le duel, les temps des deux runs et son propre identifiant d'envoi
do $$
declare x jsonb; y jsonb;
begin
  perform pg_temp.sub('a1111111-1111-1111-1111-111111111111');
  set local role authenticated;
  select e into x from jsonb_array_elements(public.duel_opponents()) o, jsonb_array_elements(o->'duels') e where e->>'mine_client_id' = 'ca-1';
  reset role;
  perform pg_temp.sub('a2222222-2222-2222-2222-222222222222');
  set local role authenticated;
  select e into y from jsonb_array_elements(public.duel_opponents()) o, jsonb_array_elements(o->'duels') e where e->>'mine_client_id' = 'cb-1';
  reset role;
  assert (x->>'created')::boolean and not (y->>'created')::boolean, 'created: owner only';
  assert x->>'id' = y->>'id', 'same duel on both sides';
  assert (x->>'mine')::int = 800 and (x->>'theirs')::int = 950 and x->>'res' = 'l', 'owner side';
  assert x->>'mine_ms' = y->>'theirs_ms' and (x->>'theirs_ms')::int = 70000, 'durations mirrored';
  assert (x->>'mine_mystery_ms')::int = 50000 and (x->>'theirs_mystery_ms')::int = 45000, 'final merge, owner side';
  assert (y->>'mine_mystery_ms')::int = 45000 and (y->>'theirs_mystery_ms')::int = 50000, 'final merge, guest side';
  assert jsonb_array_length(x->'mine_words_ms') = 8 and x->'mine_words_ms' = y->'theirs_words_ms', 'word times are arrays';
  assert x->'theirs_words_ms' = 'null'::jsonb and x ? 'theirs_words_ms', 'missing word times stay null';
  assert x::text !~ 'cb-1', 'the other run id stays private';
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

-- #497 Un lien créé avec l'ancien barème garde sa version (le jeu le refuse) ; deux runs de versions différentes ne se comparent pas.
insert into public.grids values ('du-9', 'git', 1, 1000, 20000) on conflict (id) do nothing;
do $$
declare
  a text := 'a1111111-1111-1111-1111-111111111111';
  b text := 'a2222222-2222-2222-2222-222222222222';
  cd text;
begin
  perform pg_temp.sub(a);
  set local role authenticated;
  perform public.submit_run('du-9', 1, 800, 60000, null, 3, null, 't', 'cv-1');
  cd := public.create_duel('cv-1')->>'code';
  reset role;
  update public.grids set version = 2, max_score = 2000 where id = 'du-9';
  perform pg_temp.sub(b);
  set local role authenticated;
  assert (public.get_duel(cd)->>'version')::int = 1, 'link keeps the version of its run';
  perform public.submit_run('du-9', 2, 1500, 60000, null, 3, null, 't', 'cv-2');
  reset role;
  perform pg_temp.refused(format($q$select public.close_duel(%L, 'cv-2')$q$, cd), 'wrong grid version');
end $$;

\echo 'SQL duels tests passed'

-- #406 Tests SQL du transfert d'un compte anonyme : tickets, essais renumérotés, duel entre ses deux comptes, ✓ Verified.
\set ON_ERROR_STOP 1
begin;
-- 1 : compte connecté ; 2 : le même joueur, anonyme sur un autre appareil ; 3 : un ami anonyme ; 4 : compte connecté tout neuf
insert into auth.users (id, is_anonymous) values
  ('b0000000-0000-0000-0000-000000000001', false), ('b0000000-0000-0000-0000-000000000002', true),
  ('b0000000-0000-0000-0000-000000000003', true), ('b0000000-0000-0000-0000-000000000004', false);
insert into public.grids values ('tr-1', 'git', 1, 1000, 1000), ('tr-2', 'git', 1, 1000, 1000)
  on conflict (id) do update set version = 1, max_score = 1000, min_duration_ms = 1000;

create or replace function pg_temp.eq(got anyelement, want anyelement, label text) returns void language plpgsql as $$
begin
  if got is distinct from want then raise exception '% : obtenu %, attendu %', label, got, want; end if;
end $$;
create or replace function pg_temp.code(r text, q text) returns text language plpgsql as $$
begin
  execute format('set local role %I', r);
  begin
    execute q;
  exception when others then
    reset role;
    return sqlstate;
  end;
  reset role;
  return 'ok';
end $$;
create or replace function pg_temp.act(n integer) returns void language sql as $$
  select set_config('request.jwt.claim.sub', 'b0000000-0000-0000-0000-00000000000' || n, true)
$$;
create or replace function pg_temp.id(n integer) returns uuid language sql as $$ select ('b0000000-0000-0000-0000-00000000000' || n)::uuid $$;
-- Un run envoyé il y a `ago`
create or replace function pg_temp.run(who integer, grid text, score integer, client text, ago interval) returns void language plpgsql as $$
begin
  perform pg_temp.act(who);
  perform public.submit_run(grid, 1, score, 5000, null, 3, null, 't', client);
  update public.runs set created_at = now() - ago where player_id = pg_temp.id(who) and client_id = client;
end $$;
create temp table t (name text primary key, v text);

-- Table et fonctions fermées
select pg_temp.act(2);
select pg_temp.eq(pg_temp.code('authenticated', 'select * from public.account_tickets'), '42501', 'table fermée');
select pg_temp.eq(pg_temp.code('anon', 'select public.create_ticket()'), '42501', 'anon : create_ticket');
select pg_temp.eq(pg_temp.code('anon', $q$select public.claim_ticket('x')$q$), '42501', 'anon : claim_ticket');
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.claim_ticket('x')$q$), 'P0001', 'un compte anonyme ne reçoit rien');
select pg_temp.act(1);
select pg_temp.eq(pg_temp.code('authenticated', 'select public.create_ticket()'), 'P0001', 'un compte connecté ne se transfère pas');
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.claim_ticket('x')$q$), 'P0001', 'ticket inconnu');
select pg_temp.eq(pg_temp.code('authenticated', 'select public.claim_ticket(null)'), 'P0001', 'sans ticket');

-- Les joueurs, leurs runs et leurs duels
select public.set_pseudo('kira');
select pg_temp.act(2);
select public.set_pseudo('ghost');
select pg_temp.act(3);
select public.set_pseudo('lin');
insert into t select 'tag', tag from public.players where id = pg_temp.id(1);
select pg_temp.run(1, 'tr-1', 500, 'acc-a', '3 hours');
select pg_temp.run(1, 'tr-1', 900, 'acc-b', '1 hour');
select pg_temp.run(2, 'tr-1', 300, 'dev-a', '5 hours');  -- le vrai premier essai
select pg_temp.run(2, 'tr-1', 700, 'dev-b', '2 hours');
select pg_temp.run(2, 'tr-2', 600, 'dev-c', '1 hour');
select pg_temp.run(1, 'tr-2', 650, 'both', '30 minutes'); -- le même envoi, arrivé sur les deux comptes
select pg_temp.run(2, 'tr-2', 650, 'both', '29 minutes');
select pg_temp.run(3, 'tr-1', 100, 'lin-a', '1 minute');
select pg_temp.run(3, 'tr-2', 990, 'lin-b', '1 minute');
-- lin bat puis perd contre l'anonyme ; le duel de l'exemplaire en double doit survivre ; et un duel entre ses deux comptes
select pg_temp.act(2);
insert into t select 'lin1', public.create_duel('dev-b') ->> 'code';
insert into t select 'lin2', public.create_duel('both') ->> 'code';
insert into t select 'own', public.create_duel('dev-a') ->> 'code';
select pg_temp.act(3);
select public.close_duel((select v from t where name = 'lin1'), 'lin-a');
select public.close_duel((select v from t where name = 'lin2'), 'lin-b');
select pg_temp.act(1);
select public.close_duel((select v from t where name = 'own'), 'acc-b');

-- Ticket expiré, puis remplacé
select pg_temp.act(2);
insert into t select 'old', public.create_ticket();
update public.account_tickets set expires_at = now() - interval '1 second';
select pg_temp.act(1);
select pg_temp.eq(pg_temp.code('authenticated', format('select public.claim_ticket(%L)', (select v from t where name = 'old'))), 'P0001', 'ticket expiré');
select pg_temp.act(2);
insert into t select 'first', public.create_ticket();
insert into t select 'ticket', public.create_ticket();
select pg_temp.eq((select count(*) from public.account_tickets), 1::bigint, 'un seul ticket par compte');
select pg_temp.eq((select count(*) from public.account_tickets where token_hash = (select v from t where name = 'ticket')), 0::bigint, 'jamais en clair');
select pg_temp.act(1);
select pg_temp.eq(pg_temp.code('authenticated', format('select public.claim_ticket(%L)', (select v from t where name = 'first'))), 'P0001', 'ticket remplacé');

-- ✓ Verified avant : lin voit un adversaire anonyme
select pg_temp.act(3);
select pg_temp.eq(public.duel_opponents() -> 0 -> 'verified', 'false'::jsonb, 'adversaire anonyme');

-- Transfert
select pg_temp.act(1);
select pg_temp.eq(public.claim_ticket((select v from t where name = 'ticket')), '{"status":"ok","moved":3}'::jsonb, 'transfert');
select pg_temp.eq(pg_temp.code('authenticated', format('select public.claim_ticket(%L)', (select v from t where name = 'ticket'))), 'P0001', 'une seule fois');
select pg_temp.eq((select count(*) from auth.users where id = pg_temp.id(2)), 0::bigint, 'compte anonyme effacé');
select pg_temp.eq((select pseudo || tag from public.players where id = pg_temp.id(1)), 'kira' || (select v from t where name = 'tag'), 'pseudo#tag du compte gardé');
select pg_temp.eq((select array_agg(client_id order by attempt) from public.runs where player_id = pg_temp.id(1) and grid_id = 'tr-1'), array['dev-a', 'acc-a', 'dev-b', 'acc-b'], 'essais par date');
select pg_temp.eq((select array_agg(attempt order by attempt) from public.runs where player_id = pg_temp.id(1) and grid_id = 'tr-1'), array[1, 2, 3, 4], 'sans trou');
select pg_temp.eq((select array_agg(client_id order by attempt) from public.runs where player_id = pg_temp.id(1) and grid_id = 'tr-2'), array['dev-c', 'both'], 'envoi en double gardé une fois');
select pg_temp.eq((select count(*) from public.duels where code = (select v from t where name = 'own')), 0::bigint, 'duel entre ses deux comptes effacé');
select pg_temp.eq((select count(*) from public.duels where owner_id = pg_temp.id(1)), 2::bigint, 'duels transférés');
select pg_temp.eq((select winner_id from public.duels where code = (select v from t where name = 'lin1')), pg_temp.id(1), 'victoire transférée');
select pg_temp.eq((select winner_id from public.duels where code = (select v from t where name = 'lin2')), pg_temp.id(3), 'défaite gardée');

-- Le classement de lin : un seul adversaire, connecté, sans rien d'autre sur son compte
select pg_temp.act(3);
select pg_temp.eq(jsonb_array_length(public.duel_opponents()), 1, 'un seul adversaire');
select pg_temp.eq(public.duel_opponents() -> 0 -> 'verified', 'true'::jsonb, 'adversaire connecté');
select pg_temp.eq((select array_agg(k order by k) from jsonb_object_keys(public.duel_opponents() -> 0) k), array['duels', 'gap', 'last', 'losses', 'pseudo', 'tag', 'verified', 'wins'], 'rien de plus');

-- Un compte connecté tout neuf reprend le pseudo#tag du joueur anonyme
insert into t select 'lin', pseudo || tag from public.players where id = pg_temp.id(3);
insert into t select 'ticket3', public.create_ticket();
select pg_temp.act(4);
select public.claim_ticket((select v from t where name = 'ticket3'));
select pg_temp.eq((select pseudo || tag from public.players where id = pg_temp.id(4)), (select v from t where name = 'lin'), 'pseudo#tag repris');
rollback;
\echo SQL transfer tests passed

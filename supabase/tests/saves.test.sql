-- #405 Tests SQL de la sauvegarde : tables fermées, compte anonyme refusé, behind, outdated, limite de taille, effacement.
\set ON_ERROR_STOP 1
begin;
insert into auth.users (id, is_anonymous) values
  ('a0000000-0000-0000-0000-000000000001', false),
  ('a0000000-0000-0000-0000-000000000002', true),
  ('a0000000-0000-0000-0000-000000000003', false);

create or replace function pg_temp.eq(got anyelement, want anyelement, label text) returns void language plpgsql as $$
begin
  if got is distinct from want then raise exception '% : obtenu %, attendu %', label, got, want; end if;
end $$;
-- Exécute q comme r ; renvoie le code d'erreur, ou « ok ».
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
  select set_config('request.jwt.claim.sub', 'a0000000-0000-0000-0000-00000000000' || n, true)
$$;

-- Tables et fonctions fermées
select pg_temp.act(1);
select pg_temp.eq(pg_temp.code(r, q), '42501', r || ' : ' || q) from unnest(array['anon', 'authenticated']) r, unnest(array[
  'select * from public.player_saves',
  $q$insert into public.player_saves (player_id, schema, data) values ('a0000000-0000-0000-0000-000000000001', 1, '{}')$q$,
  'update public.player_saves set rev = 9',
  'delete from public.player_saves',
  'select public.linked_uid()'
]) q;
select pg_temp.eq(pg_temp.code('anon', 'select public.get_save()'), '42501', 'anon : get_save');
select pg_temp.eq(pg_temp.code('anon', $q$select public.push_save(0, 1, '{}')$q$), '42501', 'anon : push_save');

-- Compte anonyme refusé
select pg_temp.act(2);
select public.set_pseudo('abc');
select pg_temp.eq(pg_temp.code('authenticated', 'select public.get_save()'), 'P0001', 'anonyme : get_save');
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.push_save(0, 1, '{}')$q$), 'P0001', 'anonyme : push_save');

-- Aller-retour, puis un deuxième appareil en retard
select pg_temp.act(1);
select pg_temp.eq(public.get_save() ->> 'status', 'empty', 'rien encore');
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.push_save(0, 1, '{}')$q$), 'P0001', 'joueur pas encore créé');
select public.set_pseudo('kira');
select pg_temp.eq(public.push_save(0, 1, '{"v":1}'), '{"status":"ok","rev":1}'::jsonb, 'premier envoi');
select pg_temp.eq(public.get_save(1), '{"status":"same","rev":1}'::jsonb, 'inchangée');
select pg_temp.eq(public.get_save(0), '{"status":"ok","rev":1,"schema":1,"data":{"v":1}}'::jsonb, 'changée');
select pg_temp.eq(public.push_save(1, 1, '{"v":2}'), '{"status":"ok","rev":2}'::jsonb, 'deuxième envoi');
select pg_temp.eq((select previous from public.player_saves where player_id = 'a0000000-0000-0000-0000-000000000001'), null::jsonb, 'pas de copie sans fusion');
select pg_temp.eq(public.push_save(1, 1, '{"v":3}'), '{"status":"behind","rev":2,"schema":1,"data":{"v":2}}'::jsonb, 'en retard : rien écrit');
select pg_temp.eq(public.push_save(null, 1, '{"v":3}') ->> 'status', 'behind', 'sans version connue');
select pg_temp.eq(public.push_save(2, 1, '{"v":4}', true), '{"status":"ok","rev":3}'::jsonb, 'après fusion');
select pg_temp.eq((select previous from public.player_saves where player_id = 'a0000000-0000-0000-0000-000000000001'), '{"v":2}'::jsonb, 'copie de secours');

-- Un ancien jeu n'écrase pas un format plus récent, même à jour de version
select pg_temp.eq(public.push_save(3, 2, '{"v":5}') ->> 'status', 'ok', 'format 2');
select pg_temp.eq(public.push_save(4, 1, '{"v":6}'), '{"status":"outdated","rev":4}'::jsonb, 'ancien jeu');

-- 1 Mo au plus, un objet JSON
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.push_save(4, 2, jsonb_build_object('x', repeat('a', 1048576)))$q$), '23514', 'trop gros');
select pg_temp.eq(pg_temp.code('authenticated', $q$select public.push_save(4, 2, '[]')$q$), '23514', 'pas un objet');

-- Chacun sa sauvegarde
select pg_temp.act(3);
select pg_temp.eq(public.get_save() ->> 'status', 'empty', 'autre joueur');

-- Supprimer mes données en ligne : la sauvegarde part aussi
select pg_temp.act(1);
select public.delete_me();
select pg_temp.eq((select count(*) from public.player_saves), 0::bigint, 'effacée');
rollback;
\echo SQL saves tests passed

-- #405 Sauvegarde de la progression (comptes connectés avec Google ou GitHub).
-- Même principe que le reste : RLS activé sans aucune politique, tout passe par des fonctions qui n'agissent que sur auth.uid().
-- La sauvegarde vient du navigateur : elle ne sert jamais aux duels ni aux classements. Rejouable sans risque.

create table if not exists public.player_saves (
  player_id uuid primary key references public.players (id) on delete cascade,
  schema integer not null check (schema >= 1),          -- format du document (SAVE_SCHEMA, src/synccore.ts)
  rev bigint not null default 1,                        -- +1 à chaque écriture : détecte deux appareils en même temps
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 1048576),
  previous jsonb,                                       -- copie d'avant la dernière fusion ou remise à zéro (secours)
  updated_at timestamptz not null default now()
);

alter table public.player_saves enable row level security;
revoke all on table public.player_saves from public, anon, authenticated;

-- Compte connecté ; refuse un compte anonyme. Lu dans auth.users, pas dans le jeton :
-- le jeton garde is_anonymous = true jusqu'à son rafraîchissement.
create or replace function public.linked_uid() returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not authenticated' using errcode = '28000'; end if;
  if not exists (select 1 from auth.users where id = uid and is_anonymous is false) then
    raise exception 'linked account required' using errcode = 'P0001';
  end if;
  return uid;
end
$$;

-- git fetch : ne renvoie le document que s'il a changé depuis p_known_rev.
create or replace function public.get_save(p_known_rev bigint default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := public.linked_uid(); s public.player_saves;
begin
  select * into s from public.player_saves where player_id = uid;
  if not found then return jsonb_build_object('status', 'empty', 'rev', 0); end if;
  if s.rev = p_known_rev then return jsonb_build_object('status', 'same', 'rev', s.rev); end if;
  return jsonb_build_object('status', 'ok', 'rev', s.rev, 'schema', s.schema, 'data', s.data);
end
$$;

-- git push : refusé si un autre appareil a écrit entre-temps (behind : le jeu fusionne puis renvoie)
-- ou si la sauvegarde est d'un format plus récent (outdated : le jeu demande une mise à jour).
create or replace function public.push_save(p_base_rev bigint, p_schema integer, p_data jsonb, p_checkpoint boolean default false)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare uid uuid := public.linked_uid(); s public.player_saves;
begin
  if not exists (select 1 from public.players where id = uid) then
    raise exception 'unknown player' using errcode = 'P0001';
  end if;
  insert into public.player_saves (player_id, schema, data) values (uid, p_schema, p_data)
  on conflict (player_id) do nothing returning * into s;
  if found then return jsonb_build_object('status', 'ok', 'rev', s.rev); end if;
  select * into s from public.player_saves where player_id = uid for update;
  if p_schema < s.schema then return jsonb_build_object('status', 'outdated', 'rev', s.rev); end if;
  if s.rev is distinct from p_base_rev then
    return jsonb_build_object('status', 'behind', 'rev', s.rev, 'schema', s.schema, 'data', s.data);
  end if;
  update public.player_saves
  set data = p_data, schema = p_schema, rev = rev + 1, updated_at = now(),
      previous = case when p_checkpoint then s.data else previous end
  where player_id = uid returning * into s;
  return jsonb_build_object('status', 'ok', 'rev', s.rev);
end
$$;

revoke all on function public.linked_uid(), public.get_save(bigint), public.push_save(bigint, integer, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.get_save(bigint), public.push_save(bigint, integer, jsonb, boolean) to authenticated;
-- delete_me() (#346) efface le joueur : la sauvegarde part avec lui (on delete cascade).

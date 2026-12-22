-- #406 Deuxième appareil : le joueur anonyme rejoint un compte Google ou GitHub qui existe déjà.
-- create_ticket (jeu connecté en anonyme) puis claim_ticket (jeu connecté au compte) : ses runs et ses duels passent au compte,
-- le compte anonyme disparaît. duel_opponents dit aussi si l'adversaire est connecté (✓ Verified), jamais avec quoi ni son e-mail.
-- À exécuter après 20261223000000_player_saves.sql, dans l'éditeur SQL de chaque projet Supabase. Rejouable sans risque.

create table if not exists public.account_tickets (
  token_hash text primary key,                          -- sha256 du ticket : le ticket lui-même n'est jamais gardé
  source_id uuid not null unique references auth.users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '15 minutes'
);
alter table public.account_tickets enable row level security;
revoke all on table public.account_tickets from public, anon, authenticated;

-- Un ticket à usage unique, 15 minutes, pour un compte anonyme seulement. Un nouveau ticket remplace l'ancien.
create or replace function public.create_ticket() returns text
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  t text := gen_random_uuid()::text || gen_random_uuid()::text;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if not exists (select 1 from auth.users where id = uid and is_anonymous) then
    raise exception 'anonymous account required' using errcode = 'P0001';
  end if;
  delete from public.account_tickets where source_id = uid or expires_at <= now();
  insert into public.account_tickets (token_hash, source_id) values (encode(sha256(convert_to(t, 'UTF8')), 'hex'), uid);
  return t;
end
$$;

create or replace function public.claim_ticket(p_token text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := public.linked_uid();
  src uuid;
  moved integer;
begin
  delete from public.account_tickets
  where token_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex') and expires_at > now()
  returning source_id into src;
  if src is null then
    raise exception 'unknown ticket' using errcode = 'P0001';
  end if;
  if src = uid or not exists (select 1 from auth.users where id = src and is_anonymous) then
    raise exception 'invalid ticket' using errcode = 'P0001';
  end if;

  -- Le pseudo#tag du compte gagne s'il existe ; un compte tout neuf reprend celui du joueur anonyme
  insert into public.players (id, pseudo, tag) select uid, pseudo, tag from public.players where id = src
  on conflict (id) do nothing;
  perform 1 from public.players where id in (uid, src) order by id for update;

  -- Un duel entre ses deux propres comptes ne compte pas
  delete from public.duels where (owner_id = uid and guest_id = src) or (owner_id = src and guest_id = uid);

  -- Le même envoi arrivé sur les deux comptes : ses duels suivent l'exemplaire du compte, l'autre part avec le compte anonyme
  update public.duels d set owner_run_id = mine.id
  from public.runs old join public.runs mine on mine.player_id = uid and mine.client_id = old.client_id
  where old.player_id = src and d.owner_run_id = old.id;
  update public.duels d set guest_run_id = mine.id
  from public.runs old join public.runs mine on mine.player_id = uid and mine.client_id = old.client_id
  where old.player_id = src and d.guest_run_id = old.id;

  -- Essais renumérotés par date : le vrai premier essai reste le premier, rejouer sur un autre appareil n'aide pas.
  -- Décalés d'abord, pour ne jamais avoir deux fois le même numéro en route.
  update public.runs set attempt = attempt + case when player_id = src then 2000000 else 1000000 end where player_id in (uid, src);
  update public.runs r set player_id = uid
  where r.player_id = src
    and (r.client_id is null or not exists (select 1 from public.runs o where o.player_id = uid and o.client_id = r.client_id));
  get diagnostics moved = row_count;
  update public.runs r set attempt = n.k
  from (select id, row_number() over (partition by grid_id order by created_at, id) as k from public.runs where player_id = uid) n
  where r.id = n.id;

  update public.duels set owner_id = uid where owner_id = src;
  update public.duels set guest_id = uid where guest_id = src;
  update public.duels set winner_id = uid where winner_id = src;

  delete from public.players where id = src;
  begin
    delete from auth.users where id = src;
  exception when insufficient_privilege then
    null; -- comme delete_me : le compte anonyme vide expirera
  end;
  return jsonb_build_object('status', 'ok', 'moved', moved);
end
$$;

revoke all on function public.create_ticket(), public.claim_ticket(text) from public, anon, authenticated;
grant execute on function public.create_ticket(), public.claim_ticket(text) to authenticated;

-- ── ✓ Verified dans le classement ──────────────────────────────────────────────────────
-- Même fonction que 20261222000000_duel_result_details.sql, avec « verified » en plus : un client ancien reste servi.
create or replace function public.duel_opponents() returns jsonb
language sql stable security definer set search_path = '' as $$
  with sides as (
    select left(md5(d.code), 7) as id, d.owner_id as me, d.guest_id as opp, d.grid_id, ro.score as mine, rg.score as theirs,
      d.winner_id, rg.created_at as played_at,
      true as created,
      ro.duration_ms as mine_ms, rg.duration_ms as theirs_ms,
      ro.mystery_ms as mine_mystery_ms, rg.mystery_ms as theirs_mystery_ms,
      to_jsonb(ro.word_times_ms) as mine_words_ms, to_jsonb(rg.word_times_ms) as theirs_words_ms,
      ro.client_id as mine_client_id
    from public.duels d
    join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
    join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
    where d.guest_id is not null
    union all
    select left(md5(d.code), 7) as id, d.guest_id, d.owner_id, d.grid_id, rg.score, ro.score, d.winner_id, rg.created_at,
      false as created,
      rg.duration_ms, ro.duration_ms,
      rg.mystery_ms, ro.mystery_ms,
      to_jsonb(rg.word_times_ms), to_jsonb(ro.word_times_ms),
      rg.client_id
    from public.duels d
    join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
    join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
    where d.guest_id is not null
  ), mine as (
    select s.*, case when s.winner_id is null then 'd' when s.winner_id = s.me then 'w' else 'l' end as res,
      row_number() over (partition by s.opp order by s.played_at desc) as rn
    from sides s where s.me = auth.uid()
  ), per as (
    select m.opp, p.pseudo, p.tag, coalesce(bool_or(u.is_anonymous is false), false) as verified, max(m.played_at) as last_at,
      count(*) filter (where m.res = 'w')::integer as wins, count(*) filter (where m.res = 'l')::integer as losses,
      coalesce(sum(m.mine - m.theirs), 0)::integer as gap,
      coalesce(jsonb_agg(m.res order by m.played_at) filter (where m.rn <= 5), '[]'::jsonb) as last,
      coalesce(jsonb_agg(jsonb_build_object(
        'id', m.id, 'grid_id', m.grid_id, 'res', m.res, 'mine', m.mine, 'theirs', m.theirs, 'at', m.played_at,
        'created', m.created,
        'mine_ms', m.mine_ms, 'theirs_ms', m.theirs_ms,
        'mine_mystery_ms', m.mine_mystery_ms, 'theirs_mystery_ms', m.theirs_mystery_ms,
        'mine_words_ms', m.mine_words_ms, 'theirs_words_ms', m.theirs_words_ms,
        'mine_client_id', m.mine_client_id
      ) order by m.played_at desc) filter (where m.rn <= 50), '[]'::jsonb) as duels
    from mine m join public.players p on p.id = m.opp
    left join auth.users u on u.id = m.opp
    group by m.opp, p.pseudo, p.tag
    order by last_at desc
    limit 50
  )
  select coalesce(jsonb_agg(jsonb_build_object('pseudo', pseudo, 'tag', tag, 'verified', verified, 'wins', wins, 'losses', losses, 'gap', gap, 'last', last, 'duels', duels) order by last_at desc), '[]'::jsonb) from per
$$;

revoke all on function public.duel_opponents() from public, anon, authenticated;
grant execute on function public.duel_opponents() to authenticated;

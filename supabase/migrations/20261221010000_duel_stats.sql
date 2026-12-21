-- #350 Multijoueur asynchrone · bilan des duels et classement des duels
-- duel_summary (mes victoires, défaites, écart cumulé, et le face-à-face avec l'adversaire d'un duel donné),
-- duel_leaderboard (victoires, puis écart cumulé Σ mon score − score de l'adversaire).
-- Seuls les duels joués comptent (un duel ne compte qu'une fois). Égalité parfaite : ni victoire ni défaite.
-- Les runs masqués (modération) sortent des deux. Jamais d'identifiant de joueur.
-- À exécuter après 20261221000000_duels.sql, dans l'éditeur SQL de chaque projet Supabase. Rejouable sans risque.

-- Un duel joué vu de chaque participant : victoire, défaite, écart (mon score − le sien).
create or replace view public.duel_sides with (security_invoker = true) as
  select d.code, d.owner_id as player_id, d.guest_id as opponent_id,
    (d.winner_id = d.owner_id) as won, (d.winner_id is not null and d.winner_id <> d.owner_id) as lost, d.diff as gap
  from public.duels d
  join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
  join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
  where d.guest_id is not null
  union all
  select d.code, d.guest_id, d.owner_id,
    (d.winner_id = d.guest_id), (d.winner_id is not null and d.winner_id <> d.guest_id), -d.diff
  from public.duels d
  join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
  join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
  where d.guest_id is not null;
revoke all on public.duel_sides from public, anon, authenticated;

-- Mon bilan ; avec p_code (un duel que j'ai joué ou dont j'ai donné le lien) : le face-à-face avec l'autre joueur.
create or replace function public.duel_summary(p_code text default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  opp uuid;
  mine jsonb;
  vs jsonb := null;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  select jsonb_build_object('wins', count(*) filter (where won), 'losses', count(*) filter (where lost), 'gap', coalesce(sum(gap), 0))
    into mine from public.duel_sides where player_id = uid;
  if p_code is not null then
    select opponent_id into opp from public.duel_sides where player_id = uid and code = upper(btrim(p_code));
    if found then
      select jsonb_build_object('pseudo', (select p.pseudo || '#' || p.tag from public.players p where p.id = opp),
        'wins', count(*) filter (where won), 'losses', count(*) filter (where lost), 'gap', coalesce(sum(gap), 0))
        into vs from public.duel_sides where player_id = uid and opponent_id = opp;
    end if;
  end if;
  return mine || jsonb_build_object('vs', vs);
end
$$;

-- Classement des duels : victoires, puis écart cumulé. Les n premiers, plus ma ligne si je suis plus bas.
create or replace function public.duel_leaderboard(p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, wins integer, losses integer, gap integer, is_me boolean, total integer)
language sql stable security definer set search_path = '' as $$
  with agg as (
    select s.player_id, count(*) filter (where s.won)::integer as w, count(*) filter (where s.lost)::integer as l, coalesce(sum(s.gap), 0)::integer as g
    from public.duel_sides s group by s.player_id
  ), ranked as (
    select a.*, p.pseudo, p.tag, p.created_at,
      rank() over (order by a.w desc, a.g desc)::integer as rk, count(*) over ()::integer as n,
      row_number() over (order by a.w desc, a.g desc, p.created_at, a.player_id) as pos
    from agg a join public.players p on p.id = a.player_id
  )
  select rk, left(md5(player_id::text || 'duels'), 7), pseudo, tag, w, l, g, player_id = auth.uid(), n
  from ranked
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or player_id = auth.uid()
  order by pos
$$;

revoke all on function public.duel_summary(text), public.duel_leaderboard(integer) from public, anon, authenticated;
grant execute on function public.duel_summary(text), public.duel_leaderboard(integer) to authenticated;

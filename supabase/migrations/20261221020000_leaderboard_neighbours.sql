-- #364 Refonte du classement
-- 1. grid_leaderboard et scope_leaderboard renvoient aussi les 2 joueurs au-dessus et les 2 en dessous du joueur
--    (liste courte : 1er, voisins), en plus des p_limit premiers. Mêmes colonnes qu'avant : un client ancien reste servi.
-- 2. duel_opponents : mes adversaires de duel (victoires, défaites, 5 derniers résultats) et le détail de leurs duels.
-- À exécuter après 20261221010000_duel_stats.sql, dans l'éditeur SQL de chaque projet Supabase. Rejouable sans risque.

create or replace function public.grid_leaderboard(p_grid_id text, p_metric text default 'score', p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, value integer, is_me boolean, total integer)
language sql stable security definer set search_path = '' as $$
  with base as (
    select r.id, r.player_id, p.pseudo, p.tag, r.created_at,
      case p_metric when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else r.score end as v,
      case p_metric when 'score' then -r.score when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else -r.score end as k
    from public.runs r join public.players p on p.id = r.player_id
    where r.grid_id = p_grid_id and r.attempt = 1 and not r.hidden
      and (p_metric is distinct from 'mystery' or r.mystery_ms is not null)
  ), ranked as (
    select b.*, rank() over (order by b.k)::integer as rk, count(*) over ()::integer as n,
      row_number() over (order by b.k, b.created_at, b.id) as pos
    from base b
  ), placed as (
    select x.*, min(x.pos) filter (where x.player_id = auth.uid()) over () as me_pos from ranked x
  )
  select rk, left(md5(id::text || p_grid_id), 7), placed.pseudo, placed.tag, v, player_id = auth.uid(), n
  from placed
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or abs(pos - me_pos) <= 2
  order by pos
$$;

create or replace function public.scope_leaderboard(p_branch text, p_metric text default 'score', p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, value integer, is_me boolean, total integer, played integer, grids_total integer)
language sql stable security definer set search_path = '' as $$
  with base as (
    select r.player_id, r.grid_id,
      case p_metric when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else r.score end as v
    from public.runs r join public.grids g on g.id = r.grid_id
    where r.attempt = 1 and not r.hidden and (p_branch is null or g.branch = p_branch)
      and (p_metric is distinct from 'mystery' or r.mystery_ms is not null)
  ), per_player as (
    select b.player_id, sum(b.v)::integer as v, count(*)::integer as played
    from base b group by b.player_id
  ), keyed as (
    select pp.*, p.pseudo, p.tag,
      case when p_metric in ('time', 'mystery') then -pp.played else 0 end as k1,
      case when p_metric in ('time', 'mystery') then pp.v else -pp.v end as k2
    from per_player pp join public.players p on p.id = pp.player_id
  ), ranked as (
    select k.*, rank() over (order by k.k1, k.k2)::integer as rk,
      row_number() over (order by k.k1, k.k2, k.player_id) as pos, count(*) over ()::integer as n
    from keyed k
  ), placed as (
    select x.*, min(x.pos) filter (where x.player_id = auth.uid()) over () as me_pos from ranked x
  )
  select rk, left(md5(player_id::text || coalesce(p_branch, '*')), 7), placed.pseudo, placed.tag, placed.v, player_id = auth.uid(), n, placed.played,
    (select count(*)::integer from public.grids g where p_branch is null or g.branch = p_branch)
  from placed
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or abs(pos - me_pos) <= 2
  order by pos
$$;

-- Mes adversaires de duel : un objet par adversaire { pseudo, tag, wins, losses, gap, last: ['w','l','d'…] (5 derniers, du plus ancien au plus récent),
-- duels: [{ grid_id, res, mine, theirs, at }] (20 derniers, du plus récent au plus ancien) }. Les 50 adversaires les plus récents.
-- Seuls les duels joués comptent, runs masqués exclus. Jamais d'identifiant de joueur.
create or replace function public.duel_opponents() returns jsonb
language sql stable security definer set search_path = '' as $$
  with sides as (
    select d.owner_id as me, d.guest_id as opp, d.grid_id, ro.score as mine, rg.score as theirs, d.winner_id, rg.created_at as played_at
    from public.duels d
    join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
    join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
    where d.guest_id is not null
    union all
    select d.guest_id, d.owner_id, d.grid_id, rg.score, ro.score, d.winner_id, rg.created_at
    from public.duels d
    join public.runs ro on ro.id = d.owner_run_id and not ro.hidden
    join public.runs rg on rg.id = d.guest_run_id and not rg.hidden
    where d.guest_id is not null
  ), mine as (
    select s.*, case when s.winner_id is null then 'd' when s.winner_id = s.me then 'w' else 'l' end as res,
      row_number() over (partition by s.opp order by s.played_at desc) as rn
    from sides s where s.me = auth.uid()
  ), per as (
    select m.opp, p.pseudo, p.tag, max(m.played_at) as last_at,
      count(*) filter (where m.res = 'w')::integer as wins, count(*) filter (where m.res = 'l')::integer as losses,
      coalesce(sum(m.mine - m.theirs), 0)::integer as gap,
      coalesce(jsonb_agg(m.res order by m.played_at) filter (where m.rn <= 5), '[]'::jsonb) as last,
      coalesce(jsonb_agg(jsonb_build_object('grid_id', m.grid_id, 'res', m.res, 'mine', m.mine, 'theirs', m.theirs, 'at', m.played_at) order by m.played_at desc) filter (where m.rn <= 20), '[]'::jsonb) as duels
    from mine m join public.players p on p.id = m.opp
    group by m.opp, p.pseudo, p.tag
    order by last_at desc
    limit 50
  )
  select coalesce(jsonb_agg(jsonb_build_object('pseudo', pseudo, 'tag', tag, 'wins', wins, 'losses', losses, 'gap', gap, 'last', last, 'duels', duels) order by last_at desc), '[]'::jsonb) from per
$$;

revoke all on function public.duel_opponents() from public, anon, authenticated;
grant execute on function public.duel_opponents() to authenticated;

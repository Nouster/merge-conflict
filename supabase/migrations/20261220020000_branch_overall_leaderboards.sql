-- #348 Classements Branche et Général.
-- Branche = somme, par joueur, de son meilleur premier essai sur chaque grille de la branche ; Général = somme des branches.
-- Seuls les premiers essais comptent (comme le classement d'une grille), runs masqués exclus. Jamais d'identifiant de joueur.
-- Métriques : 'score' (somme, haut = mieux) ; 'time' et 'mystery' (somme des durées, bas = mieux).
-- Pour que les temps restent comparables (moins de grilles = somme plus courte), on classe d'abord par nombre de grilles jouées, puis par somme.
-- p_branch null = toutes les branches. `grids_total` = nombre de grilles du périmètre (pour « 5 grilles »).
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
  )
  select rk, left(md5(player_id::text || coalesce(p_branch, '*')), 7), ranked.pseudo, ranked.tag, ranked.v, player_id = auth.uid(), n, ranked.played,
    (select count(*)::integer from public.grids g where p_branch is null or g.branch = p_branch)
  from ranked
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or player_id = auth.uid()
  order by pos
$$;

revoke all on function public.scope_leaderboard(text, text, integer) from public, anon, authenticated;
grant execute on function public.scope_leaderboard(text, text, integer) to authenticated;

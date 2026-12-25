-- #526 Classements par langue.
-- 1. grids.lang, déduite de l'identifiant : « en-git-1-2 » est en anglais, « git-1-2 » (sans code devant) en français.
--    Même règle que gridLang dans src/langcore.ts. Colonne calculée : grids.sql et les anciennes lignes ne changent pas.
-- 2. lang_leaderboard : le classement d'une branche ou de toutes, dans une seule langue. scope_leaderboard garde sa signature
--    et reste le classement français : une version du jeu d'avant les langues ne voit aucune différence.
-- Le classement d'une grille est déjà propre à sa langue, puisque chaque langue a ses grilles. Rejouable sans risque.

alter table public.grids add column if not exists lang text
  generated always as (case when id ~ '^[a-z]{2}-[a-z]' then left(id, 2) else 'fr' end) stored;

create or replace function public.lang_leaderboard(p_lang text, p_branch text, p_metric text default 'score', p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, value integer, is_me boolean, total integer, played integer, grids_total integer)
language sql stable security definer set search_path = '' as $$
  with base as (
    select r.player_id, r.grid_id,
      case p_metric when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else r.score end as v
    from public.ranked_runs(null, p_branch) r join public.grids g on g.id = r.grid_id and g.lang = p_lang
    where p_metric is distinct from 'mystery' or r.mystery_ms is not null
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
    (select count(*)::integer from public.grids g where g.lang = p_lang and (p_branch is null or g.branch = p_branch))
  from placed
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or abs(pos - me_pos) <= 2
  order by pos
$$;

create or replace function public.scope_leaderboard(p_branch text, p_metric text default 'score', p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, value integer, is_me boolean, total integer, played integer, grids_total integer)
language sql stable security definer set search_path = '' as $$
  select * from public.lang_leaderboard('fr', p_branch, p_metric, p_limit)
$$;

revoke all on function public.lang_leaderboard(text, text, text, integer), public.scope_leaderboard(text, text, integer) from public, anon, authenticated;
grant execute on function public.lang_leaderboard(text, text, text, integer), public.scope_leaderboard(text, text, integer) to authenticated;

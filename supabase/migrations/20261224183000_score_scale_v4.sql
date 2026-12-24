-- #497 Barème v4 : nouveau départ des classements.
-- 1. Chaque run garde la version du barème de sa grille (grids.version) ; les runs déjà là sont de la version 1.
-- 2. Classements (grille, branche, global) et rang renvoyé par submit_run : le premier essai de chaque joueur
--    sur la version en cours de la grille. Les anciens runs restent gardés, mais ne sont plus classés.
-- 3. Duels : get_duel renvoie la version du run du lien (le jeu refuse un lien d'un autre barème) et close_duel
--    refuse de comparer deux runs de versions différentes.
-- Les grilles passent à la version 2 avec leurs nouvelles bornes dans la migration « _grids » qui suit. Rejouable sans risque.

alter table public.runs add column if not exists grid_version integer not null default 1;
create index if not exists runs_grid_version_idx on public.runs (grid_id, grid_version, player_id, attempt);

-- Premiers essais classés : pour chaque joueur et chaque grille, son premier essai sur la version en cours de la grille,
-- sauf s'il est masqué (le suivant ne le remplace pas, comme avant). Interne : seulement appelé par les fonctions ci-dessous.
create or replace function public.ranked_runs(p_grid_id text default null, p_branch text default null)
returns setof public.runs
language sql stable security definer set search_path = '' as $$
  select f.* from (
    select distinct on (r.player_id, r.grid_id) r.*
    from public.runs r join public.grids g on g.id = r.grid_id and r.grid_version = g.version
    where (p_grid_id is null or r.grid_id = p_grid_id) and (p_branch is null or g.branch = p_branch)
    order by r.player_id, r.grid_id, r.attempt
  ) f
  where not f.hidden
$$;
revoke all on function public.ranked_runs(text, text) from public, anon, authenticated;

create or replace function public.submit_run(
  p_grid_id text,
  p_grid_version integer,
  p_score integer,
  p_duration_ms integer,
  p_mystery_ms integer,
  p_checks integer,
  p_word_times_ms integer[] default null,
  p_app_version text default null,
  p_client_id text default null
) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  g public.grids;
  prev public.runs;
  n integer;
  rid bigint;
  my_rank integer;
  total integer;
  beaten integer := 0;
  nearest text;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if not exists (select 1 from public.players where id = uid) then
    raise exception 'unknown player' using errcode = 'MC001';
  end if;
  -- Même envoi déjà reçu : on renvoie le même résultat (idempotent).
  if p_client_id is not null then
    select * into prev from public.runs where player_id = uid and client_id = p_client_id;
    if found then
      return jsonb_build_object('attempt', prev.attempt, 'duplicate', true, 'ranked', not exists (
        select 1 from public.runs o
        where o.player_id = uid and o.grid_id = prev.grid_id and o.grid_version = prev.grid_version and o.attempt < prev.attempt));
    end if;
  end if;
  select * into g from public.grids where id = p_grid_id;
  if not found then
    raise exception 'unknown grid' using errcode = 'MC001';
  end if;
  if p_grid_version is distinct from g.version then
    raise exception 'unknown grid version' using errcode = 'MC001';
  end if;
  if p_score is null or p_score < 0 or p_score > g.max_score then
    raise exception 'score out of bounds' using errcode = 'MC001';
  end if;
  if p_duration_ms is null or p_duration_ms < g.min_duration_ms then
    raise exception 'duration too short' using errcode = 'MC001';
  end if;
  if p_mystery_ms is not null and (p_mystery_ms < 0 or p_mystery_ms > p_duration_ms) then
    raise exception 'mystery time out of bounds' using errcode = 'MC001';
  end if;
  if p_checks is null or p_checks not between 0 and 3 then
    raise exception 'checks out of bounds' using errcode = 'MC001';
  end if;
  if p_word_times_ms is not null and (
       cardinality(p_word_times_ms) > 40
       or exists (select 1 from unnest(p_word_times_ms) t where t < 0 or t > p_duration_ms)) then
    raise exception 'word times out of bounds' using errcode = 'MC001';
  end if;
  if (select count(*) from public.runs where player_id = uid and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'too many submissions' using errcode = 'MC001';
  end if;

  -- Un seul envoi à la fois par joueur et par grille : numérotation sans trou ni doublon.
  perform pg_advisory_xact_lock(hashtextextended(uid::text || p_grid_id, 0));
  select coalesce(max(attempt), 0) + 1 into n from public.runs where player_id = uid and grid_id = p_grid_id;
  insert into public.runs (player_id, grid_id, grid_version, attempt, score, duration_ms, mystery_ms, checks, word_times_ms, app_version, client_id)
  values (uid, p_grid_id, g.version, n, p_score, p_duration_ms, p_mystery_ms, p_checks, p_word_times_ms, left(p_app_version, 40), left(p_client_id, 64))
  returning id into rid;

  -- #497 Seul le premier essai du barème en cours est classé.
  if exists (select 1 from public.runs o where o.player_id = uid and o.grid_id = p_grid_id and o.grid_version = g.version and o.id <> rid) then
    return jsonb_build_object('attempt', n, 'ranked', false);
  end if;

  -- Premier essai : rang au score, joueurs doublés (« rebase +N ↑ tu doubles <pseudo> »).
  select 1 + count(*) filter (where r.score > p_score), count(*) + 1, count(*) filter (where r.score < p_score)
    into my_rank, total, beaten
  from public.ranked_runs(p_grid_id) r
  where r.player_id <> uid;
  select p.pseudo || '#' || p.tag into nearest
  from public.ranked_runs(p_grid_id) r join public.players p on p.id = r.player_id
  where r.player_id <> uid and r.score < p_score
  order by r.score desc, r.created_at
  limit 1;
  return jsonb_build_object('attempt', n, 'ranked', true, 'rank', my_rank, 'total', total, 'beaten', beaten, 'nearest', nearest);
end
$$;

create or replace function public.grid_leaderboard(p_grid_id text, p_metric text default 'score', p_limit integer default 50)
returns table (rank integer, hash text, pseudo text, tag text, value integer, is_me boolean, total integer)
language sql stable security definer set search_path = '' as $$
  with base as (
    select r.id, r.player_id, p.pseudo, p.tag, r.created_at,
      case p_metric when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else r.score end as v,
      case p_metric when 'score' then -r.score when 'time' then r.duration_ms when 'mystery' then r.mystery_ms else -r.score end as k
    from public.ranked_runs(p_grid_id) r join public.players p on p.id = r.player_id
    where p_metric is distinct from 'mystery' or r.mystery_ms is not null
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
    from public.ranked_runs(null, p_branch) r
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
    (select count(*)::integer from public.grids g where p_branch is null or g.branch = p_branch)
  from placed
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or abs(pos - me_pos) <= 2
  order by pos
$$;

create or replace function public.get_duel(p_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  d public.duels;
  r public.runs;
  who text;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  select * into d from public.duels where code = upper(btrim(p_code));
  if not found then
    return jsonb_build_object('status', 'unknown');
  end if;
  select p.pseudo || '#' || p.tag into who from public.players p where p.id = d.owner_id;
  if d.owner_id = uid then
    return jsonb_build_object('status', 'own', 'code', d.code, 'grid_id', d.grid_id, 'owner', who);
  end if;
  if d.guest_id is not null then
    return jsonb_build_object('status', 'closed', 'owner', who);
  end if;
  if d.expires_at <= now() then
    return jsonb_build_object('status', 'expired', 'owner', who);
  end if;
  select * into r from public.runs where id = d.owner_run_id;
  return jsonb_build_object(
    'status', 'open', 'code', d.code, 'grid_id', d.grid_id, 'version', r.grid_version, 'owner', who,
    'score', r.score, 'duration_ms', r.duration_ms, 'mystery_ms', r.mystery_ms,
    'word_times_ms', coalesce(to_jsonb(r.word_times_ms), '[]'::jsonb), 'expires_at', d.expires_at
  );
end
$$;

create or replace function public.close_duel(p_code text, p_client_id text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  d public.duels;
  a public.runs;
  b public.runs;
  win uuid;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  select * into d from public.duels where code = upper(btrim(p_code)) for update;
  if not found then
    raise exception 'unknown duel' using errcode = 'MC001';
  end if;
  select * into b from public.runs where player_id = uid and client_id = p_client_id;
  if not found then
    raise exception 'unknown run' using errcode = 'MC001';
  end if;
  select * into a from public.runs where id = d.owner_run_id;
  if d.guest_run_id is not null then
    if d.guest_run_id <> b.id then
      raise exception 'duel already played' using errcode = 'MC001';
    end if;
  else
    if d.owner_id = uid then
      raise exception 'own duel' using errcode = 'MC001';
    end if;
    if d.expires_at <= now() then
      raise exception 'duel expired' using errcode = 'MC001';
    end if;
    if b.grid_id <> d.grid_id then
      raise exception 'wrong grid' using errcode = 'MC001';
    end if;
    if b.grid_version <> a.grid_version then
      raise exception 'wrong grid version' using errcode = 'MC001';
    end if;
    win := case
      when b.score > a.score then uid
      when b.score < a.score then d.owner_id
      when b.duration_ms < a.duration_ms then uid
      when b.duration_ms > a.duration_ms then d.owner_id
      else null end;
    update public.duels set guest_id = uid, guest_run_id = b.id, diff = a.score - b.score, winner_id = win where code = d.code
    returning * into d;
    update public.runs set is_duel = true where id = b.id;
  end if;
  return jsonb_build_object(
    'status', 'ok', 'diff', d.diff,
    'winner', case when d.winner_id is null then null when d.winner_id = uid then 'guest' else 'owner' end,
    'owner_score', a.score, 'owner_duration_ms', a.duration_ms, 'owner_mystery_ms', a.mystery_ms,
    'guest_score', b.score, 'guest_duration_ms', b.duration_ms, 'guest_mystery_ms', b.mystery_ms,
    'owner', (select p.pseudo || '#' || p.tag from public.players p where p.id = d.owner_id)
  );
end
$$;

revoke all on function public.submit_run(text, integer, integer, integer, integer, integer, integer[], text, text),
  public.grid_leaderboard(text, text, integer), public.scope_leaderboard(text, text, integer),
  public.get_duel(text), public.close_duel(text, text) from public, anon, authenticated;
grant execute on function public.submit_run(text, integer, integer, integer, integer, integer, integer[], text, text),
  public.grid_leaderboard(text, text, integer), public.scope_leaderboard(text, text, integer),
  public.get_duel(text), public.close_duel(text, text) to authenticated;

-- #347 Multijoueur asynchrone · envoi des runs, classement par grille, historique des essais
-- submit_run (bornes anti-triche, 30 envois / heure, rejouable sans doublon), grid_leaderboard (git log --rank),
-- my_runs (git reflog). Aucune lecture ni écriture directe des tables : tout passe par ces fonctions.
-- À exécuter après 20261220000000_multiplayer_base.sql, dans l'éditeur SQL de chaque projet Supabase. Rejouable sans risque.

-- Identifiant d'envoi choisi par l'appareil : un envoi refait après une coupure réseau ne crée pas de doublon.
alter table public.runs add column if not exists client_id text;
create unique index if not exists runs_client_idx on public.runs (player_id, client_id) where client_id is not null;
create index if not exists runs_player_idx on public.runs (player_id, created_at desc);

-- ── Envoi d'un run ─────────────────────────────────────────────────────────────────────
-- Chaque essai est gardé (attempt 1, 2, 3…, numéroté par le serveur). Seul l'essai 1 compte au classement de la grille.
-- Refus : exception MC001 (erreur 400 côté client : l'envoi est abandonné, inutile de le renvoyer).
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
      return jsonb_build_object('attempt', prev.attempt, 'ranked', prev.attempt = 1, 'duplicate', true);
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
  insert into public.runs (player_id, grid_id, attempt, score, duration_ms, mystery_ms, checks, word_times_ms, app_version, client_id)
  values (uid, p_grid_id, n, p_score, p_duration_ms, p_mystery_ms, p_checks, p_word_times_ms, left(p_app_version, 40), left(p_client_id, 64))
  returning id into rid;

  if n > 1 then
    return jsonb_build_object('attempt', n, 'ranked', false);
  end if;

  -- Premier essai : rang au score, joueurs doublés (« rebase +N ↑ tu doubles <pseudo> »).
  select 1 + count(*) filter (where r.score > p_score), count(*) + 1, count(*) filter (where r.score < p_score)
    into my_rank, total, beaten
  from public.runs r
  where r.grid_id = p_grid_id and r.attempt = 1 and not r.hidden and r.player_id <> uid;
  select p.pseudo || '#' || p.tag into nearest
  from public.runs r join public.players p on p.id = r.player_id
  where r.grid_id = p_grid_id and r.attempt = 1 and not r.hidden and r.player_id <> uid and r.score < p_score
  order by r.score desc, r.created_at
  limit 1;
  return jsonb_build_object('attempt', 1, 'ranked', true, 'rank', my_rank, 'total', total, 'beaten', beaten, 'nearest', nearest);
end
$$;

-- ── Classement d'une grille (git log --rank) ───────────────────────────────────────────
-- Premiers essais seulement, runs masqués exclus. Métriques : 'score' (haut = mieux), 'time' (durée), 'mystery' (merge final).
-- Les n premiers, plus la ligne du joueur s'il est plus bas. Jamais d'identifiant de joueur.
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
  )
  select rk, left(md5(id::text || p_grid_id), 7), ranked.pseudo, ranked.tag, v, player_id = auth.uid(), n
  from ranked
  where pos <= least(greatest(coalesce(p_limit, 50), 1), 100) or player_id = auth.uid()
  order by pos
$$;

-- ── Historique du joueur sur une grille (git reflog) ───────────────────────────────────
create or replace function public.my_runs(p_grid_id text)
returns table (attempt integer, score integer, duration_ms integer, mystery_ms integer, is_duel boolean, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select r.attempt, r.score, r.duration_ms, r.mystery_ms, r.is_duel, r.created_at
  from public.runs r
  where r.player_id = auth.uid() and r.grid_id = p_grid_id
  order by r.attempt desc
$$;

revoke all on function public.submit_run(text, integer, integer, integer, integer, integer, integer[], text, text),
  public.grid_leaderboard(text, text, integer), public.my_runs(text) from public, anon, authenticated;
grant execute on function public.submit_run(text, integer, integer, integer, integer, integer, integer[], text, text),
  public.grid_leaderboard(text, text, integer), public.my_runs(text) to authenticated;

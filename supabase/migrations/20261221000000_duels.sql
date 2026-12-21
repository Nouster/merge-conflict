-- #349 Multijoueur asynchrone · duels par lien (fantôme)
-- create_duel (code de 5 caractères pour un de mes runs), get_duel (grille + run figé de l'ami·e, ou raison du refus),
-- close_duel (enregistre le run de l'invité·e, calcule l'écart A − B et le vainqueur ; un duel ne compte qu'une fois).
-- Aucune lecture ni écriture directe des tables. À exécuter après 20261220020000_branch_overall_leaderboards.sql,
-- dans l'éditeur SQL de chaque projet Supabase. Rejouable sans risque.

-- ── Créer un duel ──────────────────────────────────────────────────────────────────────
-- p_client_id : identifiant d'envoi du run (le run doit déjà être arrivé sur le serveur).
-- Un même run garde son lien tant qu'il n'est ni expiré ni joué (appel répété = même code).
create or replace function public.create_duel(p_client_id text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  r public.runs;
  d public.duels;
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text;
  i integer;
  tries integer := 0;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  select * into r from public.runs where player_id = uid and client_id = p_client_id and not hidden;
  if not found then
    raise exception 'unknown run' using errcode = 'MC001';
  end if;
  select * into d from public.duels
  where owner_run_id = r.id and guest_id is null and expires_at > now()
  order by created_at desc limit 1;
  if found then
    return jsonb_build_object('code', d.code, 'grid_id', d.grid_id, 'expires_at', d.expires_at);
  end if;
  if (select count(*) from public.duels where owner_id = uid and created_at > now() - interval '1 day') >= 30 then
    raise exception 'too many duels' using errcode = 'MC001';
  end if;
  loop
    tries := tries + 1;
    c := '';
    for i in 1..5 loop
      c := c || substr(alphabet, 1 + floor(random() * length(alphabet))::integer, 1);
    end loop;
    begin
      insert into public.duels (code, grid_id, owner_id, owner_run_id) values (c, r.grid_id, uid, r.id)
      returning * into d;
      exit;
    exception when unique_violation then
      if tries >= 10 then raise; end if;
    end;
  end loop;
  return jsonb_build_object('code', d.code, 'grid_id', d.grid_id, 'expires_at', d.expires_at);
end
$$;

-- ── Ouvrir un lien ─────────────────────────────────────────────────────────────────────
-- status : 'open' (le run figé suit), 'own' (ton propre lien), 'expired', 'closed' (déjà joué), 'unknown'.
-- Jamais d'identifiant de joueur : seulement pseudo#tag.
create or replace function public.get_duel(p_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  d public.duels;
  r public.runs;
  g public.grids;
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
  select * into g from public.grids where id = d.grid_id;
  return jsonb_build_object(
    'status', 'open', 'code', d.code, 'grid_id', d.grid_id, 'version', g.version, 'owner', who,
    'score', r.score, 'duration_ms', r.duration_ms, 'mystery_ms', r.mystery_ms,
    'word_times_ms', coalesce(to_jsonb(r.word_times_ms), '[]'::jsonb), 'expires_at', d.expires_at
  );
end
$$;

-- ── Jouer le duel ──────────────────────────────────────────────────────────────────────
-- Appelé après submit_run, avec l'identifiant d'envoi du run de l'invité·e. Marque ce run comme duel, calcule
-- l'écart A − B (A = le lien, B = l'invité·e) et le vainqueur : score le plus haut, puis temps le plus court.
-- Refus (MC001) : lien inconnu, expiré ou déjà joué, son propre lien, run d'une autre grille. Rappel du même envoi : même réponse.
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

revoke all on function public.create_duel(text), public.get_duel(text), public.close_duel(text, text) from public, anon, authenticated;
grant execute on function public.create_duel(text), public.get_duel(text), public.close_duel(text, text) to authenticated;

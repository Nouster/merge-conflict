-- #384 Résultat de défi : duel_opponents renvoie aussi, par duel, si je l'ai créé,
-- les deux durées, les deux merges finaux et les temps par mot des deux runs (rejeu de la course),
-- et l'identifiant d'envoi de mon propre run (« Revanche » recrée un lien avec create_duel).
-- Même forme et mêmes clés qu'avant : un client ancien reste servi. Rejouable sans risque.
-- À exécuter après 20261221030000_duel_opponents_ids.sql, dans l'éditeur SQL de chaque projet Supabase.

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
    select m.opp, p.pseudo, p.tag, max(m.played_at) as last_at,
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
    group by m.opp, p.pseudo, p.tag
    order by last_at desc
    limit 50
  )
  select coalesce(jsonb_agg(jsonb_build_object('pseudo', pseudo, 'tag', tag, 'wins', wins, 'losses', losses, 'gap', gap, 'last', last, 'duels', duels) order by last_at desc), '[]'::jsonb) from per
$$;

revoke all on function public.duel_opponents() from public, anon, authenticated;
grant execute on function public.duel_opponents() to authenticated;

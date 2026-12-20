-- #346 Multijoueur asynchrone · socle Supabase
-- Tables players, grids, runs, duels ; aucune écriture directe (RLS sans politique) ;
-- seules les fonctions SQL (security definer, auth.uid()) écrivent : set_pseudo et delete_me ici,
-- submit_run, create_duel et close_duel viendront avec leurs tickets.
-- À exécuter une fois dans l'éditeur SQL de chaque projet Supabase (prod et develop). Rejouable sans risque.

-- ── Tables ─────────────────────────────────────────────────────────────────────────────

create table if not exists public.players (
  id uuid primary key references auth.users (id) on delete cascade,
  pseudo text not null default 'ghost',
  tag text not null check (tag ~ '^[0-9]{4}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Rempli par la CI depuis src/grids (ticket suivant).
create table if not exists public.grids (
  id text primary key,
  branch text not null,
  version integer not null default 1,
  max_score integer not null check (max_score > 0),
  min_duration_ms integer not null check (min_duration_ms >= 0)
);

-- Tous les essais sont gardés (attempt 1, 2, 3…) ; seul le premier compte au classement de la grille.
create table if not exists public.runs (
  id bigint generated always as identity primary key,
  player_id uuid not null references public.players (id) on delete cascade,
  grid_id text not null references public.grids (id),
  attempt integer not null check (attempt >= 1),
  score integer not null check (score >= 0),
  duration_ms integer not null check (duration_ms >= 0),
  mystery_ms integer check (mystery_ms >= 0),
  checks smallint not null default 0 check (checks between 0 and 3),
  is_duel boolean not null default false,
  word_times_ms integer[],
  app_version text,
  hidden boolean not null default false, -- modération à la main depuis le tableau Supabase
  created_at timestamptz not null default now(),
  unique (player_id, grid_id, attempt)
);
create index if not exists runs_grid_idx on public.runs (grid_id, attempt) where not hidden;

create table if not exists public.duels (
  code text primary key check (code ~ '^[A-Z0-9]{5}$'),
  grid_id text not null references public.grids (id),
  owner_id uuid not null references public.players (id) on delete cascade,
  owner_run_id bigint not null references public.runs (id) on delete cascade,
  guest_id uuid references public.players (id) on delete cascade,
  guest_run_id bigint references public.runs (id) on delete cascade,
  diff integer,
  winner_id uuid references public.players (id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days'
);

-- Liste noire des pseudos, comparée après normalisation (minuscules, leetspeak, séparateurs retirés).
-- exact = refusé seulement si un morceau du pseudo est exactement ce mot (« con » oui, « console » non).
-- Même liste que src/pseudo-blocklist.json (un test vérifie qu'elles ne divergent pas).
create table if not exists public.pseudo_blocklist (
  word text primary key,
  exact boolean not null default false
);

insert into public.pseudo_blocklist (word, exact) values
  -- mots réservés
  ('admin', false), ('administrateur', false), ('administrator', false), ('mergeconflict', false),
  ('momo', false), ('modo', false), ('moderateur', false), ('moderator', false), ('staff', true), ('support', true),
  -- injures et haine (FR/EN)
  ('fuck', false), ('shit', false), ('bitch', false), ('cunt', false), ('nigger', false), ('nigga', false),
  ('faggot', false), ('whore', false), ('slut', false), ('twat', false), ('retarded', false), ('porn', false),
  ('nazi', false), ('hitler', false), ('putain', false), ('salope', false), ('encule', false), ('connard', false),
  ('connasse', false), ('batard', false), ('negre', false), ('pedophile', false), ('merde', false), ('couille', false),
  ('con', true), ('conne', true), ('pute', true), ('pd', true), ('fdp', true), ('ntm', true), ('dick', true),
  ('cock', true), ('bite', true), ('chatte', true), ('nique', true), ('rape', true), ('pedo', true), ('kys', true)
on conflict (word) do update set exact = excluded.exact;

-- ── Accès : rien en direct ─────────────────────────────────────────────────────────────
-- RLS activé sans aucune politique : anon et authenticated ne lisent ni n'écrivent les tables.
-- La lecture publique passera par des vues de classement (pseudo#tag, valeurs, rang ; jamais d'id).

alter table public.players enable row level security;
alter table public.grids enable row level security;
alter table public.runs enable row level security;
alter table public.duels enable row level security;
alter table public.pseudo_blocklist enable row level security;

revoke all on table public.players, public.grids, public.runs, public.duels, public.pseudo_blocklist from public, anon, authenticated;
revoke all on sequence public.runs_id_seq from public, anon, authenticated;

-- ── Pseudo ─────────────────────────────────────────────────────────────────────────────

-- Minuscules, leetspeak (0→o 1→i 3→e 4→a 5→s 7→t @→a). Même règle que src/pseudocore.ts.
create or replace function public.pseudo_normalise(p text) returns text
language sql immutable set search_path = '' as $$
  select translate(lower(p), '013457@', 'oieasta')
$$;

-- 3 à 20 caractères : lettres, chiffres, _ - . > ; aucun mot de la liste noire.
create or replace function public.pseudo_allowed(p text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare
  n text;
begin
  if p is null or char_length(p) not between 3 and 20 or p !~ '^[A-Za-z0-9_.>-]+$' then
    return false;
  end if;
  n := public.pseudo_normalise(p);
  return not exists (
    select 1 from public.pseudo_blocklist b
    where (not b.exact and position(b.word in regexp_replace(n, '[_.>-]', '', 'g')) > 0)
       or (b.exact and b.word in (select t from regexp_split_to_table(n, '[_.>-]+') as t))
  );
end
$$;

create or replace function public.random_tag() returns text
language sql volatile set search_path = '' as $$
  select lpad((floor(random() * 10000))::int::text, 4, '0')
$$;

-- Crée le joueur au premier appel (tag #NNNN tiré au sort, gardé ensuite) et change son pseudo.
-- Pseudo refusé : le joueur garde le précédent (ghost au départ), accepted = false.
create or replace function public.set_pseudo(p_pseudo text) returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  v text := btrim(coalesce(p_pseudo, ''));
  ok boolean;
  r public.players;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  ok := public.pseudo_allowed(v);
  insert into public.players as pl (id, pseudo, tag)
  values (uid, case when ok then v else 'ghost' end, public.random_tag())
  on conflict (id) do update
    set pseudo = case when ok then excluded.pseudo else pl.pseudo end,
        updated_at = now()
  returning * into r;
  return jsonb_build_object('pseudo', r.pseudo, 'tag', r.tag, 'accepted', ok);
end
$$;

-- Supprimer mes données en ligne : duels, runs, joueur, puis le compte anonyme lui-même.
create or replace function public.delete_me() returns void
language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  delete from public.duels where owner_id = uid or guest_id = uid;
  delete from public.runs where player_id = uid;
  delete from public.players where id = uid;
  begin
    delete from auth.users where id = uid;
  exception when insufficient_privilege then
    null; -- les données de jeu sont effacées ; le compte anonyme vide expirera
  end;
end
$$;

-- Requête de maintien (GitHub Action hebdomadaire) : un projet gratuit se met en pause après 7 jours sans activité.
create or replace function public.ping() returns text
language sql stable set search_path = '' as $$
  select 'pong'::text
$$;

revoke all on function public.pseudo_normalise(text), public.pseudo_allowed(text), public.random_tag(),
  public.set_pseudo(text), public.delete_me(), public.ping() from public, anon, authenticated;
grant execute on function public.set_pseudo(text), public.delete_me() to authenticated;
grant execute on function public.ping() to anon, authenticated;

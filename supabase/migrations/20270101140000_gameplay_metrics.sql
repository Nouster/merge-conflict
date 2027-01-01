-- #805 Mesures anonymes (élan, étapes de grille, mots, erreurs techniques) : des totaux par jour, sans compte ni identifiant.
-- Aucune lecture ni écriture directe : seules les trois fonctions ajoutent aux totaux. Rejouable sans risque.

create table if not exists public.momentum_daily (
  day date not null,
  level smallint not null check (level between 1 and 3),
  step text not null check (step in ('finished', 'next')),
  total bigint not null default 0 check (total >= 0),
  primary key (day, level, step)
);
create table if not exists public.grid_daily (
  day date not null,
  grid_id text not null,
  version int not null,
  step smallint not null check (step in (0, 25, 50, 75, 100)),
  total bigint not null default 0 check (total >= 0),
  primary key (day, grid_id, version, step)
);
-- Un mot n'est désigné que par sa grille et son rang : ni le mot ni son indice.
create table if not exists public.word_daily (
  day date not null,
  grid_id text not null,
  version int not null,
  word smallint not null check (word between 0 and 63),
  solo bigint not null default 0,
  helped bigint not null default 0,
  revealed bigint not null default 0,
  errors bigint not null default 0,
  open_at_75 bigint not null default 0,
  primary key (day, grid_id, version, word)
);
create table if not exists public.error_daily (
  day date not null,
  app text not null,
  device text not null check (device in ('phone', 'tablet', 'desktop')),
  name text not null,
  position text not null,
  total bigint not null default 0 check (total >= 0),
  primary key (day, app, device, name, position)
);
alter table public.momentum_daily enable row level security;
alter table public.grid_daily enable row level security;
alter table public.word_daily enable row level security;
alter table public.error_daily enable row level security;
revoke all on table public.momentum_daily, public.grid_daily, public.word_daily, public.error_daily from public, anon, authenticated;

-- Appelables sans compte : un total peut être gonflé par quelqu'un de malveillant, rien d'autre.
create or replace function public.count_momentum(p_level int, p_step text) returns void
language sql security definer set search_path = '' as $$
  insert into public.momentum_daily as m (day, level, step, total)
  values ((now() at time zone 'Europe/Paris')::date, p_level, p_step, 1)
  on conflict (day, level, step) do update set total = m.total + 1;
$$;

create or replace function public.count_grid(p_grid text, p_version int, p_steps int[], p_words jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Europe/Paris')::date;
begin
  if not exists (select 1 from public.grids g where g.id = p_grid and p_version between 1 and g.version) then
    raise exception 'unknown grid' using errcode = '22023';
  end if;
  if p_steps is null or cardinality(p_steps) > 5 or exists (select 1 from unnest(p_steps) s where s is null or s not in (0, 25, 50, 75, 100)) then
    raise exception 'bad steps' using errcode = '22023';
  end if;
  if p_words is null or jsonb_typeof(p_words) <> 'array' or jsonb_array_length(p_words) > 64 then
    raise exception 'bad words' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_words) w
    where jsonb_typeof(w) <> 'object'
       or coalesce(w->>'i', '') !~ '^([0-9]|[1-5][0-9]|6[0-3])$'
       or coalesce(w->>'r', 'solo') not in ('solo', 'help', 'revealed')
       or coalesce(w->>'e', '0') !~ '^([0-9]|[1-4][0-9]|50)$'
       or coalesce(w->>'o', '1') <> '1'
  ) then
    raise exception 'bad word' using errcode = '22023';
  end if;

  insert into public.grid_daily as d (day, grid_id, version, step, total)
  select today, p_grid, p_version, s.step, 1 from (select distinct unnest(p_steps) as step) s
  on conflict (day, grid_id, version, step) do update set total = d.total + 1;

  -- un mot répété dans le même envoi ne compte qu'une fois
  insert into public.word_daily as d (day, grid_id, version, word, solo, helped, revealed, errors, open_at_75)
  select today, p_grid, p_version, (w->>'i')::smallint,
         coalesce((w->>'r' = 'solo')::int, 0), coalesce((w->>'r' = 'help')::int, 0), coalesce((w->>'r' = 'revealed')::int, 0),
         coalesce((w->>'e')::int, 0), coalesce((w->>'o')::int, 0)
  from (select distinct on (x->>'i') x as w from jsonb_array_elements(p_words) x) one
  on conflict (day, grid_id, version, word) do update set
    solo = d.solo + excluded.solo, helped = d.helped + excluded.helped, revealed = d.revealed + excluded.revealed,
    errors = d.errors + excluded.errors, open_at_75 = d.open_at_75 + excluded.open_at_75;
end $$;

create or replace function public.count_error(p_app text, p_device text, p_name text, p_pos text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Europe/Paris')::date;
begin
  -- Des formes fermées : ni message, ni adresse, ni texte libre
  if coalesce(p_app, '') !~ '^([0-9a-f]{7}|dev)$'
     or coalesce(p_name, '') !~ '^[A-Za-z]{1,40}$'
     or p_pos is null or p_pos !~ '^([A-Za-z0-9_.-]{1,80}:[0-9]{1,7}:[0-9]{1,7})?$' then
    raise exception 'bad error' using errcode = '22023';
  end if;
  -- Au plus 500 erreurs différentes par jour : le reste n'est pas gardé
  if (select count(*) from public.error_daily e where e.day = today) >= 500
     and not exists (select 1 from public.error_daily e where e.day = today and e.app = p_app and e.device = p_device and e.name = p_name and e.position = p_pos) then
    return;
  end if;
  insert into public.error_daily as d (day, app, device, name, position, total)
  values (today, p_app, p_device, p_name, p_pos, 1)
  on conflict (day, app, device, name, position) do update set total = d.total + 1;
end $$;

revoke all on function public.count_momentum(int, text), public.count_grid(text, int, int[], jsonb), public.count_error(text, text, text, text) from public, anon, authenticated;
grant execute on function public.count_momentum(int, text), public.count_grid(text, int, int[], jsonb), public.count_error(text, text, text, text) to anon, authenticated;

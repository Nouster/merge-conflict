-- #593 Compteur anonyme « tutoriel → première grille » : des totaux par jour, sans compte ni identifiant.
-- Aucune lecture ni écriture directe : seul count_step ajoute 1. Rejouable sans risque.

create table if not exists public.funnel_daily (
  day date not null,
  step text not null check (step in ('init_done', 'grid_same_visit', 'grid_later')),
  total bigint not null default 0 check (total >= 0),
  primary key (day, step)
);
alter table public.funnel_daily enable row level security;
revoke all on table public.funnel_daily from public, anon, authenticated;

-- Appelable sans compte : un total peut être gonflé par quelqu'un de malveillant, rien d'autre.
create or replace function public.count_step(p_step text) returns void
language sql security definer set search_path = '' as $$
  insert into public.funnel_daily as f (day, step, total)
  values ((now() at time zone 'Europe/Paris')::date, p_step, 1)
  on conflict (day, step) do update set total = f.total + 1;
$$;
revoke all on function public.count_step(text) from public, anon, authenticated;
grant execute on function public.count_step(text) to anon, authenticated;
